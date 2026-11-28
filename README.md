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
