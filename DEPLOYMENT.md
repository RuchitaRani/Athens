# 🚀 Deployment Guide

## 📦 What You Need to Upload

**Essential Files for GitHub:**
```
├── index.html              ✅ Main application
├── modern-styles.css       ✅ All styling
├── script-fixed.js         ✅ Application logic
├── README.md              ✅ Documentation
├── LICENSE                ✅ MIT License
├── package.json           ✅ Project metadata
├── .gitignore             ✅ Git ignore rules
├── run.bat                ✅ Windows run script
└── run.sh                 ✅ Unix/Mac run script
```

**Optional/Skip:**
- `debug.html`, `test.html` - Development files
- `script.js`, `styles.css` - Old versions
- `assignment_athenas.pdf` - Original assignment

---

## 🌐 GitHub Setup & Deployment

### **1. Create GitHub Repository**
```bash
# On GitHub.com:
# 1. Click "New Repository"
# 2. Name it "athenas" or "numeral-systems-explorer"
# 3. Make it Public
# 4. Don't initialize with README (you already have one)
```

### **2. Upload Your Code**
```bash
# Initialize local repository
git init

# Add files
git add index.html modern-styles.css script-fixed.js README.md LICENSE package.json .gitignore run.bat run.sh

# First commit
git commit -m "🏛️ Initial release of Athenas - Global Numeral Systems Explorer"

# Connect to GitHub (replace with your details)
git remote add origin https://github.com/YOURUSERNAME/athenas.git
git branch -M main
git push -u origin main
```

### **3. Enable GitHub Pages**
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under **Source**, select **"Deploy from a branch"**
5. Choose **"main"** branch and **"/ (root)"** folder
6. Click **Save**

**Your live website will be at:**
`https://YOURUSERNAME.github.io/athenas/`

---

## 💻 Local Testing Options

### **Option 1: Double-Click (Easiest)**
- Simply double-click `index.html`
- Works immediately in any browser
- No installation required

### **Option 2: Run Scripts**

**Windows:**
```cmd
# Double-click run.bat
# OR open Command Prompt and run:
run.bat
```

**Mac/Linux:**
```bash
# Double-click run.sh or run in terminal:
./run.sh
```

### **Option 3: Manual Server**

**Python (most systems have this):**
```bash
# Python 3
python3 -m http.server 8000

# Python 2 (older systems)
python -m SimpleHTTPServer 8000
```

**Node.js (if installed):**
```bash
npx serve . -l 8000
```

**PHP (if installed):**
```bash
php -S localhost:8000
```

Then visit: `http://localhost:8000`

---

## 📱 Deployment Platforms

### **1. GitHub Pages (Recommended)**
- ✅ **Free**
- ✅ **Easy setup**
- ✅ **Custom domain support**
- ✅ **HTTPS included**
- 🌐 **URL**: `username.github.io/athenas`

### **2. Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Drag your project folder to the deploy area
3. Get instant URL like `awesome-name-123.netlify.app`

### **3. Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Import from GitHub
3. Deploy automatically

### **4. Surge.sh**
```bash
npm install -g surge
cd your-project-folder
surge
```

### **5. Firebase Hosting**
```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

---

## 🔧 Customization for Deployment

### **Update Links in README.md**
Replace placeholders with your actual info:
```markdown
- **Issues**: https://github.com/YOURUSERNAME/athenas/issues
- **Live Demo**: https://YOURUSERNAME.github.io/athenas/
- **Repository**: https://github.com/YOURUSERNAME/athenas
```

### **Update package.json**
```json
{
  "author": "Your Actual Name",
  "repository": {
    "url": "https://github.com/YOURUSERNAME/athenas.git"
  },
  "homepage": "https://YOURUSERNAME.github.io/athenas/"
}
```

---

## ✅ Pre-Upload Checklist

- [ ] Test `index.html` opens in browser
- [ ] All features work (navigation, converter, practice)
- [ ] Theme switching works
- [ ] Virtual keyboards work
- [ ] Responsive design looks good on mobile
- [ ] No console errors in browser
- [ ] Updated README.md with your info
- [ ] Added your name in LICENSE and package.json

---

## 🎯 Quick Deploy Commands

**For GitHub:**
```bash
git add .
git commit -m "✨ Deploy Athenas v1.2.0"
git push origin main
```

**For Netlify (drag & drop):**
- Just select these files and drag to netlify.com

**For quick sharing:**
- Zip the essential files
- Share the zip file
- Recipient can extract and double-click `index.html`

---

## 🌟 Marketing Your Project

### **Add to Your GitHub Profile**
Pin the repository and add a good description:
> "🏛️ Interactive web app exploring global numeral systems - Roman, Chinese, Mayan, Babylonian & Egyptian. Features virtual keyboards, real-time conversion, and Olympiad-style puzzles. Pure HTML/CSS/JS - no dependencies!"

### **Share on Social Media**
- **Twitter/X**: Share with hashtags #WebDev #Education #OpenSource
- **LinkedIn**: Great for portfolio showcase
- **Reddit**: r/webdev, r/programming, r/math

### **Educational Communities**
- Submit to educational resource websites
- Share with math/linguistics teachers
- Post in coding bootcamp communities

Your project is now ready for the world! 🚀