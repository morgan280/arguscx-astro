# Fix 404 on refresh (real HTML pages)

After building, generate route-specific HTML files so refreshing `/about`, `/technology`, etc. works.

**Build command (run both):**
```bash
vite build
node scripts/generate-html-pages.cjs
```

Or in `package.json`:
```json
"scripts": {
  "build": "vite build && node scripts/generate-html-pages.cjs"
}
```

**Vercel:** Set "Output Directory" to `dist/public`. The rewrites in `vercel.json` serve `about.html` for `/about`, etc., so refresh works. Request URLs stay as `/about`, `/technology`, etc., so the React router and nav/footer active state work as usual.

**Root copies:** `about.html`, `why-argus.html` (primary; `why.html` redirects here), `technology.html`, `industries.html`, `services.html`, `contact.html`, `get-started.html`, `careers.html`, `privacy.html`, `terms.html` in the repo root are static shells with page-specific title/meta; they reference the same script/styles as `index.html`. For production, run the script after build so `dist/public/` gets generated pages with the correct hashed asset paths.
