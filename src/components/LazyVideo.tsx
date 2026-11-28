import { useEffect, useRef, useState } from 'react'

interface LazyVideoProps {
  src: string
  className?: string
  /** Play/pause automatically based on viewport visibility (default true) */
  autoPlayInView?: boolean
  /** Optional poster image shown while the video loads */
  poster?: string
}

/**
 * Video that only loads its source when it approaches the viewport,
 * and plays/pauses based on visibility — saves bandwidth and CPU.
 */
export default function LazyVideo({
  src,
  className,
  autoPlayInView = true,
  poster,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const video = ref.current
    if (!video || reducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          if (!loaded) {
            video.src = src
            setLoaded(true)
          }
          if (autoPlayInView) video.play().catch(() => {})
        } else if (autoPlayInView) {
          video.pause()
        }
      },
      { rootMargin: '200px' },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [src, loaded, autoPlayInView, reducedMotion])

  if (reducedMotion) {
    return poster ? (
      <img src={poster} alt="" className={className} decoding="async" />
    ) : null
  }

  return (
    <video
      ref={ref}
      className={`${className ?? ''} transition-opacity duration-1000 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
      loop
      muted
      playsInline
      preload="none"
      poster={poster}
      onCanPlay={() => setReady(true)}
    />
  )
}
