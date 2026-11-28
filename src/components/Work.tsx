import { useState } from 'react'
import { motion } from 'framer-motion'

const PROJECTS = [
  {
    title: 'Nova Finance',
    category: 'Brand & Web Design',
    image: 'https://motionsites.ai/assets/hero-grow-ai-preview-BlQ8tAQ-.gif',
  },
  {
    title: 'Pulse Health',
    category: 'AI Web Development',
    image: 'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  },
  {
    title: 'Drift Studios',
    category: 'Website Optimization',
    image: 'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  },
  {
    title: 'Arc Commerce',
    category: 'Brand & Development',
    image: 'https://motionsites.ai/assets/hero-neuralyn-preview-Br4FRDQA.gif',
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number]
  index: number
}) {
  const [imgOk, setImgOk] = useState(true)

  return (
    <motion.article
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group cursor-pointer"
    >
      <div className="liquid-glass aspect-[4/3] overflow-hidden rounded-2xl">
        {imgOk ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_65%)]">
            <span className="font-accent text-3xl italic text-foreground/80">
              {project.title}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-5 font-body text-xl font-medium text-foreground">
        {project.title}
      </h3>
      <p className="mt-1 font-body text-sm text-muted-foreground">
        {project.category}
      </p>
    </motion.article>
  )
}

export default function Work() {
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
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
