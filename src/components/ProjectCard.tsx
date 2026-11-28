import { memo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'
import LazyVideo from './LazyVideo'

interface ProjectCardProps {
  project: Project
  index?: number
}

const ProjectCard = memo(function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="group block"
        aria-label={`View ${project.title} case study`}
      >
        <div className="liquid-glass aspect-[4/3] overflow-hidden rounded-2xl">
          {project.media.type === 'video' ? (
            <LazyVideo
              src={project.media.src}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <img
              src={project.media.src}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>
        <h3 className="mt-5 font-body text-xl font-medium text-foreground transition-colors group-hover:text-white">
          {project.title}
        </h3>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          {project.category}
        </p>
      </Link>
    </motion.article>
  )
})

export default ProjectCard
