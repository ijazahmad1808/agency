import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { POSTS } from '../data/posts'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'
import { useJsonLd } from '../hooks/useJsonLd'
import { recordRecent } from '../lib/recent'

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>()
  const post = POSTS.find((p) => p.slug === slug)

  const index = post ? POSTS.indexOf(post) : -1
  const next = post ? POSTS[(index + 1) % POSTS.length] : null

  usePageTitle(post?.title ?? 'Not found', post?.excerpt, {
    image: post ? post.cover : undefined,
  })

  useJsonLd(
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: new Date(post.date).toISOString().slice(0, 10),
          author: { '@type': 'Organization', name: 'VIRALMEDIA' },
          publisher: { '@type': 'Organization', name: 'VIRALMEDIA' },
          image: `https://agency-ijaz15.vercel.app${post.cover}`,
        }
      : { '@context': 'https://schema.org', '@type': 'WebPage' },
  )

  useEffect(() => {
    if (post) recordRecent({ type: 'blog', slug: post.slug, title: post.title })
  }, [post])

  if (!post) return <Navigate to="/blog" replace />

  return (
    <>
      <section className="bg-background px-8 pb-24 pt-40">
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} /> Back to blog
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="liquid-glass rounded-full px-3 py-1 font-medium text-foreground">
                {post.tag}
              </span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-4 font-body text-4xl font-medium leading-tight tracking-[-1px] text-foreground md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="liquid-glass mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
              <img
                src={post.cover}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-10 space-y-6">
            {post.body.map((para, i) => (
              <Reveal key={i} delay={0.03 * i}>
                <p className="text-lg leading-relaxed text-foreground/90">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          {next && (
            <Reveal>
              <Link
                to={`/blog/${next.slug}`}
                className="group mt-16 flex items-center justify-between rounded-2xl border border-border p-6 transition-colors hover:bg-white/5"
              >
                <div>
                  <p className="text-sm text-muted-foreground">Next article</p>
                  <p className="mt-1 font-body text-xl font-medium text-foreground">
                    {next.title}
                  </p>
                </div>
                <ArrowRight
                  size={24}
                  className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          )}
        </article>
      </section>
      <CTA />
    </>
  )
}
