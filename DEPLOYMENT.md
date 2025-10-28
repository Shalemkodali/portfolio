# Deploying to GitHub Pages

## 🚀 Quick Deployment Steps

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/Shalemkodali)
2. Click "New Repository" (green button)
3. Repository name: `portfolio`
4. Description: "Professional Portfolio Website"
5. Keep it **Public**
6. **DO NOT** initialize with README (we already have files)
7. Click "Create repository"

### Step 2: Install Dependencies

```bash
cd portfolio
npm install
```

This will install `gh-pages` package needed for deployment.

### Step 3: Initialize Git (if not already done)

```bash
# Initialize git in portfolio folder
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Professional Portfolio"
```

### Step 4: Connect to GitHub

Replace the commands with YOUR repository URL:

```bash
# Add remote repository
git remote add origin https://github.com/Shalemkodali/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 5: Deploy to GitHub Pages

```bash
npm run deploy
```

That's it! 🎉

Your portfolio will be live at:
**https://Shalemkodali.github.io/portfolio**

---

## 📱 After Deployment

### Enable GitHub Pages (if needed)

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" section (left sidebar)
4. Under "Source", select branch: `gh-pages`
5. Click "Save"
6. Wait 1-2 minutes for deployment

---

## 🔄 Making Updates

Whenever you make changes to your portfolio:

```bash
# Make your changes, then:
git add .
git commit -m "Update portfolio"
git push origin main

# Deploy updated version
npm run deploy
```

---

## ✅ Add to LinkedIn

Once deployed, add this URL to your LinkedIn:

**Portfolio URL**: `https://Shalemkodali.github.io/portfolio`

### Where to Add on LinkedIn:

1. **Featured Section**: 
   - Click "Add featured" → "Add link"
   - Paste URL, add title & description

2. **Contact Info**:
   - Click "Contact info"
   - Add under "Website" → "Portfolio"

3. **About Section**:
   - Add line: "🌐 Portfolio: https://Shalemkodali.github.io/portfolio"

---

## 🎨 Custom Domain (Optional)

If you want a custom domain like `shalemkodali.com`:

1. Buy domain from Namecheap, GoDaddy, etc.
2. Add `CNAME` file to `public` folder with your domain
3. Configure DNS settings
4. Update GitHub Pages settings

---

## ⚠️ Troubleshooting

### Issue: Blank page after deployment
**Solution**: Make sure `homepage` in `package.json` matches your GitHub username

### Issue: 404 errors on refresh
**Solution**: GitHub Pages works best with hash routing for SPAs

### Issue: Images not showing
**Solution**: Use `/portfolio/image.jpg` instead of `/image.jpg` in paths

---

## 📞 Need Help?

If you encounter any issues:
1. Check GitHub Actions tab in your repository
2. Verify `gh-pages` branch exists
3. Check repository is public
4. Wait 2-3 minutes after deployment

---

**Your Portfolio URL**: https://Shalemkodali.github.io/portfolio

Good luck! 🚀

