import { TESTIMONIALS } from '../data/testimonials'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients, not"
          accent="case studies"
          subtitle="The numbers are in the Work page. These are the people behind them."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.company} delay={0.08 * i} className="h-full">
              <figure className="liquid-glass group flex h-full flex-col rounded-2xl p-8 transition-transform duration-500 hover:-translate-y-1.5">
                {/* Metric */}
                <div className="flex items-baseline gap-3 border-b border-border pb-6">
                  <span className="font-accent text-4xl italic text-foreground">
                    {t.metric}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">
                    {t.metricLabel}
                  </span>
                </div>

                {/* Quote — oversized serif glyph, no icon dependency */}
                <blockquote className="relative mt-6 flex-1">
                  <span
                    aria-hidden="true"
                    className="font-accent pointer-events-none absolute -left-1 -top-5 select-none text-6xl italic text-foreground/15"
                  >
                    “
                  </span>
                  <p className="relative font-accent text-lg italic leading-relaxed text-foreground/90">
                    {t.quote}
                  </p>
                </blockquote>

                {/* Author */}
                <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  <img
                    src={t.avatar}
                    alt={`${t.name}, ${t.role} at ${t.company}`}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
