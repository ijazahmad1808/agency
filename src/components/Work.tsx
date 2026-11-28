import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Work() {
  const featured = PROJECTS.slice(0, 4)

  return (
    <section id="work" className="bg-background px-8 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-center font-body text-4xl font-medium tracking-[-2px] text-foreground md:text-5xl"
        >
          Selected{' '}
          <span className="font-accent font-normal italic">Work</span>
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center text-lg text-muted-foreground"
        >
          A curated collection of projects where bold design meets intelligent
          technology.
        </motion.p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <Link
              to="/work"
              className="liquid-glass-strong inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium text-foreground"
            >
              View all work <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
