import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import Reveal from '../components/Reveal'
import LazyVideo from '../components/LazyVideo'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'
import { useJsonLd } from '../hooks/useJsonLd'
import { recordRecent } from '../lib/recent'

const OG_IMAGES: Record<string, string> = {
  'nova-finance': '/images/work-1-cover.jpg',
  'pulse-health': '/images/work-2-cover.jpg',
  'drift-studios': '/images/work-3-cover.jpg',
  'arc-commerce': '/images/work-4-cover.jpg',
  'lumen-ai': '/images/showcase-poster.jpg',
  'orbit-labs': '/images/showcase-poster.jpg',
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = PROJECTS.find((p) => p.slug === slug)

  const index = project ? PROJECTS.indexOf(project) : -1
  const next = project ? PROJECTS[(index + 1) % PROJECTS.length] : null

  usePageTitle(project?.title ?? 'Not found', project?.description, {
    image: project ? OG_IMAGES[project.slug] : undefined,
  })

  useJsonLd(
    project
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          creator: { '@type': 'Organization', name: 'VIRALMEDIA' },
          yearCreated: project.year,
        }
      : { '@context': 'https://schema.org', '@type': 'WebPage' },
  )

  useEffect(() => {
    if (project) recordRecent({ type: 'work', slug: project.slug, title: project.title })
  }, [project])

  if (!project) return <Navigate to="/work" replace />

  return (
    <>
      <section className="bg-background px-8 pb-24 pt-40">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} /> Back to work
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-8 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-3 font-body text-5xl font-medium tracking-[-2px] text-foreground md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              {project.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="liquid-glass mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
              {project.media.type === 'video' ? (
                <LazyVideo
                  src={project.media.src}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={project.media.src}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-10 space-y-6">
            {project.longDescription.map((para, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="text-lg leading-relaxed text-foreground/90">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {project.results.map((r, i) => (
              <Reveal key={r.label} delay={0.08 * i}>
                <div className="liquid-glass rounded-2xl p-6 text-center">
                  <p className="font-body text-3xl font-medium text-foreground">
                    {r.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{r.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {next && (
            <Reveal>
              <Link
                to={`/work/${next.slug}`}
                className="group mt-16 flex items-center justify-between rounded-2xl border border-border p-6 transition-colors hover:bg-white/5"
              >
                <div>
                  <p className="text-sm text-muted-foreground">Next project</p>
                  <p className="mt-1 font-body text-2xl font-medium text-foreground">
                    {next.title}
                  </p>
                </div>
                <ArrowRight
                  size={24}
                  className="text-muted-foreground transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          )}
        </div>
      </section>
      <CTA />
    </>
  )
}
