#!/bin/bash

echo "🚀 Deploying to GitHub Pages..."

# Check if we're in the right directory
if [ ! -d "frontend" ]; then
    echo "❌ Error: frontend directory not found"
    exit 1
fi

cd frontend

# Check if package.json has homepage
if ! grep -q '"homepage"' package.json; then
    echo "⚠️  Warning: homepage not set in package.json"
    echo "Please update package.json with your GitHub Pages URL"
    echo "Example: \"homepage\": \"https://YOUR_USERNAME.github.io/blockchain_training\""
    read -p "Press enter to continue anyway..."
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build and deploy
echo "🔨 Building..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "📤 Deploying to GitHub Pages..."
npm run deploy

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🌐 Your app should be live in a few minutes at your GitHub Pages URL"
else
    echo "❌ Deployment failed!"
    exit 1
fi
