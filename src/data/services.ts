export interface Service {
  id: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  price: string
}

export const SERVICES: Service[] = [
  {
    id: 'brand-design',
    title: 'Brand Design',
    tagline: 'Identities with gravity',
    description:
      'Logos, systems, and visual languages that make your brand impossible to ignore — and easy to recognize anywhere.',
    deliverables: ['Logo & identity system', 'Typography & color', 'Brand guidelines', 'Art direction'],
    price: 'From $4,800',
  },
  {
    id: 'ai-web-design',
    title: 'AI Web Design',
    tagline: 'Designed to convert',
    description:
      'Interfaces informed by data from thousands of top-performing sites, then refined by senior designers until every pixel earns its place.',
    deliverables: ['UX research & wireframes', 'UI design system', 'Motion & interaction', 'Prototyping'],
    price: 'From $6,500',
  },
  {
    id: 'ai-web-development',
    title: 'AI Web Development',
    tagline: 'Built to perform',
    description:
      'Production React builds with route-level code splitting, lazy media, and sub-second loads — engineered like a product, not a brochure.',
    deliverables: ['React + TypeScript build', 'CMS integration', 'Performance budget', 'Analytics setup'],
    price: 'From $8,000',
  },
  {
    id: 'optimization',
    title: 'Optimization',
    tagline: 'Same site, new physics',
    description:
      'Audits and overhauls that turn slow, leaky funnels into fast, converting machines — without a full rebuild.',
    deliverables: ['Performance audit', 'SEO foundations', 'Conversion review', 'A/B testing roadmap'],
    price: 'From $2,400',
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We study your brand, market, and data — then define the one outcome the site must deliver.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'AI explores a hundred directions overnight. Senior designers curate, refine, and add the human soul.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Production React, lazy-loaded everything, sub-second loads. No page builders, no bloat.',
  },
  {
    step: '04',
    title: 'Launch & Learn',
    description:
      'We ship, measure, and iterate — your site gets smarter every week it\'s live.',
  },
]
