import LazyVideo from './LazyVideo'

const SHOWCASE_VIDEO = '/videos/showcase.mp4'

export default function VideoShowcase() {
  return (
    <section className="relative z-0 -mt-[325px] h-[650px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.10),transparent_60%)]" />

      <LazyVideo
        src={SHOWCASE_VIDEO}
        poster="/images/showcase-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Top & bottom gradient fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
