import { Link } from 'react-router-dom'

const COLUMNS: { heading: string; links: { label: string; to: string }[] }[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Brand Design', to: '/services' },
      { label: 'AI Web Design', to: '/services' },
      { label: 'AI Web Development', to: '/services' },
      { label: 'Optimization', to: '/services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Work', to: '/work' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

const SOCIALS: { label: string; href: string }[] = [
  { label: 'Twitter / X', href: 'https://x.com/viralmedia' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/viralmedia' },
  { label: 'Instagram', href: 'https://www.instagram.com/viralmedia' },
  { label: 'Dribbble', href: 'https://dribbble.com/viralmedia' },
]

const headingClass =
  'mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-muted-foreground'
const linkClass =
  'text-sm text-foreground/75 transition-colors duration-200 hover:text-foreground'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[radial-gradient(ellipse_at_bottom_center,rgba(255,255,255,0.045),transparent_65%)]">
      <div className="mx-auto max-w-6xl px-8 pb-10 pt-16 md:pt-20">
        {/* Top: brand + link columns */}
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 font-body text-lg font-semibold tracking-tight text-foreground"
            >
              <img src="/logo.svg" alt="" width={20} height={20} aria-hidden="true" />
              VIRALMEDIA
            </Link>
            <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-muted-foreground">
              AI-powered websites crafted for beauty, speed, and conversion.
            </p>
            <a
              href="mailto:hello@viralmedia.agency"
              className="mt-5 inline-block border-b border-white/15 pb-0.5 text-sm text-foreground transition-colors hover:border-foreground"
            >
              hello@viralmedia.agency
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading} className="md:col-span-2">
              <h4 className={headingClass}>{col.heading}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-4">
            <h4 className={headingClass}>Elsewhere</h4>
            <ul className="space-y-3">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`${linkClass} inline-flex items-baseline gap-1.5`}
                  >
                    {social.label}
                    <span aria-hidden="true" className="text-xs text-muted-foreground">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-7 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2026 VIRALMEDIA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Terms
            </Link>
            <a
              href="mailto:hello@viralmedia.agency"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              hello@viralmedia.agency
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
