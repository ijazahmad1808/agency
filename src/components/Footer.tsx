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
  {
    heading: 'Connect',
    links: [
      { label: 'Twitter', to: '/' },
      { label: 'LinkedIn', to: '/' },
      { label: 'Instagram', to: '/' },
      { label: 'Dribbble', to: '/' },
    ],
  },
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
              className="font-body text-xl font-semibold tracking-tight text-foreground"
            >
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
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 VIRALMEDIA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/" className={linkClass}>
              Privacy
            </Link>
            <Link to="/" className={linkClass}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
