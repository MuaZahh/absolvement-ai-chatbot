# 🚀 Next Steps to Deploy Your Chatbot

Your Absolvement AI Chatbot is ready to deploy! Follow these simple steps:

## Quick Start (3 Steps)

### Step 1: Create GitHub Repository

1. Go to: **https://github.com/new**
2. Repository name: `absolvement-ai-chatbot`
3. Make it Public or Private (your choice)
4. **DO NOT** check any boxes (no README, no .gitignore)
5. Click **"Create repository"**

### Step 2: Push to GitHub

Run these commands in your terminal:

```bash
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/absolvement-ai-chatbot.git
git branch -M main
git push -u origin main
```

**OR** use the automated script:

```bash
./deploy.sh
```

### Step 3: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)

1. Go to: **https://vercel.com/new**
2. Sign in with GitHub
3. Click **"Import Project"**
4. Select `absolvement-ai-chatbot`
5. Add Environment Variable:
   - **Key**: `OPENROUTER_API_KEY`
   - **Value**: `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`
6. Click **"Deploy"**

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add API key when prompted
vercel env add OPENROUTER_API_KEY

# Deploy to production
vercel --prod
```

## That's It! 🎉

Your chatbot will be live at a URL like:
- `https://absolvement-ai-chatbot.vercel.app`

## Project Features

✅ **AI-Powered** - Uses xAI Grok 4.1 Fast (free)
✅ **Full Game Knowledge** - All Absolvement data from your filtered list
✅ **Beautiful UI** - Markdown formatting, dark mode
✅ **RAG System** - Smart retrieval of relevant game data
✅ **Streaming Responses** - Real-time AI responses
✅ **100% Free** - No costs for hosting or AI

## Need Help?

- See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions
- See [README.md](README.md) for project documentation

## Optional: Custom Domain

After deploying to Vercel, you can add a custom domain:
1. Go to your project in Vercel dashboard
2. Settings → Domains
3. Add your custom domain

Enjoy your AI chatbot! 🤖
