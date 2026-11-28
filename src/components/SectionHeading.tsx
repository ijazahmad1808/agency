import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  accent?: string
  subtitle?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-16 text-center">
      <Reveal>
        <span className="liquid-glass inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-body text-4xl font-medium tracking-[-2px] text-foreground md:text-5xl">
          {title}{' '}
          {accent && <span className="font-accent font-normal italic">{accent}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
