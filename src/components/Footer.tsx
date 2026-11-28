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

const linkClass =
  'text-sm text-muted-foreground transition-colors hover:text-foreground'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Link
              to="/"
              className="flex items-center gap-2.5 font-body text-xl font-semibold tracking-tight text-foreground"
            >
              <img src="/logo.svg" alt="" width={22} height={22} aria-hidden="true" />
              VIRALMEDIA
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              AI-powered web design agency crafting digital experiences that
              convert.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 font-body text-sm font-semibold text-foreground">
                {col.heading}
              </h4>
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

          <div>
            <h4 className="mb-4 font-body text-sm font-semibold text-foreground">
              Connect
            </h4>
            <ul className="space-y-3">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={linkClass}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 VIRALMEDIA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className={linkClass}>
              Privacy
            </Link>
            <Link to="/terms" className={linkClass}>
              Terms
            </Link>
          </div>
        </div>

        {/* Oversized wordmark, cropped flush at the footer edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 select-none overflow-hidden"
        >
          <p className="translate-y-[0.18em] whitespace-nowrap text-center font-body text-[21vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.05] lg:text-[17.5vw]">
            VIRALMEDIA
          </p>
        </div>
      </div>
    </footer>
  )
}
