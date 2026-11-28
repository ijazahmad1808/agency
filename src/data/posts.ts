export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tag: string
  cover: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'why-ai-websites-convert-better',
    title: 'Why AI-built websites convert better (and when they don\'t)',
    excerpt:
      'AI lets us test a hundred layouts in an afternoon. Here\'s how we use that superpower without losing the human touch that actually sells.',
    date: 'Nov 18, 2026',
    readTime: '6 min read',
    tag: 'Strategy',
    cover: '/images/work-1-cover.jpg',
    body: [
      'The first thing most people get wrong about AI web design is thinking it\'s about speed. Speed is the side effect. The real advantage is iteration: we can explore a hundred directions in the time a traditional studio sketches three.',
      'But a hundred directions is only useful if you know which one wins. That\'s why every AI-generated variant we ship goes through the same gauntlet — heatmaps, session replays, and real conversion data from sites like Nova Finance and Pulse Health.',
      'The pattern we keep seeing: AI wins on structure, humans win on soul. The best-converting pages pair machine-optimized layout with one unmistakably human moment — a sentence only a founder would write, an image only a team that cares would shoot.',
      'Our rule of thumb: let AI handle the 90% that\'s pattern, and spend human hours on the 10% that\'s personality. That\'s where trust is built — and trust is what converts.',
    ],
  },
  {
    slug: 'the-real-cost-of-a-slow-first-impression',
    title: 'The real cost of a slow first impression',
    excerpt:
      'Visitors decide in 50 milliseconds whether to trust you. The math on what a one-second delay actually costs a brand — and how to fix it.',
    date: 'Nov 8, 2026',
    readTime: '7 min read',
    tag: 'Engineering',
    cover: '/images/blog-speed.jpg',
    body: [
      'Every extra second of load time costs somewhere between 7% and 20% of conversions, depending on who you ask — but the average hides the real story. The people who bounce at second three were never going to fill out the form anyway. They were evaluating you, and your site told them you were slow.',
      'Speed is a brand signal. Fast sites read as competent, current, and trustworthy. Slow sites read as a company that doesn\'t Sweat the details — and if you won\'t sweat this, why would a customer trust you with their money?',
      'The usual suspects are boring and fixable: uncompressed hero media, render-blocking fonts, tracking scripts loaded before content, and images shipped at three times their display size. None of these require a redesign — they require discipline.',
      'Our launch checklist treats performance as a feature with an owner, not a report you run at the end. Set a budget, test on a mid-range phone over 4G, and refuse to ship anything that breaks it.',
      'Drift Studios went from 6 seconds to 0.9 and doubled conversions. Half the internet still thinks performance is an engineering concern. It\'s a revenue concern wearing an engineering costume.',
    ],
  },
  {
    slug: 'liquid-glass-design-system',
    title: 'Liquid glass: the design system behind our dark interfaces',
    excerpt:
      'Our signature glass effect isn\'t a filter — it\'s a system. Here\'s how we build depth, borders, and light with pure CSS.',
    date: 'Oct 30, 2026',
    readTime: '4 min read',
    tag: 'Design',
    cover: '/images/work-2-cover.jpg',
    body: [
      'Liquid glass started as an experiment: what if a border could behave like light hitting the edge of real glass? The answer turned out to be a gradient mask — bright at the top and bottom edges, transparent through the middle.',
      'Paired with a subtle luminosity blend and a 4px backdrop blur, the effect gives every surface a physical quality that flat design can\'t match. On dark interfaces it\'s especially powerful, because light has somewhere to go.',
      'The system has two strengths: a whisper-quiet variant for large surfaces, and a stronger one for buttons and pills. Both share the same gradient logic, so the whole interface feels like it was carved from one material.',
      'We\'ve open-sourced the CSS in our agency repo. Steal it — then make it yours.',
    ],
  },
  {
    slug: 'a-field-guide-to-briefing-ai',
    title: 'A field guide to briefing AI (for founders)',
    excerpt:
      'Garbage in, garbage out applies double to AI design. The exact briefing framework we use to get agency-grade work from machines.',
    date: 'Oct 22, 2026',
    readTime: '8 min read',
    tag: 'Strategy',
    cover: '/images/blog-ai-founders.jpg',
    body: [
      'The quality of what AI returns is a mirror of the quality of what you put in. Most failed AI projects fail at the brief, not the model — the founder describes the site they want instead of the outcome they need.',
      'Brief outcomes, not pixels: "we need 40% more demo requests from organic traffic" gives the machine something to optimize. "Make the hero bigger" gives it nothing.',
      'Always include: who this is for, what they must believe by the fold, what one action they should take, and what proof you have. Those four ingredients unlock usable first drafts; everything else is seasoning.',
      'Give the AI your constraints as gospel — budget, timeline, brand non-negotiables — because constraints are what separate taste from noise. An unconstrained model produces beautiful averages.',
      'Finally, insist on seeing the reasoning, not just the renders. Asking "why this layout?" surfaces assumptions you can correct before they\'re baked into every page.',
    ],
  },
  {
    slug: 'performance-is-a-feature',
    title: 'Performance is a feature: our 1-second budget',
    excerpt:
      'Every VIRALMEDIA site ships under one second. Here\'s the checklist we run before anything goes live.',
    date: 'Oct 12, 2026',
    readTime: '5 min read',
    tag: 'Engineering',
    cover: '/images/work-3-cover.jpg',
    body: [
      'A visitor decides whether to trust your site in about 50 milliseconds — long before your hero animation finishes. Speed isn\'t polish; it\'s the first impression.',
      'Our budget is simple: under 1 second to first paint, under 2 seconds to fully interactive, on a mid-range phone over 4G. Every project starts with that budget and every asset has to justify itself against it.',
      'The checklist: route-level code splitting, lazy-loaded media below the fold, self-hosted fonts with no render-blocking requests, and videos that only play when they\'re actually on screen.',
      'Drift Studios went from 6 seconds to 0.9 — and conversions doubled. Performance is the cheapest growth hack we know.',
    ],
  },
  {
    slug: 'from-figma-to-production-in-days',
    title: 'From Figma to production in days, not months',
    excerpt:
      'Our build pipeline turns approved designs into shipped pages in under two weeks — here\'s the anatomy of that speed.',
    date: 'Sep 28, 2026',
    readTime: '6 min read',
    tag: 'Design',
    cover: '/images/blog-figma-production.jpg',
    body: [
      'The traditional waterfall — design everything, hand it off, wait three months, discover the gaps — is how agencies pad timelines. We run design and build as one continuous motion instead.',
      'It starts with a component inventory, not screens. Every element the design system needs is named and built before any page is composed, so assembling pages becomes assembly, not invention.',
      'AI collapses the middle: layout generation, copy variants, and responsive token mapping all happen in hours. Humans keep the judgment calls — hierarchy, rhythm, restraint.',
      'We demo working pages daily, not decks weekly. Feedback arrives while it\'s cheap, and the client watches their site become real instead of trusting a handoff.',
      'The result isn\'t just speed — it\'s fidelity. When the designers and engineers share one source of truth, what ships is what was designed.',
    ],
  },
  {
    slug: 'why-we-self-host-every-asset',
    title: 'Why we self-host every asset (and you should too)',
    excerpt:
      'Third-party CDNs fail, drift, and disappear. The case for owning every byte your site serves.',
    date: 'Sep 15, 2026',
    readTime: '5 min read',
    tag: 'Engineering',
    cover: '/images/blog-self-host.jpg',
    body: [
      'Every external request is a promise someone else keeps. Third-party CDNs throttle, drift, disappear, or get compromised — and when they do, your beautiful site renders beautifully broken.',
      'Self-hosting flips the equation. Fonts, videos, GIFs, avatars — every byte ships from your own infrastructure, cached on your own CDN edge, under your own cache policy.',
      'The objection is always size: "our assets are too big to host ourselves." That\'s not an objection, that\'s a diagnosis. Compress, transcode, and replace — our hero video went from 19MB to 1.1MB with zero visible loss.',
      'Self-hosted assets also unlock real budgets: content-hashed filenames with immutable caching, preload hints for critical media, and zero mystery latency from a DNS you don\'t control.',
      'Total external dependency count on our sites: zero. Every page works on a plane, on hotel Wi-Fi, and behind the strictest corporate proxy. That\'s what resilience looks like.',
    ],
  },
  {
    slug: 'the-psychology-of-dark-interfaces',
    title: 'The psychology of dark interfaces',
    excerpt:
      'Dark mode isn\'t an aesthetic toggle — it\'s a set of expectations about light, attention, and trust. Here\'s how we design for perception.',
    date: 'Aug 30, 2026',
    readTime: '6 min read',
    tag: 'Design',
    cover: '/images/blog-dark-interfaces.jpg',
    body: [
      'Dark interfaces work because they borrow the grammar of cinema and gallery light — a dark room where a few illuminated things demand attention. The moment you add too much light, you\'ve made an office at night.',
      'Contrast in dark UIs is a currency. Pure white on pure black is technically maximum contrast and experientially exhausting; we aim for warm off-whites on near-blacks, and reserve full white for actions.',
      'Depth replaces shadow. On light surfaces shadow grounds elements; on dark surfaces glow and edge-light does the job. A 1px gradient border reads brighter than any drop shadow ever will.',
      'Color behaves differently on black: saturation pops, pastels vibrate, gradients bloom. A palette that looks refined on white often looks neon on black — we tune every hue against the actual background, never in isolation.',
      'Dark design is not the absence of light. It\'s the choreography of it — and when it\'s done right, visitors feel premium without being able to say why.',
    ],
  },
  {
    slug: 'headless-commerce-without-the-headaches',
    title: 'Headless commerce without the headaches',
    excerpt:
      'Headless gives you freedom and footguns in equal measure. The architecture we use to keep the speed and skip the pain.',
    date: 'Aug 18, 2026',
    readTime: '7 min read',
    tag: 'Strategy',
    cover: '/images/blog-headless.jpg',
    body: [
      'Headless commerce promises design freedom and delivers dependency hell — unless you respect the boundary between content and transaction. Draw it wrong and you\'ll rebuild Shopify in React, badly.',
      'Our rule: the storefront owns experience, the commerce engine owns truth. Products, inventory, checkout, payments — the engine\'s job. Storytelling, brand, merchandising — ours.',
      'The practical stack for most mid-market brands: a composable engine, a content pipeline editors actually like, and a frontend that renders in under a second. Anything more exotic needs a business case, not enthusiasm.',
      'The wins are real: Arc Commerce saw a 94% lift in average order value after we moved merchandising into the content layer, where story could sell instead of grids.',
      'Headless is not a migration, it\'s a posture — fewer moving parts, clearer ownership, and a frontend you can change daily without asking a platform\'s permission.',
    ],
  },
]

export const POST_TAGS = ['All', 'Strategy', 'Design', 'Engineering']
