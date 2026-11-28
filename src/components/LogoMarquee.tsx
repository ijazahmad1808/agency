import type { ReactElement } from 'react'

/**
 * Selected-clients wordmark marquee.
 * One typographic system, six hand-drawn geometric marks —
 * cohesive, monochrome, and crisp at any size. Pure SVG + CSS,
 * no icon library, no generated wordmark assets.
 */
const CLIENTS: { name: string; mark: ReactElement; tracking?: string }[] = [
  {
    name: 'NOVA FINANCE',
    tracking: 'tracking-[0.22em]',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M4 18 L12 5 L20 18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8.2 14 H15.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Pulse Health',
    tracking: 'tracking-normal',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M2 12 H8 L10.5 6.5 L13.5 17 L16 12 H22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'DRIFT STUDIOS',
    tracking: 'tracking-[0.28em]',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M3 8 H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M6.5 12 H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M10 16 H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.4" />
      </svg>
    ),
  },
  {
    name: 'Arc Commerce',
    tracking: 'tracking-normal',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M4 16 A9 9 0 0 1 20 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Lumen AI',
    tracking: 'tracking-wide',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'ORBIT LABS',
    tracking: 'tracking-[0.24em]',
    mark: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <ellipse cx="12" cy="12" rx="9.5" ry="4.5" stroke="currentColor" strokeWidth="1.4" transform="rotate(-18 12 12)" />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" />
        <circle cx="20.2" cy="8.3" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
]

export default function LogoMarquee() {
  const doubled = [...CLIENTS, ...CLIENTS]

  return (
    <section
      aria-label="Selected clients"
      className="relative overflow-hidden border-y border-white/5 bg-background py-12"
    >
      <p className="mb-7 text-center text-[10px] font-medium uppercase tracking-[0.4em] text-muted-foreground">
        Trusted by teams at
      </p>

      <div
        className="marquee relative"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, black 14%, black 86%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 14%, black 86%, transparent)',
        }}
      >
        <div className="marquee-track flex w-max items-center gap-16 pr-16 md:gap-24 md:pr-24">
          {doubled.map((client, i) => (
            <span
              key={`${client.name}-${i}`}
              aria-hidden={i >= CLIENTS.length}
              className={`flex items-center gap-3 whitespace-nowrap text-foreground/35 transition-colors duration-300 hover:text-foreground/80 ${client.tracking ?? ''}`}
            >
              <span className="text-foreground/40">{client.mark}</span>
              <span className="font-body text-sm font-semibold uppercase md:text-base">
                {client.name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
