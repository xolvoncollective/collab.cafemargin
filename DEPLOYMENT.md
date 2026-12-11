# Deployment Instructions - CafeMargin PDF Viewer

## Bundle Audit Summary

### File Sizes
- **Total JS Bundle**: 653.7 KB (uncompressed)
- **Estimated Gzipped JS**: ~196 KB ✅ (well under 500KB target)
- **CSS Bundle**: 4.7 KB
- **Total Dist Size**: 6.9 MB (includes 6.2MB PDF file)

### Files Included
```
dist/
├── index.html              (entry point)
├── cafemargin.pdf          (6.2 MB PDF file)
├── pdf.worker.min.mjs      (PDF.js worker)
├── pdf.worker.mjs          (PDF.js worker source)
├── favicon.svg             (favicon)
├── icons.svg               (UI icons)
└── assets/
    ├── index-CcqKB2C3.js   (219.89 KB - main app bundle)
    ├── pdfjs-DipdKTYB.js   (433.8 KB - PDF.js library)
    └── index-DTVb_jOO.css  (4.7 KB - styles)
```

✅ **All verification checks passed:**
- PDF.js worker properly included
- PDF file accessible in dist/
- Bundle sizes optimized
- Mobile-responsive CSS included

---

## Deploying to Hostinger

### Prerequisites
- Hostinger account with cPanel access
- Target subdomain: `collab.cafemargin.id`
- Document root: `.../public_html/collab/`

### Deployment Steps

#### 1. Prepare Upload
1. Navigate to `c:\Users\farsya\Collab.Cafemargin.id\viewer\dist\`
2. Select ALL files and folders inside `dist/`
3. Create a ZIP archive named `collab-cafemargin-viewer.zip`

#### 2. Upload to Hostinger
1. Login to Hostinger cPanel
2. Open **File Manager**
3. Navigate to `public_html/collab/`
4. **Clear existing files** in this directory (backup if needed)
5. Upload `collab-cafemargin-viewer.zip`
6. Extract the ZIP file
7. Move all extracted files to the root of `public_html/collab/`
8. Delete the ZIP file

#### 3. Expected File Structure on Server
```
public_html/collab/
├── index.html
├── cafemargin.pdf
├── pdf.worker.min.mjs
├── pdf.worker.mjs
├── favicon.svg
├── icons.svg
└── assets/
    ├── index-CcqKB2C3.js
    ├── pdfjs-DipdKTYB.js
    └── index-DTVb_jOO.css
```

#### 4. Verify Deployment
Visit: `https://collab.cafemargin.id/`

**Expected behavior:**
- Page loads immediately without errors
- PDF renders in mobile-optimized viewer
- Smooth scrolling between pages
- CTA button appears ONLY after viewing all pages

---

## Post-Deployment Verification

### Browser Console Check
1. Open browser DevTools (F12)
2. Check Console tab - should have NO errors
3. Verify Network tab shows:
   - `cafemargin.pdf` loads successfully (200 status)
   - `pdf.worker.min.mjs` loads (200 status)
   - All assets load from `/assets/` correctly

### Mobile Testing Checklist

#### ✅ Portrait Mode (Primary Use Case)
- [ ] PDF fills screen width
- [ ] No horizontal scrolling
- [ ] Touch scrolling is smooth
- [ ] Page numbers visible and readable
- [ ] Zoom controls accessible
- [ ] No header/footer margins visible
- [ ] CTA button positioned correctly at bottom

#### ✅ Landscape Mode
- [ ] PDF adapts to landscape orientation
- [ ] Content remains readable
- [ ] Controls remain accessible
- [ ] No layout breaking

#### ✅ CTA Timing (Critical Feature)
- [ ] CTA button DOES NOT appear on initial load
- [ ] CTA button appears ONLY after scrolling through all pages
- [ ] "Lihat semua halaman" message shown if accessed early
- [ ] CTA links to `https://cafemargin.id` correctly

#### ✅ Performance on 4G Simulation
- [ ] Initial load under 3 seconds
- [ ] PDF renders progressively
- [ ] No lag during scrolling
- [ ] Smooth page transitions

#### ✅ Cross-Browser Compatibility
Test on:
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)
- [ ] Firefox Mobile
- [ ] Chrome Desktop (mobile viewport)
- [ ] Safari Desktop (mobile viewport)

---

## Troubleshooting Common Issues

### Issue 1: "Error loading PDF" in Console
**Symptoms:** Console shows `getDocument - expected either 'data', 'range', or 'url' parameter`

**Cause:** PDF file path incorrect or file not uploaded

**Fix:**
1. Verify `cafemargin.pdf` exists in root directory
2. Check file permissions (should be 644)
3. Verify file size is ~6.2 MB (not 0 bytes)
4. Clear browser cache and reload

### Issue 2: PDF Worker Error
**Symptoms:** PDF fails to render, worker errors in console

**Cause:** `pdf.worker.min.mjs` not found or incorrect path

**Fix:**
1. Verify `pdf.worker.min.mjs` exists in root directory
2. Check file permissions (should be 644)
3. Ensure no .htaccess rules blocking .mjs files

### Issue 3: White Screen / Blank Page
**Symptoms:** Page loads but nothing appears

**Cause:** JavaScript bundle not loading or React mount failing

**Fix:**
1. Check all files in `/assets/` uploaded correctly
2. Verify index.html references correct asset filenames
3. Check for JavaScript errors in console
4. Ensure server supports ES modules (modern hosting)

### Issue 4: Styling Broken / Not Responsive
**Symptoms:** Layout broken, not mobile-friendly

**Cause:** CSS file not loaded

**Fix:**
1. Verify `assets/index-DTVb_jOO.css` exists
2. Check CSS link in index.html is correct
3. Clear browser cache

### Issue 5: CTA Button Appears Immediately
**Symptoms:** CTA button visible before viewing all pages

**Cause:** localStorage state persisting from previous visit

**Fix:**
1. Clear browser localStorage
2. Test in incognito/private mode
3. This is expected behavior for returning users

### Issue 6: Slow Loading / Performance Issues
**Symptoms:** Page takes >5 seconds to load, laggy scrolling

**Cause:** Server not compressing assets, or network throttling

**Fix:**
1. Enable gzip compression in .htaccess:
   ```apache
   <IfModule mod_deflate.c>
     AddOutputFilterByType DEFLATE text/html text/css application/javascript
   </IfModule>
   ```
2. Verify Content-Encoding: gzip in Network tab
3. Test on different network (not throttled)
4. Check server resources not exhausted

### Issue 7: 404 Errors for Assets
**Symptoms:** Console shows 404 for `/assets/` files

**Cause:** Incorrect base URL or files not in correct location

**Fix:**
1. Verify all files extracted to correct directory
2. Check subdomain points to correct document root
3. Ensure folder structure matches expected structure above

---

## Server Configuration (Optional Optimization)

### .htaccess for Production
Create `.htaccess` in `public_html/collab/`:

```apache
# Enable gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 week"
  ExpiresByType text/css "access plus 1 week"
  ExpiresByType application/pdf "access plus 1 month"
</IfModule>

# Security headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
</IfModule>

# Fallback to index.html for SPA routing
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Quick Deploy Checklist

- [ ] Build dist/ locally (`npm run build`)
- [ ] Verify no console errors locally
- [ ] Create ZIP of dist/ contents
- [ ] Upload to Hostinger File Manager
- [ ] Extract to `public_html/collab/`
- [ ] Visit `https://collab.cafemargin.id/`
- [ ] Test on mobile device (portrait mode)
- [ ] Verify PDF loads without errors
- [ ] Scroll through all pages
- [ ] Confirm CTA appears after viewing all pages
- [ ] Test CTA link goes to `https://cafemargin.id`

---

## Support & Updates

If deployment fails after following these steps:
1. Check Hostinger error logs in cPanel
2. Verify PHP version is 7.4+ (though this is a static site)
3. Ensure mod_rewrite is enabled on server
4. Contact Hostinger support if server configuration issues

For code updates:
1. Make changes in source (`viewer/src/`)
2. Run `npm run build` 
3. Re-upload dist/ contents following steps above
4. Clear browser cache after deployment

---

**Last Updated:** Deployment-ready build with mobile-first responsive design
**Build Hash:** index-CcqKB2C3.js, pdfjs-DipdKTYB.js, index-DTVb_jOO.css
