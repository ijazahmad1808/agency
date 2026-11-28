const COLUMNS: { heading: string; links: string[] }[] = [
  {
    heading: 'Services',
    links: ['Brand Design', 'AI Web Design', 'AI Web Development', 'Optimization'],
  },
  {
    heading: 'Company',
    links: ['About', 'Work', 'Blog', 'Careers'],
  },
  {
    heading: 'Connect',
    links: ['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'],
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
            <p className="font-body text-xl font-semibold tracking-tight text-foreground">
              VIRALMEDIA
            </p>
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
                  <li key={link}>
                    <a href="#top" className={linkClass}>
                      {link}
                    </a>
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
            <a href="#top" className={linkClass}>
              Privacy
            </a>
            <a href="#top" className={linkClass}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
