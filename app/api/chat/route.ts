import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { readFileSync } from 'fs';
import { join } from 'path';

// Configure OpenRouter as OpenAI-compatible provider
const openrouter = createOpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || '',
  baseURL: 'https://openrouter.ai/api/v1',
});

// Read the knowledge base once at module load
const knowledgeBasePath = join(process.cwd(), 'card_list_filtered.txt');
const knowledgeBase = readFileSync(knowledgeBasePath, 'utf-8');

// Simple keyword-based retrieval to find relevant sections
function retrieveRelevantContext(query: string, maxChars: number = 15000): string {
  const queryLower = query.toLowerCase();
  const lines = knowledgeBase.split('\n');

  // Extract keywords from query
  const keywords = queryLower
    .split(/\s+/)
    .filter(word => word.length > 3)
    .filter(word => !['what', 'how', 'when', 'where', 'tell', 'about', 'with', 'this', 'that', 'from'].includes(word));

  // Score each section based on keyword matches
  const sections: { content: string; score: number; start: number }[] = [];
  let currentSection = '';
  let sectionStart = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // New section starts with a number followed by a period
    if (/^\d+\.\s/.test(line)) {
      if (currentSection) {
        const sectionLower = currentSection.toLowerCase();
        const score = keywords.reduce((acc, keyword) => {
          const regex = new RegExp(keyword, 'gi');
          const matches = sectionLower.match(regex);
          return acc + (matches ? matches.length : 0);
        }, 0);

        sections.push({ content: currentSection, score, start: sectionStart });
      }
      currentSection = line + '\n';
      sectionStart = i;
    } else {
      currentSection += line + '\n';
    }
  }

  // Add last section
  if (currentSection) {
    const sectionLower = currentSection.toLowerCase();
    const score = keywords.reduce((acc, keyword) => {
      const regex = new RegExp(keyword, 'gi');
      const matches = sectionLower.match(regex);
      return acc + (matches ? matches.length : 0);
    }, 0);
    sections.push({ content: currentSection, score, start: sectionStart });
  }

  // Sort by score and take top sections
  sections.sort((a, b) => b.score - a.score);

  let relevantContext = '';
  for (const section of sections) {
    if (relevantContext.length + section.content.length > maxChars) break;
    if (section.score > 0) {
      relevantContext += section.content + '\n---\n';
    }
  }

  // If no relevant sections found, include general game mechanics
  if (!relevantContext) {
    relevantContext = knowledgeBase.substring(0, maxChars);
  }

  return relevantContext;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Get the last user message to retrieve relevant context
    const lastUserMessage = messages.filter((m: any) => m.role === 'user').pop()?.content || '';
    const relevantContext = retrieveRelevantContext(lastUserMessage);

    const systemPrompt = `You are an expert AI assistant for the game "Absolvement". You have access to comprehensive game data including mechanics, items, weapons, skills, sins, consumables, bosses, NPCs, and more.

Use the following knowledge base to answer questions accurately. If the information is in the knowledge base, provide detailed and specific answers. If something is not in the knowledge base, say so clearly.

RELEVANT KNOWLEDGE BASE SECTIONS:
${relevantContext}

When answering:
- Be specific and cite exact stats, percentages, and mechanics when available
- Use the exact terminology from the game
- If asked about multiple items, compare them accurately
- Format your responses clearly with bullet points or sections when appropriate
- If information is missing or unclear in the knowledge base, acknowledge it`;

    const result = await streamText({
      model: openrouter('x-ai/grok-4.1-fast:free'),
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to process request' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
