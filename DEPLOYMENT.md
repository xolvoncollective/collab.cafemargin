# CafeMargin PDF Viewer - Deployment Guide

## 📋 Overview

Website PDF viewer profesional untuk presentasi CafeMargin 2026, dibangun menggunakan React + Vite + PDF.js.

## 🎯 Target Deployment

**Domain**: https://collab.cafemargin.id  
**Hosting**: Hostinger (Static Hosting)

## 📦 Production Build

Build sudah berhasil dibuat dan tersedia di folder: `dist/`

### Isi Folder Dist

```
dist/
├── index.html                      # Entry point
├── .htaccess                       # Apache configuration
├── cafemargin.pdf                  # PDF presentation (3 MB)
├── pdf.worker.mjs                  # PDF.js worker (2.2 MB)
├── favicon.svg                     # Favicon
├── icons.svg                       # Icon sprites
└── assets/
    ├── index-[hash].css           # Bundled styles (6.5 KB)
    └── index-[hash].js            # Bundled JavaScript (668 KB)
```

**Total Size**: ~6.5 MB

## 🚀 Deployment Steps

### 1. Upload ke Hostinger

1. Login ke Hostinger Control Panel
2. Buka File Manager untuk subdomain `collab.cafemargin.id`
3. Pastikan document root sudah disiapkan (biasanya `public_html/collab/` atau folder khusus subdomain)
4. **Upload SEMUA isi folder `dist/`** ke document root subdomain
5. Pastikan struktur folder tetap sama seperti di atas

### 2. Verifikasi Upload

Pastikan file-file berikut berhasil ter-upload:
- ✅ index.html
- ✅ .htaccess
- ✅ cafemargin.pdf
- ✅ pdf.worker.mjs
- ✅ favicon.svg
- ✅ icons.svg
- ✅ folder assets/ beserta isinya

### 3. Set Permissions (Opsional)

Jika diperlukan, set permission:
- Files: 644
- Folders: 755

### 4. Test Website

Buka https://collab.cafemargin.id di browser dan pastikan:
- ✅ Website loading dengan benar
- ✅ Header "CafeMargin" muncul
- ✅ PDF mulai dimuat (loading spinner)
- ✅ Halaman PDF ter-render dengan benar
- ✅ Zoom controls berfungsi
- ✅ CTA button di bawah PDF berfungsi dan mengarah ke cafemargin.id

## 📱 Mobile Testing

Test di mobile device (portrait mode):
- ✅ Landscape onboarding muncul
- ✅ Onboarding bisa ditutup
- ✅ Onboarding hilang saat diputar ke landscape
- ✅ PDF bisa dibaca dan di-zoom
- ✅ Tidak ada horizontal scroll yang tidak diinginkan

## 🔧 Technical Details

### Framework & Libraries
- **React 18**: UI framework
- **Vite**: Build tool & bundler
- **PDF.js**: PDF rendering engine

### Key Features
- ✅ Responsive design (mobile & desktop)
- ✅ Lazy loading pages untuk performa optimal
- ✅ Zoom controls (In/Out/Fit to Width)
- ✅ Progressive PDF loading
- ✅ Landscape orientation onboarding untuk mobile
- ✅ CTA placement setelah halaman terakhir PDF
- ✅ Static hosting ready (no backend needed)

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 🛠️ Maintenance

### Update PDF

Untuk mengganti PDF:
1. Replace file `cafemargin.pdf` di folder `public/`
2. Run `npm run build`
3. Upload ulang isi folder `dist/` ke hosting

### Update Content/Design

1. Edit source files di folder `src/`
2. Run `npm run build`
3. Upload ulang isi folder `dist/` ke hosting

### Rebuild Production

```bash
cd viewer
npm run build
```

Output akan selalu di folder `dist/`.

## ⚡ Performance Notes

- PDF size: ~3 MB (acceptable untuk koneksi modern)
- Initial JS bundle: ~668 KB (includes React + PDF.js)
- Lazy loading diimplementasikan untuk render halaman PDF secara bertahap
- Device pixel ratio dibatasi max 2x untuk mencegah memory overload di mobile

## 🔒 Security

`.htaccess` sudah dikonfigurasi dengan:
- Security headers (X-Frame-Options, XSS Protection, etc.)
- MIME type yang benar
- Cache headers untuk optimal performance
- Protection untuk sensitive files

## 📞 Support

Jika ada masalah deployment:
1. Pastikan semua file ter-upload dengan benar
2. Check browser console untuk error JavaScript
3. Verify `.htaccess` tidak di-override oleh Hostinger config
4. Test di incognito mode untuk menghindari cache issue

## ✅ Deployment Checklist

- [x] Production build berhasil
- [x] Semua assets tersedia di dist/
- [x] PDF copied ke dist/
- [x] PDF.js worker copied ke dist/
- [x] .htaccess created
- [x] HTML metadata configured
- [x] Responsive design tested
- [x] Zoom functionality works
- [x] CTA placement correct
- [x] No external dependencies
- [x] No backend required
- [x] Ready untuk upload ke Hostinger

---

**Status**: ✅ READY TO DEPLOY

**Last Build**: Check timestamp file `dist/index.html`
