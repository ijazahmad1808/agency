import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Hls from 'hls.js'

const STREAM_URL =
  'https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8'

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function CTA() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null

    if (Hls.isSupported()) {
      hls = new Hls()
      hls.loadSource(STREAM_URL)
      hls.attachMedia(video)
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS fallback
      video.src = STREAM_URL
    }

    return () => {
      hls?.destroy()
    }
  }, [])

  return (
    <section
      id="contact"
      className="relative z-10 flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_60%)]" />

      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoReady(true)}
      />

      {/* Gradient fades + overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-gradient-to-t from-background to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[5] bg-black/30" />

      <div className="relative z-10 mx-auto max-w-3xl px-8 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          custom={0}
          className="mb-6 font-body text-4xl font-medium tracking-[-2px] text-foreground md:text-5xl lg:text-6xl"
        >
          Ready to{' '}
          <span className="font-accent font-normal italic">Transform</span>{' '}
          Your Brand?
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          custom={1}
          className="mb-10 text-lg text-muted-foreground"
        >
          Let's build something extraordinary together.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          custom={2}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="mailto:hello@viralmedia.agency"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-foreground px-10 py-4 text-sm font-semibold tracking-wide text-background"
          >
            START A PROJECT
          </motion.a>
          <motion.a
            href="mailto:hello@viralmedia.agency?subject=Book%20a%20call"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass-strong rounded-full px-10 py-4 text-sm font-semibold tracking-wide text-foreground"
          >
            BOOK A CALL
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
