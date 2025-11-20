#!/bin/bash

# Absolvement AI Chatbot Deployment Script
# This script helps you deploy to GitHub and Vercel

echo "🚀 Absolvement AI Chatbot Deployment"
echo "======================================"
echo ""

# Check if user wants to proceed
read -p "Have you created a GitHub repository yet? (y/n): " created_repo

if [ "$created_repo" != "y" ]; then
    echo ""
    echo "📝 Please create a GitHub repository first:"
    echo "   1. Go to https://github.com/new"
    echo "   2. Name: absolvement-ai-chatbot"
    echo "   3. Description: AI-powered chatbot for Absolvement game"
    echo "   4. DO NOT initialize with README (we already have it)"
    echo "   5. Click 'Create repository'"
    echo ""
    read -p "Press Enter when you've created the repository..."
fi

echo ""
read -p "Enter your GitHub username: " github_username
read -p "Enter your repository name (default: absolvement-ai-chatbot): " repo_name
repo_name=${repo_name:-absolvement-ai-chatbot}

echo ""
echo "🔗 Adding remote repository..."
git remote add origin "https://github.com/$github_username/$repo_name.git" 2>/dev/null || git remote set-url origin "https://github.com/$github_username/$repo_name.git"

echo ""
echo "📤 Pushing to GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "   Repository: https://github.com/$github_username/$repo_name"
    echo ""

    read -p "Do you want to deploy to Vercel now? (y/n): " deploy_vercel

    if [ "$deploy_vercel" = "y" ]; then
        echo ""
        echo "🌐 Deploying to Vercel..."
        echo ""

        # Check if Vercel CLI is installed
        if ! command -v vercel &> /dev/null; then
            echo "📦 Installing Vercel CLI..."
            npm install -g vercel
        fi

        echo ""
        echo "🚀 Running Vercel deployment..."
        echo "   Note: You'll need to add OPENROUTER_API_KEY as an environment variable"
        echo ""
        vercel

        echo ""
        echo "📝 Don't forget to add your environment variable:"
        echo "   Run: vercel env add OPENROUTER_API_KEY"
        echo "   Value: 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"
        echo ""
        echo "   Then deploy to production:"
        echo "   Run: vercel --prod"
    else
        echo ""
        echo "📝 To deploy later, you can:"
        echo "   Option 1: Go to https://vercel.com/new and import your GitHub repo"
        echo "   Option 2: Run 'npm install -g vercel && vercel' in this directory"
    fi
else
    echo ""
    echo "❌ Failed to push to GitHub."
    echo "   Please check your GitHub credentials and try again."
fi

echo ""
echo "📖 For more details, see DEPLOYMENT.md"
echo ""
