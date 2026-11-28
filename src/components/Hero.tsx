import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import LazyVideo from './LazyVideo'

const HERO_VIDEO = '/videos/hero.mp4'

const AVATARS = ['/avatars/avatar-1.svg', '/avatars/avatar-2.svg', '/avatars/avatar-3.svg']

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Hero() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <section ref={sectionRef} id="top" className="relative h-screen w-full overflow-hidden">
      {/* Fallback gradient behind video */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_bottom,rgba(255,255,255,0.14),transparent_60%)]" />

      <LazyVideo
        src={HERO_VIDEO}
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover object-bottom -translate-y-[100px] md:translate-y-0"
      />

      {/* Bottom gradient overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-background to-transparent" />

      {/* Content (parallax drift on scroll) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-end px-8 pb-10 text-center md:pb-20"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6 flex items-center gap-3"
        >
          <div className="flex -space-x-2">
            {AVATARS.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-8 w-8 rounded-full border-2 border-background object-cover"
                loading="lazy"
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            7,000+ brands already transformed
          </p>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="font-body text-3xl font-medium tracking-[-1px] text-foreground sm:text-5xl md:text-6xl md:tracking-[-2px] lg:text-7xl"
        >
          Build Stunning with{' '}
          <span className="font-accent font-normal italic">AI Magic</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-4 whitespace-normal text-sm text-muted-foreground md:whitespace-nowrap md:text-lg"
        >
          AI-powered websites crafted for beauty, speed, and lasting
          performance.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-8 w-full max-w-lg"
        >
          {subscribed ? (
            <p className="liquid-glass rounded-full px-6 py-4 text-sm font-medium text-foreground">
              You're on the list — welcome aboard.
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="liquid-glass flex items-center gap-2 rounded-full p-1.5 md:p-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full flex-1 bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="shrink-0 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold tracking-wide text-background"
              >
                SUBSCRIBE
              </motion.button>
            </form>
          )}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-label="Scroll to explore"
        className="absolute bottom-5 right-6 z-10 hidden flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
          Scroll
        </span>
        {/* Hand-drawn mouse glyph — no icon dependency */}
        <svg width="20" height="32" viewBox="0 0 20 32" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="18" height="30" rx="9" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
          <motion.circle
            cx="10"
            r="2.2"
            fill="currentColor"
            animate={{ cy: [7, 14, 7], opacity: [0.9, 0.25, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </motion.button>
    </section>
  )
}
