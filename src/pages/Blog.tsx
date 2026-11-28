import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { POSTS, POST_TAGS } from '../data/posts'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Blog() {
  usePageTitle('Blog', 'Notes on AI web design, performance, and building sites that convert.')
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? POSTS : POSTS.filter((p) => p.tag === active)),
    [active],
  )

  return (
    <>
      <section className="bg-background px-8 pb-24 pt-40">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Blog"
            title="Notes from the"
            accent="studio"
            subtitle="What we're learning about AI design, performance, and conversion — shared openly."
          />

          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {POST_TAGS.map((tag) => (
              <motion.button
                key={tag}
                onClick={() => setActive(tag)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={
                  active === tag
                    ? 'rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background'
                    : 'liquid-glass rounded-full px-5 py-2 text-sm font-medium text-foreground'
                }
              >
                {tag}
              </motion.button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {filtered.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="liquid-glass aspect-[16/10] overflow-hidden rounded-2xl">
                    <img
                      src={post.cover}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="liquid-glass rounded-full px-3 py-1 font-medium text-foreground">
                      {post.tag}
                    </span>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-body text-xl font-medium leading-snug text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    Read article
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
      <CTA />
    </>
  )
}
