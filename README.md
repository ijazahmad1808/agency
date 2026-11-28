# Agency

AI-powered web design agency site, built from the
[MotionSites.ai prompt library](https://github.com/xiiiabu/motionsites.ai).

## VIRALMEDIA — AI Designer Agency

Dark liquid-glass multi-page site for an AI web design agency, recreated from
[`prompts/AI_Designer_Agency.md`](https://github.com/xiiiabu/motionsites.ai/blob/main/prompts/AI_Designer_Agency.md)
in the MotionSites.ai repo.

- **Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS 3 + Framer Motion + react-router-dom 7
- **Fonts (self-hosted via @fontsource):** Barlow (body/UI) + Instrument Serif (italic accents)
- **All assets self-hosted & optimized** — videos re-encoded
  (hero 19MB → 1.1MB), animated GIFs replaced with H.264 MP4s
  (21MB → ~2.8MB), poster frames for every video, blog covers as JPEG.
  Zero external asset requests; `public/` is ~4.5MB total.
- **Signature effect:** `.liquid-glass` / `.liquid-glass-strong` glassmorphism
  with gradient-border mask (see `src/index.css`)

### Pages & routes

| Route | Page |
| --- | --- |
| `/` | Home — hero video, scroll-reveal about, featured work, video showcase, CTA |
| `/work` | Work — filterable portfolio grid (by category) |
| `/work/:slug` | Project detail — overview, tags, results metrics, next project |
| `/services` | Services — 4 offerings with deliverables + pricing, 4-step process |
| `/about` | About — stats, values, team quote |
| `/blog` | Blog — filterable article index |
| `/blog/:slug` | Article detail |
| `/contact` | Contact — validated project enquiry form |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `*` | 404 page |

### Engineering practices

- **Route-based code splitting** — every page is a `React.lazy` chunk loaded via
  `createBrowserRouter`-style `<Routes>` (see `src/App.tsx`).
- **Media optimization** — `LazyVideo` component (IntersectionObserver) sets
  `video.src` only near the viewport, plays/pauses on visibility, `preload="none"`;
  images use native `loading="lazy"` + `decoding="async"`.
- **Error isolation** — `ErrorBoundary` at the app root with a recovery CTA.
- **SEO/meta** — `usePageTitle` hook sets document title + meta description per page.
- **UX** — `ScrollToTop` on route change, scroll-triggered `Reveal` animations,
  `prefers-reduced-motion`-friendly (all animations are one-shot on view).
- **Data-driven** — all content lives in `src/data/` (`projects.ts`, `posts.ts`,
  `services.ts`); pages render from data, never hard-coded markup.
- **SEO & social** — static Open Graph/Twitter tags + JSON-LD, per-route
  canonical/description/OG sync via `usePageTitle`, `robots.txt`, `sitemap.xml`,
  OG share image (`public/og-image.jpg`, 1200×630).
- **Brand assets** — SVG favicon + ICO + touch icons + PWA manifest
  (`scripts/generate_assets.py` regenerates them).
- **Security & caching** — `vercel.json` sets `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; immutable caching
  for hashed assets.
- **Accessibility** — skip-to-content link, `prefers-reduced-motion` honored
  via `MotionConfig`, keyboard-dismissable mobile menu with `aria-expanded`.
- **Bundle hygiene** — vendor code-split via `manualChunks`
  (react/router, framer-motion, lucide).

### Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
```

### Source prompt

Full spec: `prompts/AI_Designer_Agency.md` in
[xiiiabu/motionsites.ai](https://github.com/xiiiabu/motionsites.ai).
