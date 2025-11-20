# Absolvement AI Chatbot

An AI-powered chatbot that answers questions about the Absolvement game using the Vercel AI SDK and OpenRouter (free model).

## Features

- 💬 Real-time chat interface with streaming responses
- 🎮 Comprehensive game knowledge from `card_list_filtered.txt`
- 🆓 Uses OpenRouter with free xAI Grok 4.1 Fast model
- ⚡ Built with Next.js 15 and Tailwind CSS
- 🌙 Dark mode support

## Setup

### 1. Get Your Free OpenRouter API Key

1. Go to [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Sign up with Google or GitHub (free)
3. Click "Create Key"
4. Copy your API key

### 2. Configure Environment Variables

Edit the `.env.local` file and add your API key:

```bash
OPENROUTER_API_KEY=your_actual_api_key_here
```

### 3. Install Dependencies (if not already done)

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

Simply type your question about Absolvement in the chat interface:

- "What are the different sins and their effects?"
- "How does the combat system work?"
- "Tell me about mythical weapons"
- "What consumables are available?"
- "Explain the Soul Tree system"

The AI will search through the game data and provide detailed, accurate answers.

## Project Structure

```
absolvement-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for chat
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Chat UI component
├── card_list_filtered.txt        # Game knowledge base
├── .env.local                    # Environment variables (API key)
└── package.json
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI SDK**: Vercel AI SDK
- **AI Model**: xAI Grok 4.1 Fast (via OpenRouter, free)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## How It Works

1. The chatbot loads the entire `card_list_filtered.txt` as its knowledge base
2. When you ask a question, relevant sections are retrieved using keyword matching
3. Only the relevant game data is sent to the AI model for efficient processing
4. The AI (xAI Grok 4.1 Fast) processes your question against the knowledge base
5. The response is streamed back in real-time to the UI

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/absolvement-ai-chatbot&env=OPENROUTER_API_KEY&envDescription=OpenRouter%20API%20Key&envLink=https://openrouter.ai/keys)

**Important:** Add your `OPENROUTER_API_KEY` environment variable in Vercel settings.

## Notes

- The knowledge base is loaded once at server startup for optimal performance
- Smart retrieval system sends only relevant sections (max 15KB) to the AI
- OpenRouter provides free access to xAI Grok 4.1 Fast model
- Responses are streamed for a better user experience
- No rate limits on the free tier (fair use policy applies)
