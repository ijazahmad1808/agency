import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
    >
      <Link
        to="/"
        className="font-body text-xl font-semibold tracking-tight text-foreground"
        onClick={() => setOpen(false)}
      >
        VIRALMEDIA
      </Link>

      <nav className="hidden items-center md:flex">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white/10 text-foreground'
                  : 'text-foreground hover:bg-white/10'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="hidden md:block"
        >
          <Link
            to="/contact"
            className="liquid-glass-strong inline-block rounded-full px-6 py-2.5 text-sm font-medium text-foreground"
          >
            Get Started
          </Link>
        </motion.div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="liquid-glass-strong rounded-full p-2.5 text-foreground md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="liquid-glass-strong absolute left-4 right-4 top-full flex flex-col rounded-2xl p-4 md:hidden"
          >
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive ? 'bg-white/10 text-foreground' : 'text-foreground'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-foreground px-6 py-3 text-center text-sm font-semibold text-background"
            >
              Get Started
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
