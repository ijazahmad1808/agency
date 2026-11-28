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
]

export const POST_TAGS = ['All', 'Strategy', 'Design', 'Engineering']
