# CafeMargin PDF Viewer

Professional PDF presentation viewer untuk CafeMargin Company Presentation 2026.

## 🚀 Quick Start

### Development
```bash
npm install
npm run dev
```
Open http://localhost:5173

### Production Build
```bash
npm run build
```
Output: `dist/` folder (ready to deploy)

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
viewer/
├── public/              # Static assets (copied to dist/)
│   ├── cafemargin.pdf   # Source PDF
│   └── pdf.worker.mjs   # PDF.js worker
├── src/                 # React source code
│   ├── App.jsx          # Main app
│   ├── PDFViewer.jsx    # PDF viewer component
│   ├── Header.jsx       # Site header
│   ├── Footer.jsx       # Site footer
│   ├── LandscapeOnboarding.jsx  # Mobile orientation hint
│   └── CallToAction.jsx # CTA section
├── dist/                # Production build (after npm run build)
└── index.html           # HTML template
```

## 🎯 Features

- ✅ Professional PDF viewer with PDF.js
- ✅ Zoom controls (In/Out/Fit to Width)
- ✅ Lazy loading for performance
- ✅ Responsive design (mobile + desktop)
- ✅ Mobile landscape onboarding
- ✅ CTA placement after last PDF page
- ✅ Static hosting ready (no backend)

## 🛠️ Tech Stack

- React 19.3
- Vite 8.4
- PDF.js 6.5
- Vanilla CSS

## 📦 Deployment

Deploy isi folder `dist/` ke Hostinger:

1. Build production: `npm run build`
2. Upload semua isi `dist/` ke document root subdomain
3. Done!

Lihat [DEPLOYMENT.md](./DEPLOYMENT.md) untuk panduan lengkap.

## 🔧 Updating PDF

1. Replace `public/cafemargin.pdf` dengan PDF baru
2. Run `npm run build`
3. Upload ulang `dist/` ke hosting

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS & Android)

## 📄 License

© 2026 CafeMargin. All rights reserved.
