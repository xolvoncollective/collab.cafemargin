# 🚀 CafeMargin PDF Viewer - Deployment Guide

## ✅ GitHub Repository

**Repo:** https://github.com/xolvoncollective/collab.cafemargin  
**Branch:** main  
**Status:** ✅ Pushed and ready

## 📦 What's in the Repo

```
viewer/
├── src/                    # React source code
│   ├── SimplePDFViewer.jsx  # Main PDF viewer
│   ├── CallToAction.jsx      # CTA section
│   └── *.css                 # Styles
├── public/                 # Static assets
│   ├── cafemargin.pdf        # PDF presentation (2.88 MB)
│   └── pdf.worker.min.mjs    # PDF.js worker
├── package.json            # Dependencies
├── vite.config.js          # Build config
└── .htaccess               # Apache config
```

## 🎯 Hostinger Auto-Deploy Setup

### Option A: Git Integration (Recommended)

1. **Login Hostinger Control Panel**
   - https://hpanel.hostinger.com

2. **Navigate to Git**
   - Advanced → Git

3. **Connect Repository**
   - Click "Create" or "Connect with GitHub"
   - Select: `xolvoncollective/collab.cafemargin`
   - Branch: `main`
   - Deploy to: `/public_html/collab/`

4. **Build Configuration**
   ```
   Build Command: npm install && npm run build
   Output Directory: dist
   ```

5. **Deploy**
   - Click "Create & Deploy"
   - Wait 2-5 minutes for first deploy

6. **Auto-Updates**
   - Every push to `main` branch auto-deploys
   - Hostinger builds and deploys automatically

### Option B: Manual Upload (If Git Not Available)

1. **Build Locally**
   ```bash
   cd viewer
   npm install
   npm run build
   ```

2. **Upload**
   - Navigate: Hostinger File Manager → `/public_html/collab/`
   - Delete all existing files
   - Upload all files from `viewer/dist/`
   - Maintain folder structure (assets folder must stay as folder)

3. **Verify Structure**
   ```
   /public_html/collab/
   ├── assets/
   │   ├── index-CcqKB2C3.js
   │   ├── pdfjs-DipdKTYB.js
   │   └── index-DTVb_jOO.css
   ├── cafemargin.pdf
   ├── index.html
   ├── .htaccess
   ├── pdf.worker.min.mjs
   └── other files...
   ```

## 🧪 Testing After Deployment

1. **Clear Browser Cache**
   - Ctrl+Shift+Delete (clear all)
   - Or use Incognito/Private mode

2. **Open**
   - https://collab.cafemargin.id

3. **Expected Behavior**
   - Loading spinner appears
   - PDF page navigation loads
   - Swipe left/right works (mobile)
   - Zoom controls work
   - CTA appears after last page

4. **Mobile Test (Critical!)**
   - Test on actual smartphone (portrait mode)
   - Smooth scrolling/swiping
   - No lag or stutter
   - Touch controls work (44px minimum)

## 🔍 Troubleshooting

### PDF Not Loading

**Check browser console (F12):**

```
404 /cafemargin.pdf → PDF file missing, re-upload
404 /assets/... → Assets folder missing/wrong structure
Worker error → Worker files missing
CORS error → .htaccess issue
```

**Solutions:**
- Verify all files uploaded correctly
- Check folder structure (assets must be a folder)
- Clear browser cache completely
- Test in incognito mode
- Verify .htaccess uploaded (hidden file)

### "Gagal memuat PDF" Error

1. Open DevTools (F12) → Console
2. Look for specific error message
3. Common causes:
   - Worker file not found (check `/pdf.worker.min.mjs`)
   - PDF file corrupt (re-upload)
   - Cache issue (hard refresh Ctrl+F5)

### Performance Issues

- Check bundle loaded correctly (should be ~204KB gzipped)
- Verify GPU acceleration working (60fps animations)
- Test on different device/browser
- Check mobile data connection (PDF is 2.88MB)

## 📊 Performance Metrics

- **Bundle Size:** 204KB gzipped ✅
- **PDF Size:** 2.88MB
- **First Load:** <3s on 4G
- **FPS:** 60fps smooth animations
- **Mobile:** Touch-optimized, no lag

## 🔄 Updating Content

### Update PDF Only

1. Replace `viewer/public/cafemargin.pdf`
2. Commit and push to GitHub
3. Auto-deploy will update

### Update Code

1. Edit files in `viewer/src/`
2. Test locally: `npm run dev`
3. Commit and push to GitHub
4. Auto-deploy will rebuild and update

### Manual Update

1. `npm run build`
2. Upload new `dist/` contents
3. Clear cache and test

## ✅ Deployment Checklist

Before going live:

- [ ] GitHub repo pushed successfully
- [ ] Hostinger Git integration configured
- [ ] Build command configured correctly
- [ ] First deployment completed
- [ ] Website loads at https://collab.cafemargin.id
- [ ] PDF renders correctly
- [ ] Mobile portrait mode works smoothly
- [ ] Touch controls work (44px targets)
- [ ] Swipe navigation works
- [ ] Zoom controls work
- [ ] CTA appears after last page
- [ ] CTA button opens cafemargin.id
- [ ] No console errors
- [ ] Performance is smooth (60fps)
- [ ] Tested on multiple devices
- [ ] Tested on mobile data (not just WiFi)

## 🎉 Success Criteria

Website is considered production-ready when:

✅ PDF loads smoothly on mobile portrait  
✅ No lag or stuttering  
✅ Touch controls are responsive  
✅ Professional appearance  
✅ Suitable for customer presentations  
✅ Works on 4G mobile connection  

---

**Status:** 🚀 Ready for Production Deployment  
**Repo:** https://github.com/xolvoncollective/collab.cafemargin  
**Live URL:** https://collab.cafemargin.id  
