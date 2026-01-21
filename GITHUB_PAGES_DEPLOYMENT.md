# 🚀 GitHub Pages Deployment Guide

This guide will help you deploy your Blockchain To-Do List application to GitHub Pages.

## Prerequisites

1. **GitHub Account** - Create one at [github.com](https://github.com)
2. **Git Installed** - Check with `git --version`
3. **Node.js Installed** - Check with `node --version`

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `blockchain_training` (or your preferred name)
4. Description: "Blockchain-Based To-Do List - Decentralized Task Manager"
5. Choose **Public** (required for free GitHub Pages)
6. **Don't** initialize with README (we already have one)
7. Click **"Create repository"**

## Step 2: Initialize Git and Push Code

```bash
# Navigate to project directory
cd /Users/nouryakout/Desktop/blockchain_training

# Initialize git (if not already initialized)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Blockchain To-Do List dApp"

# Add your GitHub repository as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/blockchain_training.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Update Homepage in package.json

**Important**: Update the homepage URL in `frontend/package.json`:

```json
"homepage": "https://YOUR_USERNAME.github.io/blockchain_training"
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Install Dependencies

```bash
cd frontend
npm install
```

This will install `gh-pages` package needed for deployment.

## Step 5: Configure Environment Variables

Since GitHub Pages is a static host, you have two options:

### Option A: Build-time Environment Variables (Recommended)

Create `frontend/.env.production` file:

```bash
REACT_APP_CONTRACT_ADDRESS=0xf6b82056453753F0dba7851E3e48545122116d25
```

**Note**: This file will be included in the build, so make sure it's safe to expose your contract address (it's public anyway on the blockchain).

### Option B: Use GitHub Secrets (Advanced)

For production, you can use GitHub Actions, but for simplicity, Option A works fine.

## Step 6: Build and Deploy

```bash
# Make sure you're in the frontend directory
cd frontend

# Build the project
npm run build

# Deploy to GitHub Pages
npm run deploy
```

The `deploy` script will:
1. Build your React app (`npm run build`)
2. Deploy the `build` folder to the `gh-pages` branch
3. GitHub Pages will automatically serve it

## Step 7: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

## Step 8: Access Your Deployed App

After a few minutes, your app will be live at:
```
https://YOUR_USERNAME.github.io/blockchain_training
```

## Updating Your Deployment

Whenever you make changes:

```bash
# Make your changes
# ...

# Commit changes
git add .
git commit -m "Your commit message"
git push

# Rebuild and redeploy
cd frontend
npm run deploy
```

## Troubleshooting

### Issue: "gh-pages: command not found"
**Solution**: 
```bash
cd frontend
npm install
```

### Issue: "Repository not found"
**Solution**: 
- Check your GitHub username is correct
- Verify repository exists and is public
- Check remote URL: `git remote -v`

### Issue: "Build fails"
**Solution**:
- Check for errors: `npm run build`
- Ensure all dependencies are installed
- Check `.env.production` file exists

### Issue: "Page shows blank"
**Solution**:
- Check browser console for errors
- Verify contract address is correct
- Ensure you're on the correct network in MetaMask
- Check GitHub Pages settings (branch should be `gh-pages`)

### Issue: "404 on refresh"
**Solution**: This is a known GitHub Pages limitation with React Router. Since we're not using React Router, this shouldn't be an issue. If you add routing later, you'll need a `404.html` file.

## Environment Variables for GitHub Pages

Since GitHub Pages serves static files, environment variables are baked into the build. Make sure:

1. **`.env.production`** contains your production contract address
2. **`.env`** is in `.gitignore` (already done)
3. Contract address is correct for the network users will connect to

## Custom Domain (Optional)

If you have a custom domain:

1. Add `CNAME` file in `frontend/public/` with your domain
2. Configure DNS records as per GitHub Pages instructions
3. Update `homepage` in `package.json` to your custom domain

## Security Notes

⚠️ **Important**:
- Contract addresses are public on the blockchain, so exposing them is fine
- Never commit private keys or seed phrases
- The `.env` file is already in `.gitignore`
- Only commit `.env.production` if you're comfortable with the address being public

## Quick Deploy Script

Create `deploy.sh` for easy deployment:

```bash
#!/bin/bash
cd frontend
npm run build
npm run deploy
cd ..
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

Make it executable:
```bash
chmod +x deploy.sh
```

Then run:
```bash
./deploy.sh
```

## Success Checklist

- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] `homepage` updated in `package.json`
- [ ] `.env.production` created with contract address
- [ ] Dependencies installed (`npm install`)
- [ ] Build successful (`npm run build`)
- [ ] Deployed (`npm run deploy`)
- [ ] GitHub Pages enabled in settings
- [ ] App accessible at GitHub Pages URL
- [ ] MetaMask connection works
- [ ] Tasks can be added and toggled

---

**Your app is now live on GitHub Pages! 🎉**

Share your deployed app URL with others to showcase your blockchain project!
