export interface Testimonial {
  quote: string
  metric: string
  metricLabel: string
  name: string
  role: string
  company: string
  avatar: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'VIRALMEDIA didn\'t just redesign our site — they rebuilt how customers feel about us. Signups tripled in a month, and our board noticed before they read the report.',
    metric: '+212%',
    metricLabel: 'signups after relaunch',
    name: 'Maya Chen',
    role: 'Chief Executive Officer',
    company: 'Nova Finance',
    avatar: '/avatars/client-maya.jpg',
  },
  {
    quote:
      'They understood something most agencies never do: healthcare is emotional. The result is calm, intelligent, and quietly beautiful — our consultation bookings are 3.2× what they were.',
    metric: '3.2×',
    metricLabel: 'consultation bookings',
    name: 'Dr. Imran Qureshi',
    role: 'Head of Product',
    company: 'Pulse Health',
    avatar: '/avatars/client-imran.jpg',
  },
  {
    quote:
      'It feels like walking into a gallery, not a checkout. Our customers slow down, stay longer, and buy more — average order value is up 94% and nobody can quite explain it.',
    metric: '+94%',
    metricLabel: 'average order value',
    name: 'Sofia Marino',
    role: 'Founder',
    company: 'Arc Commerce',
    avatar: '/avatars/client-sofia.jpg',
  },
]
