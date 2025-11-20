# Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [https://github.com/new](https://github.com/new)
2. Repository name: `absolvement-ai-chatbot` (or your preferred name)
3. Description: `AI-powered chatbot for Absolvement game using Vercel AI SDK and OpenRouter`
4. Make it **Public** or **Private** (your choice)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Push to GitHub

After creating the repo, run these commands in your terminal:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/absolvement-ai-chatbot.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Sign in with GitHub
3. Click **Import Project**
4. Select your `absolvement-ai-chatbot` repository
5. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
6. Add Environment Variable:
   - Key: `OPENROUTER_API_KEY`
   - Value: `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`
7. Click **Deploy**

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - What's your project's name? absolvement-ai-chatbot
# - In which directory is your code located? ./
# - Want to override the settings? No

# Add environment variable
vercel env add OPENROUTER_API_KEY

# When prompted, enter: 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

# Deploy to production
vercel --prod
```

## Step 4: Verify Deployment

Once deployed, Vercel will give you a URL like:
- `https://absolvement-ai-chatbot.vercel.app`

Test it by:
1. Opening the URL
2. Asking a question about Absolvement
3. Verifying the AI responds correctly

## Troubleshooting

### If the API Key is Not Working:

1. Go to your Vercel dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add or update `OPENROUTER_API_KEY`
5. Redeploy the project

### If the Build Fails:

Check the build logs in Vercel dashboard for errors. Common issues:
- Missing dependencies (already handled in package.json)
- Environment variables not set
- TypeScript errors (should be none)

## Post-Deployment

Your chatbot is now live! You can:
- Share the URL with others
- Add a custom domain in Vercel settings
- Monitor usage in OpenRouter dashboard
- View analytics in Vercel dashboard
