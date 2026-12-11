# ✅ CafeMargin PDF Viewer - Deployment Checklist

## Pre-Deployment

- [x] Production build completed (`npm run build`)
- [x] PDF file present in dist/ (2.88 MB)
- [x] Worker file present in dist/ (2.24 MB)
- [x] .htaccess present in dist/
- [x] All assets present in dist/assets/

## Upload to Hostinger

- [ ] Login to Hostinger Control Panel
- [ ] Navigate to collab.cafemargin.id file manager
- [ ] Upload ALL files from `viewer/dist/` folder
- [ ] Verify folder structure maintained (assets/ folder exists)
- [ ] Verify .htaccess uploaded (might be hidden file)
- [ ] Verify total uploaded size ~6.5 MB

## Post-Deployment Testing

### Desktop Tests
- [ ] Open https://collab.cafemargin.id
- [ ] Website loads without errors
- [ ] Header displays correctly
- [ ] PDF loading spinner appears
- [ ] PDF pages render correctly
- [ ] Can scroll through all pages
- [ ] Zoom In button works
- [ ] Zoom Out button works
- [ ] Fit to Width button works
- [ ] Zoom percentage displays
- [ ] Page counter shows (Halaman X / Y)
- [ ] CTA section visible after last PDF page
- [ ] CTA button clickable
- [ ] CTA opens cafemargin.id in new tab

### Mobile Tests (Portrait)
- [ ] Open on mobile device in portrait
- [ ] Landscape onboarding appears
- [ ] Onboarding has rotate icon animation
- [ ] Can close onboarding
- [ ] PDF readable in portrait
- [ ] No horizontal scroll
- [ ] Touch controls work (at least 44px)

### Mobile Tests (Landscape)
- [ ] Rotate device to landscape
- [ ] Onboarding disappears
- [ ] PDF fits width nicely
- [ ] Zoom controls accessible
- [ ] Can zoom and read PDF
- [ ] CTA visible after last page

### Cross-Browser Tests
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (desktop if available)
- [ ] Safari iOS
- [ ] Chrome Android

## Troubleshooting

If website doesn't load:
1. Check if all files uploaded
2. Verify document root is correct
3. Check browser console for errors
4. Clear browser cache and try again

If PDF doesn't load:
1. Verify cafemargin.pdf accessible at /cafemargin.pdf
2. Verify pdf.worker.mjs accessible at /pdf.worker.mjs
3. Check browser console for specific errors
4. Test on different browser

If errors persist:
1. Re-upload dist/ contents
2. Check Hostinger file permissions (644 for files, 755 for folders)
3. Contact Hostinger support if .htaccess causing issues

## Success Criteria

✅ All tests passed = DEPLOYMENT SUCCESSFUL

---

**Deployment Package**: `viewer/dist/`  
**Target**: https://collab.cafemargin.id  
**Hosting**: Hostinger Static Hosting  
**Status**: Ready to Deploy 🚀
