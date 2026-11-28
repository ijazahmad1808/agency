import { motion } from 'framer-motion'

/**
 * Selected-clients wordmark marquee.
 * Pure typography — each client gets its own treatment, grayscale,
 * so the strip reads as a wall of client marks without any logo assets.
 */
const CLIENTS: { name: string; className: string }[] = [
  { name: 'Nova Finance', className: 'font-body font-semibold uppercase tracking-[0.18em]' },
  { name: 'Pulse Health', className: 'font-accent italic' },
  { name: 'DRIFT STUDIOS', className: 'font-body font-medium tracking-[0.3em]' },
  { name: 'Arc Commerce', className: 'font-body font-semibold normal-case tracking-tight' },
  { name: 'Lumen AI', className: 'font-accent' },
  { name: 'ORBIT LABS', className: 'font-body font-semibold uppercase tracking-[0.22em]' },
]

export default function LogoMarquee() {
  const doubled = [...CLIENTS, ...CLIENTS]

  return (
    <section
      aria-label="Selected clients"
      className="relative overflow-hidden border-y border-border bg-background py-10"
    >
      <p className="mb-6 text-center text-[10px] font-medium uppercase tracking-[0.35em] text-muted-foreground">
        Trusted by teams at
      </p>

      <div
        className="relative"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
        }}
      >
        <motion.div
          className="flex w-max items-center gap-20 pr-20"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
        >
          {doubled.map((client, i) => (
            <span
              key={`${client.name}-${i}`}
              aria-hidden={i >= CLIENTS.length}
              className={`whitespace-nowrap text-xl text-foreground/30 transition-colors hover:text-foreground/60 md:text-2xl ${client.className}`}
            >
              {client.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
