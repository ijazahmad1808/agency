import { useState } from 'react'
import { motion } from 'framer-motion'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260326_073936_8dd07fdb-4f6b-4220-a3f0-9dedfaab0c88.mp4'

const AVATARS = [
  'https://i.pravatar.cc/64?img=12',
  'https://i.pravatar.cc/64?img=32',
  'https://i.pravatar.cc/64?img=45',
]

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
  const [videoReady, setVideoReady] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      {/* Fallback gradient behind video */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_bottom,rgba(255,255,255,0.14),transparent_60%)]" />

      <video
        className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-1000 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        } -translate-y-[100px] md:translate-y-0`}
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoReady(true)}
      />

      {/* Bottom gradient overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-background to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-end px-8 pb-10 text-center md:pb-20">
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
      </div>
    </section>
  )
}
