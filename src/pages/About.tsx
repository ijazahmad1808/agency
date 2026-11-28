import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'

const STATS = [
  { value: '7,000+', label: 'Brands transformed' },
  { value: '200+', label: 'Sites launched' },
  { value: '98', label: 'Avg. Lighthouse score' },
  { value: '4.9/5', label: 'Client satisfaction' },
]

const VALUES = [
  {
    title: 'Speed is respect',
    description:
      'Every second of load time is a second of someone\'s life. We treat performance as a feature, not an afterthought.',
  },
  {
    title: 'AI proposes, humans decide',
    description:
      'Machines explore a hundred directions. Senior designers pick the one with a soul — and defend it with data.',
  },
  {
    title: 'Beauty that converts',
    description:
      'Pretty is not the goal. Pretty that sells is. Every pixel has to earn its place on the page.',
  },
]

export default function About() {
  usePageTitle('About', 'We blend artificial intelligence with human creativity to craft digital experiences that captivate, convert, and scale.')

  return (
    <>
      <section className="bg-background px-8 pb-24 pt-40">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="About"
            title="Humans + AI,"
            accent="one team"
            subtitle="We blend artificial intelligence with human creativity to craft digital experiences that captivate, convert, and scale."
          />

          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={0.08 * i}>
                <div className="liquid-glass rounded-2xl p-8 text-center">
                  <motion.p
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * i }}
                    className="font-body text-4xl font-medium text-foreground"
                  >
                    {stat.value}
                  </motion.p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-24">
            <SectionHeading
              eyebrow="Values"
              title="What we"
              accent="believe"
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {VALUES.map((value, i) => (
                <Reveal key={value.title} delay={0.08 * i}>
                  <div className="liquid-glass h-full rounded-2xl p-8">
                    <h3 className="font-accent text-2xl italic text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="liquid-glass mx-auto mt-24 max-w-3xl rounded-3xl p-10 text-center md:p-14">
              <p className="font-accent text-2xl italic leading-relaxed text-foreground md:text-3xl">
                "We don't just build websites. We build the first thing your
                customers will ever believe about your brand."
              </p>
              <p className="mt-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                The VIRALMEDIA Team
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
