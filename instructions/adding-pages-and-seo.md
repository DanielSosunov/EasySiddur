# Adding New Features or Pages (Routing, Pre-rendering & SEO)

## Adding a Feature to an Existing Page
No routing, pre-rendering, or SEO files need to be updated.

---

## Adding a New Page / Route (or New Prayer)

Whenever you add a new URL route (for example `/kabbalah/amidah` or `/pray/hallel`):

1. **Add the route in `src/App.tsx`**
   - Update `parseRoute()` to recognize the new URL path.
   - Update `buildPath()` to generate the new URL path.
   - Update the `document.title` and `<meta name="description">` logic in the route `useEffect` so the page has its own SEO title and description.

2. **Add the route to `scripts/prerender.mjs`**
   - Add the new path (e.g. `'/kabbalah/amidah'`) to the `ROUTES` array so `npm run build` generates a static `dist/<route>/index.html` for crawlers.

3. **Add the route to `public/sitemap.xml`**
   - Add a `<url><loc>/your-new-route</loc></url>` entry so search engines discover the new page.

---

## One-Time Files (Do Not Need Updating)
- `vercel.json` and `public/_redirects` (SPA fallback for all routes)
- `public/robots.txt` (points crawlers to `/sitemap.xml`)
- `package.json` (`build` already runs `tsc -b && vite build && node scripts/prerender.mjs`)
