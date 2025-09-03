# Deploy to GitHub Pages

## Quick Deployment Steps

### 1. Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it: `rn-machine-coding-assignment`
5. Make it **Public** (required for GitHub Pages)
6. Don't initialize with README (we already have files)
7. Click "Create repository"

### 2. Upload Files to GitHub
```bash
# Navigate to your project directory
cd /Users/neerjanigam/Desktop/rn-machine-coding

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: React Native Machine Coding Assignment"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/rn-machine-coding-assignment.git

# Push to GitHub
git push -u origin main
```

### 3. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/ (root)" folder
6. Click "Save"
7. Wait 2-3 minutes for deployment

### 4. Access Your Live Site
Your assignment will be available at:
`https://YOUR_USERNAME.github.io/rn-machine-coding-assignment`

## Alternative: Using GitHub Desktop
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Clone your repository
3. Copy all project files to the cloned folder
4. Commit and push changes
5. Enable GitHub Pages in repository settings

## File Structure
```
rn-machine-coding-assignment/
├── index.html          # Main webpage
├── styles.css          # Styling
├── script.js           # JavaScript functionality
├── README.md           # Documentation
├── package.json        # Project metadata
├── .gitignore          # Git ignore rules
└── deploy.md           # This deployment guide
```

## Features Included
- ✅ Interactive phone mockups
- ✅ Progressive form validation
- ✅ Star rating system
- ✅ Modal feedback
- ✅ Responsive design
- ✅ India-specific validation
- ✅ Professional styling

## Customization
- Update `package.json` with your details
- Modify `README.md` with your specific requirements
- Customize colors and styling in `styles.css`
- Add your company branding

## Support
If you encounter any issues:
1. Check GitHub Pages status in repository settings
2. Ensure all files are committed and pushed
3. Verify the repository is public
4. Wait a few minutes for deployment to complete
