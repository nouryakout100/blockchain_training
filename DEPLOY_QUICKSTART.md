# ⚡ Quick Deploy to GitHub Pages

## 5-Minute Setup

### 1. Create GitHub Repository
- Go to [github.com/new](https://github.com/new)
- Name: `blockchain_training`
- Make it **Public**
- Click **Create repository**

### 2. Push Your Code

```bash
cd /Users/nouryakout/Desktop/blockchain_training

# Initialize git (if needed)
git init
git add .
git commit -m "Initial commit"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/blockchain_training.git
git branch -M main
git push -u origin main
```

### 3. Update Homepage

Edit `frontend/package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/blockchain_training"
```

### 4. Deploy

```bash
cd frontend
npm install
npm run deploy
```

### 5. Enable GitHub Pages

1. Go to repository → **Settings** → **Pages**
2. Source: **gh-pages** branch → **/ (root)**
3. Click **Save**

### 6. Access Your App

Wait 2-3 minutes, then visit:
```
https://YOUR_USERNAME.github.io/blockchain_training
```

## Update After Changes

```bash
cd frontend
npm run deploy
```

That's it! 🚀
