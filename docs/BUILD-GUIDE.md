# MotionSites.ai → Production Site — Build Playbook

How to go from an empty repo to a live, optimized, multi-page site in one agent
session, based on what worked building `ijazahmad1808/agency` (VIRALMEDIA) and
deploying it to Vercel. Feed this file to your next agent session together with
your one-line brief.

---

## 0. The brief you give the new agent

> "Build the <X> site from https://github.com/xiiiabu/motionsites.ai into this
> repo. Self-host every asset (no external requests), multi-page with React
> best practices (lazy loading, code splitting), deploy to Vercel."

That one paragraph reproduces 90% of the work. This playbook is the other 10%.

---

## 1. Pick the site (5 minutes)

```bash
git clone --depth 1 https://github.com/xiiiabu/motionsites.ai /tmp/motionsites
ls /tmp/motionsites/prompts/
```

- `prompts/` holds 65 build specs; each file is a complete brief (fonts,
  palette, sections, asset URLs, dependencies).
- Read 2–4 candidates and pick one. We picked `AI_Designer_Agency.md`
  (the first "Landing Pages" entry) — a dark liquid-glass agency site.
- The prompt tells you the exact tech. For that family: **React + Vite +
  TypeScript + Tailwind + Framer Motion + lucide-react**.
  hls.js is unnecessary if you self-host plain MP4s (drop it).

---

## 2. Scaffold (hand-write, don't fight the CLI)

Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`,
`postcss.config.js`, `index.html`, `src/index.css`, `src/main.tsx`.

**vite.config.ts — mandatory for the sandbox preview (host 403 without it):**

```ts
export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
```

- Fonts: self-host via `@fontsource` (e.g. `npm i @fontsource/barlow
  @fontsource/instrument-serif`), import weights in `main.tsx`.
  **Never link Google Fonts** — zero external requests is the goal.
- `src/index.css`: HSL design tokens + signature utility classes
  (e.g. `.liquid-glass` — translucent fill + 1.4px gradient-border mask).

Dev server: `npm run dev` → http://localhost:5173 (if the preview shows 403,
`allowedHosts: true` is missing; if it 404s on refresh, that's normal SPA +
`vite preview` behavior on unknown deep links, fine for dev).

---

## 3. Assets — the step everyone gets wrong

**Rule 1: CDN downloads are blocked in this sandbox** (curl to
cloudfront.net / Mux / cleanshot ends in `SSL_ERROR_SYSCALL` / HTTP 000).
Do NOT try repeatedly. Instead:

**Rule 2: the motionsites.ai repo ships the exact assets its prompts use.**
Copy them:

```bash
cp /tmp/motionsites/assets/videos/AI_Designer_Agency_0.mp4 public/videos/hero.mp4
cp /tmp/motionsites/assets/*.gif public/images/   # then convert (below)
```

**Rule 3: convert GIFs to H.264 MP4 and crush the videos.**
GIFs are 5–10× the size of the same video. `ffmpeg` may be absent — the pip
wheel ships a static binary:

```bash
python3 -m pip install --break-system-packages imageio-ffmpeg
FF=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")

# animated gif -> mp4 (yuv420p needs even dims)
$FF -y -i in.gif -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 \
    -crf 26 -preset slow -pix_fmt yuv420p -an -movflags +faststart out.mp4

# full-screen hero video: downscale, CRF ~30, strip audio it never uses
$FF -y -i hero-src.mp4 -vf "scale=1080:1080" -c:v libx264 -crf 30 \
    -preset slow -an -movflags +faststart public/videos/hero.mp4

# poster frames for every video (instant first paint)
$FF -y -ss 0.5 -i in.mp4 -frames:v 1 -q:v 6 poster.jpg
```

Result we got: `public/` went **43 MB → 3.4 MB**.
`ImageMagick convert -layers Optimize` made GIFs *bigger* — don't bother.

**Verification gate:** `grep -rn "https://" src/ index.html` must return
nothing except maybe comments/README. Everything in `public/`.

---

## 4. Multi-page structure (the "add all pages" expansion)

`npm i react-router-dom`, then:

- **Routes** in `App.tsx`: `BrowserRouter` + `<Routes>`, a `Layout` route
  (Navbar/Outlet/Footer + ScrollToTop), one **`React.lazy` chunk per page**,
  `Suspense` fallback, `ErrorBoundary` at the root.
  Use `createBrowserRouter` or `<Routes>` — both fine.
- **ScrollToTop**: `window.history.scrollRestoration = 'manual'`; remember
  `scroll:{location.key}` in sessionStorage; `POP` → restore, else scroll to top.
- **LazyVideo component** (IntersectionObserver: set `src` near viewport,
  play on intersect/pause off, `preload="none"`, `poster=` support, fade in on
  `canplay`). **All** videos go through it — never a bare `<video autoPlay>`.
- Images: native `loading="lazy" decoding="async"`; blog covers are JPEGs,
  not GIFs.
- **Data-driven**: `src/data/projects.ts`, `posts.ts`, `services.ts`,
  `testimonials.ts` — pages render from data; slugs power `/work/:slug`,
  `/blog/:slug`.
- **Shared**: `Reveal` (whileInView fade-up), `SectionHeading`,
  `ProjectCard`, `ScrollToTop`, `ErrorBoundary`, `usePageTitle`
  (title + meta description + canonical + og:* per route), `useJsonLd`.
- Navbar: router `NavLink`s with active state, mobile hamburger with
  `aria-expanded`/Escape/route-change close, **prefetch route chunk on
  hover/focus** (`PREFETCH[path]?.()`) — navigation feels instant.
- Footer: real links only. If something doesn't exist yet, **don't link it to
  `/`** — point it somewhere real or delete it.

---

## 5. Vercel deployment (order matters)

1. Commit → branch → `gh pr create` → `gh pr merge <n> --merge` → `main`
   is always production-ready. Wait ~30s after merge.
2. **`vercel.json` is required for SPA deep links** — without the rewrite,
   `/work/foo` on refresh 404s:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [
    { "source": "/(.*)", "headers": [
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "X-Frame-Options", "value": "DENY" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }] },
    { "source": "/assets/(.*)", "headers": [
      { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ],
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

3. In Vercel: the **GitHub integration must be installed first** or
   `create_project` returns `400 ... install the GitHub integration first`.
   Owner does this once (Vercel → Settings → Git). Then:
   - `list_projects` (check it doesn't exist) → `create_project`
     `{ name, framework: "vite", git_repository: { type: "github",
     repo: "owner/repo" }, build_command: "npm run build",
     output_directory: "dist", team_id: <team> }`
   - `create_deployment` `{ git_source: { type: "github", repoId, ref: "main" },
     target: "production", team_id }` → poll `get_deployment` until
     `ready_state: "READY"` (and `readySubstate: "PROMOTED"`).
   - Every merge to `main` auto-deploys. Alias: `https://<project>-<team>.vercel.app`.

**Reading the dashboard:** static SPA ⇒ **Function Invocations = 0 forever**,
CDN Requests = every file served (page view ≈ 10+ files), Error Rate should
stay 0.0%. "Deployment Protection / SSO" on non-custom domains can show a
login wall — that's a team setting, not a bug.

---

## 6. Optimization checklist (what "done" meant here)

- [ ] Zero external requests (`grep -rn "https://" src/ index.html` clean)
- [ ] Videos ≤ ~3 MB, `-movflags +faststart`, audio stripped, posters set
- [ ] No GIFs for animation (all H.264 MP4)
- [ ] Route-level code splitting; initial JS ≈ ≤ 400 KB raw / ~130 KB gzip
- [ ] `manualChunks` vendor split (react / motion / icons)
- [ ] Hero video preloaded (`<link rel="preload" as="video">`) — it's the LCP
- [ ] Per-page `<title>`/description/canonical/og tags + sitemap.xml
      (auto-generated from `src/data/` in a `prebuild` script) + robots.txt
- [ ] favicon.svg + favicon.ico + apple-touch-icon + site.webmanifest
- [ ] og-image.jpg 1200×630 + JSON-LD (Organization + WebSite)
- [ ] Security headers in vercel.json; immutable caching for /assets
- [ ] ErrorBoundary, 404 page, keyboard/Escape for menus, skip-link

---

## 7. Pitfalls hit in this exact session (don't relearn them)

1. **e2b preview 403** → `allowedHosts: true` in vite server *and* preview.
2. **Direct CDN asset downloads fail** → copy assets from the cloned
   motionsites.ai repo; never hotlink them either.
3. **ImageMagick GIF optimization backfires** → use ffmpeg, delete the GIFs.
4. **`-mt-[325px]` overlap**: section order matters — anything placed before a
   negative-margin overlap section gets covered by it. (Our testimonials were
   swallowed by the video until reordered.)
5. **Infinite marquee in framer-motion froze** under
   `MotionConfig reducedMotion="user"` → use pure-CSS `@keyframes` +
   `animation-play-state: paused` on hover/focus.
6. **`reducedMotion="user"` + `LazyVideo` hard-block** froze the site on the
   owner's machine (OS "animation effects: off" / reduce motion) → videos must
   still play; relax OS-level motion dogma for brand sites, or scope it.
7. **Giant typographic wordmark** (`font-size: 17–20vw`) renders muddy and
   crops unevenly → removed; restraint beats spectacle.
8. **`usePageTitle`-style hooks must be called before any early return**
   (`if (!item) return <Navigate/>`) or React hook order breaks.
9. **Vercel first deploy**: repo link fails without the GitHub integration
   installed; SPA needs the `/(.*) → /index.html` rewrite; the connector's
   `files` deploy can't take binary assets — always deploy from git.
10. **"Empty blog / error" that wasn't** → it was a transient deploy state;
    check the deployment READY status + hard-refresh (Ctrl+Shift+R) before
    "fixing" code.

---

## 8. Workflow rhythm that kept quality high

- One PR per change, always merged into `main` → auto-deploys → ask the owner
  before each merge (`gh pr create` / `gh pr merge <n> --merge`).
- Verify after every change: `npm run build` clean, routes return 200
  (`curl -o /dev/null -w "%{http_code}" localhost:5173/<route>`),
  then poll the new deployment until `READY`.
- Owner reviews via screenshots → treat every screenshot as a bug report with
  a vision check: look at it before editing.
- Ask (`ask_user`) for scope decisions; everything else: decide, do, show.
- Keep a data-driven `src/data/` so content changes never touch markup.

---

## 9. Concrete prompt cheat-sheet for the next session

```
Build the "<prompt name from motionsites.ai>" site from
https://github.com/xiiiabu/motionsites.ai into this repo, exactly following
its spec.

Hard requirements:
- All assets downloaded locally into public/ (no external requests at runtime)
- React + Vite + TS + Tailwind + Framer Motion, multi-page (React Router)
- React best practices: route code-splitting via React.lazy, IntersectionObserver
  video loading, lazy images, error boundary, per-page meta/OG
- Fully optimized: compress videos, replace GIFs with MP4, generated posters
- vercel.json: SPA rewrites + security headers; deploy to Vercel (production),
  merge PRs to main to trigger deploys
- Ask before merging each PR; show me the result after each deploy
```

If you want the process distilled further: pick prompt → scaffold → copy +
compress assets → build sections → expand to pages → polish loop with
screenshots → vercel.json → deploy → iterate.
