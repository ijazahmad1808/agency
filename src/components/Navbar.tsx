import { motion } from 'framer-motion'

const LINKS = ['Work', 'Services', 'About', 'Blog', 'Contact']

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
    >
      <a
        href="#top"
        className="font-body text-xl font-semibold tracking-tight text-foreground"
      >
        VIRALMEDIA
      </a>

      <nav className="hidden items-center md:flex">
        {LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="rounded-sm px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
          >
            {link}
          </a>
        ))}
      </nav>

      <motion.a
        href="#contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="liquid-glass-strong rounded-full px-6 py-2.5 text-sm font-medium text-foreground"
      >
        Get Started
      </motion.a>
    </motion.header>
  )
}
