# CafeMargin PDF Viewer

Professional mobile-responsive PDF presentation viewer for CafeMargin Company Deck 2026.

## 🚀 Quick Start

### Local Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```

Output: `dist/` folder (ready to deploy)

## 📦 Deployment to Hostinger

### Via File Manager

1. Build locally: `npm run build`
2. Upload contents of `dist/` folder to `/public_html/collab/`
3. Ensure folder structure:
   ```
   /public_html/collab/
   ├── assets/
   ├── cafemargin.pdf
   ├── index.html
   ├── .htaccess
   └── worker files
   ```

### Auto-deploy via GitHub (Recommended)

This repo is connected to Hostinger Git deployment:
- Push to `main` branch triggers auto-deploy
- Hostinger runs `npm install && npm run build`
- Deploys `dist/` folder to collab.cafemargin.id

## ✨ Features

- 📱 Mobile-first responsive design
- 🎨 Page-by-page PDF navigation
- 👆 Touch swipe support
- 🔍 Zoom controls (In/Out/Fullscreen)
- ⚡ GPU-accelerated 60fps performance
- 📦 Optimized bundle (204KB gzipped)
- 🎯 CTA placement after last page

## 🏗️ Tech Stack

- React 18
- Vite 8
- PDF.js 6.5
- CSS3 (GPU accelerated)

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS & Android)

## 🔧 Configuration

- `vite.config.js` - Build configuration
- `.htaccess` - Apache server config
- `src/SimplePDFViewer.jsx` - Main PDF viewer component

## 📊 Performance

- Initial JS: 204KB gzipped
- PDF file: 2.88MB
- First render: <3s on 4G

## 🐛 Troubleshooting

**PDF not loading:**
- Check browser console (F12)
- Verify `cafemargin.pdf` exists
- Verify worker files exist
- Clear browser cache

**Cache issues:**
- Hard refresh: Ctrl+F5
- Or open in incognito mode

## 📝 License

© 2026 CafeMargin. All rights reserved.
