import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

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
    </section>
  )
}
