import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CATEGORIES, PROJECTS } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Work() {
  usePageTitle('Work', 'Selected projects where bold design meets intelligent technology.')
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () =>
      active === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === active),
    [active],
  )

  return (
    <>
      <section className="bg-background px-8 pb-8 pt-40">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected"
            accent="Work"
            subtitle="Every project below shipped under our 1-second performance budget — and every one moved a metric that mattered."
          />

          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={
                  active === cat
                    ? 'rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background'
                    : 'liquid-glass rounded-full px-5 py-2 text-sm font-medium text-foreground'
                }
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="py-16 text-center text-muted-foreground">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>
      <CTA />
    </>
  )
}
