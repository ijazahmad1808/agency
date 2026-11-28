import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { getRecent, recentHref, type RecentItem } from '../lib/recent'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  const [recent, setRecent] = useState<RecentItem[]>([])

  useEffect(() => {
    setRecent(getRecent().slice(0, 3))
  }, [])

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center">
      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="font-accent text-8xl italic text-foreground md:text-9xl"
      >
        404
      </motion.p>
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 font-body text-3xl font-medium text-foreground"
      >
        This page drifted <span className="font-accent italic">off orbit</span>
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-3 text-muted-foreground"
      >
        The page you're looking for doesn't exist or has moved.
      </motion.p>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-8"
      >
        <Link
          to="/"
          className="rounded-full bg-foreground px-8 py-3.5 text-sm font-semibold text-background"
        >
          Back to home
        </Link>
      </motion.div>

      {recent.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 w-full max-w-md"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Maybe you were looking for
          </p>
          <ul className="mt-4 space-y-2">
            {recent.map((item) => (
              <li key={`${item.type}-${item.slug}`}>
                <Link
                  to={recentHref(item)}
                  className="group liquid-glass flex items-center justify-between rounded-xl px-5 py-3 text-left text-sm text-foreground transition-colors hover:bg-white/5"
                >
                  <span>
                    <span className="mr-2 text-xs uppercase text-muted-foreground">
                      {item.type === 'work' ? 'Work' : 'Blog'}
                    </span>
                    {item.title}
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </section>
  )
}
