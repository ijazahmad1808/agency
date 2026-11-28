export interface Project {
  slug: string
  title: string
  category: string
  tags: string[]
  year: string
  description: string
  longDescription: string[]
  results: { value: string; label: string }[]
  media: { type: 'image' | 'video'; src: string }
}

export const PROJECTS: Project[] = [
  {
    slug: 'nova-finance',
    title: 'Nova Finance',
    category: 'Brand & Web Design',
    tags: ['Brand Identity', 'Web Design', 'Motion'],
    year: '2026',
    description:
      'A fintech brand reborn — dark, precise, and unmistakably premium.',
    longDescription: [
      'Nova Finance came to us with a product people trusted but a brand nobody remembered. We rebuilt the identity from the ground up: a monochrome system with a single electric accent, paired with a marketing site that moves like the product itself.',
      'Every section was designed around one idea — clarity at speed. Animated data visualizations, scroll-driven storytelling, and a conversion-focused hero lifted signups within the first month of launch.',
    ],
    results: [
      { value: '+212%', label: 'Signups after relaunch' },
      { value: '0.8s', label: 'Median load time' },
      { value: '4.9/5', label: 'Client satisfaction' },
    ],
    media: { type: 'image', src: '/images/work-1.gif' },
  },
  {
    slug: 'pulse-health',
    title: 'Pulse Health',
    category: 'AI Web Development',
    tags: ['AI Platform', 'Web App', 'Design System'],
    year: '2026',
    description:
      'An AI health platform with a human face — calm, clinical, trustworthy.',
    longDescription: [
      'Pulse Health needed a web experience that felt as intelligent as their diagnostic engine, without losing warmth. We designed a soft, light-on-dark interface with generous whitespace and micro-interactions that respond to every input.',
      'The build pairs a component-driven design system with real-time AI previews, so visitors can experience the product before ever booking a consultation.',
    ],
    results: [
      { value: '3.2×', label: 'Consultation bookings' },
      { value: '98', label: 'Lighthouse performance' },
      { value: '−41%', label: 'Bounce rate' },
    ],
    media: { type: 'image', src: '/images/work-2.gif' },
  },
  {
    slug: 'drift-studios',
    title: 'Drift Studios',
    category: 'Website Optimization',
    tags: ['Performance', 'SEO', 'Conversion'],
    year: '2025',
    description:
      'Same site, new physics — a performance overhaul that doubled conversions.',
    longDescription: [
      'Drift Studios had traffic but no traction. Our audit found a 6-second load time, an invisible value proposition, and a checkout flow with eleven unnecessary steps.',
      'We rebuilt the funnel end-to-end: compressed media, deferred everything non-critical, and rewrote the page around a single offer. The result was a site that loads instantly and sells quietly.',
    ],
    results: [
      { value: '2.1×', label: 'Conversion rate' },
      { value: '6s → 0.9s', label: 'Load time' },
      { value: '+68%', label: 'Organic traffic' },
    ],
    media: { type: 'image', src: '/images/work-3.gif' },
  },
  {
    slug: 'arc-commerce',
    title: 'Arc Commerce',
    category: 'Brand & Development',
    tags: ['E-commerce', 'Brand', 'Development'],
    year: '2025',
    description:
      'A storefront that feels like a gallery — commerce without the clutter.',
    longDescription: [
      'Arc Commerce sells objects people keep for decades. Their store needed to feel like the products: considered, tactile, and quietly luxurious.',
      'We built a headless storefront with cinematic product films, one-tap checkout, and a brand system that extends from packaging to pixel.',
    ],
    results: [
      { value: '+94%', label: 'Average order value' },
      { value: '1.4×', label: 'Repeat purchase rate' },
      { value: '12', label: 'Design awards shortlisted' },
    ],
    media: { type: 'image', src: '/images/work-4.gif' },
  },
  {
    slug: 'lumen-ai',
    title: 'Lumen AI',
    category: 'AI Web Development',
    tags: ['AI Product', 'Landing Page', 'Motion'],
    year: '2026',
    description:
      'Launching an AI copilot — a site that demos itself in ten seconds.',
    longDescription: [
      'Lumen AI had a revolutionary copilot and a forgettable landing page. We replaced static screenshots with a live, self-running demo embedded directly in the hero.',
      'Visitors now see the product think in real time — and the waitlist tripled in the first three weeks.',
    ],
    results: [
      { value: '3×', label: 'Waitlist growth' },
      { value: '10s', label: 'Time to first demo' },
      { value: '+57%', label: 'Demo-to-signup rate' },
    ],
    media: { type: 'video', src: '/videos/showcase.mp4' },
  },
  {
    slug: 'orbit-labs',
    title: 'Orbit Labs',
    category: 'Brand & Web Design',
    tags: ['Brand Identity', 'Web Design', '3D'],
    year: '2025',
    description:
      'A space-tech brand with gravity — identity and site for a new era.',
    longDescription: [
      'Orbit Labs builds the infrastructure for satellite constellations. Their brand had to communicate precision, ambition, and calm authority.',
      'We created a visual language of orbital motion — sweeping arcs, glass surfaces, and typography that feels engineered. The site now anchors every investor conversation.',
    ],
    results: [
      { value: '$40M', label: 'Series A raised post-launch' },
      { value: '9', label: 'Press features' },
      { value: '100%', label: 'Investor pitch usage' },
    ],
    media: { type: 'video', src: '/videos/hero.mp4' },
  },
]

export const CATEGORIES = [
  'All',
  'Brand & Web Design',
  'AI Web Development',
  'Website Optimization',
  'Brand & Development',
]
