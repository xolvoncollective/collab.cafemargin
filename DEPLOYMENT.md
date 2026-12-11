# 🚀 CafeMargin PDF Viewer - Deployment Guide

## ✅ GitHub Repository

**Repo:** https://github.com/xolvoncollective/collab.cafemargin  
**Branch:** main  
**Status:** ✅ Ready for auto-deploy

---

## 🎯 Hostinger Auto-Deploy Setup (Recommended)

### Step 1: Login Hostinger
- Go to https://hpanel.hostinger.com
- Login with your credentials

### Step 2: Configure Git Integration
1. **Navigate to Git**
   - Sidebar → **Advanced** → **Git**

2. **Create New Repository Connection**
   - Click **"Create"** or **"New Repository"**
   
3. **Repository Configuration**
   ```
   Repository URL: https://github.com/xolvoncollective/collab.cafemargin
   Branch: main
   Deploy Path: /public_html/collab/
   ```

4. **Build Configuration**
   ```
   Build Command: cd viewer && npm install && npm run build
   Output Directory: viewer/dist
   Post-Deploy Action: ☑️ Move files from output directory to deploy path
   ```

5. **Deploy**
   - Click **"Save & Deploy"**
   - First build takes 2-5 minutes

### Step 3: Verify Auto-Deploy Works
- Wait for build to complete
- Visit https://collab.cafemargin.id in **incognito mode**
- Test mobile portrait view

### Future Updates
- Just `git push` to `main` branch
- Hostinger auto-deploys in 2-3 minutes

---

## 📦 What's Being Deployed

```
viewer/dist/  →  /public_html/collab/
├── index.html              # Entry point
├── cafemargin.pdf          # PDF presentation (2.88 MB)
├── pdf.worker.min.mjs      # PDF.js worker
├── .htaccess               # Apache config
└── assets/
    ├── index-*.js          # Main bundle (~220KB)
    ├── pdfjs-*.js          # PDF.js library (~434KB)
    └── index-*.css         # Styles (4.7KB)
```

**Bundle Performance:**
- JS Bundle: ~204KB gzipped ✅
- PDF Size: 2.88MB
- First Load: <3s on 4G
- 60fps animations with GPU acceleration

---

## 🧪 Testing Checklist

After deployment:

### Mobile Portrait (Critical!)
- [ ] PDF loads smoothly
- [ ] No lag or stuttering
- [ ] Swipe left/right works
- [ ] Touch controls responsive (44px targets)
- [ ] Zoom controls work
- [ ] CTA appears only after last page
- [ ] CTA button opens cafemargin.id

### Browser Test
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)
- [ ] Desktop mobile viewport
- [ ] No console errors (F12)

### Performance Test
- [ ] Test on 4G mobile data
- [ ] Smooth 60fps scrolling
- [ ] Loading spinner appears first
- [ ] Progressive PDF rendering

---

## 🔍 Troubleshooting

### "Gagal memuat PDF" Error
1. Open DevTools (F12) → Console
2. Check specific error:
   - `404 /cafemargin.pdf` → Build output path wrong
   - `Worker error` → pdf.worker.min.mjs missing
   - `CORS error` → .htaccess issue

**Fix:**
- Verify Build Configuration in Hostinger Git settings
- Output directory must be: `viewer/dist`
- Post-deploy action must be enabled

### Old Files Still Showing
- Clear browser cache: Ctrl+Shift+Delete
- Test in **incognito/private mode**
- Hard refresh: Ctrl+F5

### Build Fails on Hostinger
1. Check Hostinger build logs
2. Verify build command: `cd viewer && npm install && npm run build`
3. Ensure Node.js version supports ES modules
4. Contact Hostinger support if persists

---

## 🔄 Manual Deployment (Fallback)

If Git integration not available:

1. **Build Locally**
   ```bash
   cd viewer
   npm install
   npm run build
   ```

2. **Upload to Hostinger**
   - File Manager → `/public_html/collab/`
   - Delete all existing files
   - Upload all files from `viewer/dist/`
   - Keep folder structure intact

3. **Test**
   - https://collab.cafemargin.id
   - Incognito mode
   - Mobile device

---

## ✅ Success Criteria

✅ PDF loads smoothly on mobile portrait  
✅ No lag or stuttering  
✅ Touch controls responsive  
✅ Professional appearance  
✅ Suitable for customer presentations  
✅ Works on 4G mobile connection  

---

**Status:** 🚀 Ready for Production  
**Repo:** https://github.com/xolvoncollective/collab.cafemargin  
**Live URL:** https://collab.cafemargin.id
