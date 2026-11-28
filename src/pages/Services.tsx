import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { PROCESS, SERVICES } from '../data/services'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Services() {
  usePageTitle('Services', 'Brand design, AI web design, AI web development, and optimization.')

  return (
    <>
      <section className="bg-background px-8 pb-24 pt-40">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Services"
            title="What we"
            accent="do best"
            subtitle="Four disciplines, one obsession: websites that are beautiful, fast, and built to convert."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <Reveal key={service.id} delay={0.08 * (i % 2)}>
                <div className="liquid-glass flex h-full flex-col rounded-2xl p-8">
                  <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                    {service.tagline}
                  </p>
                  <h3 className="mt-3 font-body text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-foreground/90"
                      >
                        <Check size={16} className="shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                    <span className="font-body text-lg font-medium text-foreground">
                      {service.price}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to="/contact"
                        className="liquid-glass-strong inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground"
                      >
                        Start <ArrowRight size={14} />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-24">
            <SectionHeading
              eyebrow="Process"
              title="How it"
              accent="works"
              subtitle="A proven four-step path from first call to launch — in weeks, not quarters."
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((step, i) => (
                <Reveal key={step.step} delay={0.08 * i}>
                  <div className="liquid-glass h-full rounded-2xl p-6">
                    <p className="font-accent text-4xl italic text-foreground/60">
                      {step.step}
                    </p>
                    <h3 className="mt-4 font-body text-xl font-medium text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
