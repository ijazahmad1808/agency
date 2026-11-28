# Agency

AI-powered web design agency sites, built from the
[MotionSites.ai prompt library](https://github.com/xiiiabu/motionsites.ai).

## Site 01 — VIRALMEDIA (AI Designer Agency)

Dark liquid-glass landing page for an AI web design agency, recreated from
[`prompts/AI_Designer_Agency.md`](https://github.com/xiiiabu/motionsites.ai/blob/main/prompts/AI_Designer_Agency.md)
in the MotionSites.ai repo.

- **Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS 3 + Framer Motion + hls.js
- **Fonts:** Barlow (body/UI) + Instrument Serif (italic accents)
- **Sections:** fixed navbar → full-screen hero with background video + email
  subscribe → scroll-reveal About → Selected Work (2×2 grid) → parallax
  video showcase → full-screen HLS CTA → footer
- **Signature effect:** `.liquid-glass` / `.liquid-glass-strong` glassmorphism
  with gradient-border mask (see `src/index.css`)

### Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

### Source prompt

Full spec: `prompts/AI_Designer_Agency.md` in
[xiiiabu/motionsites.ai](https://github.com/xiiiabu/motionsites.ai).
Video assets stream from the URLs in that prompt (CloudFront / Mux /
Cleanshot); if a stream is unreachable the page falls back to a subtle
radial gradient so layout never breaks.
