import SectionHeading from '../components/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: 'Acceptance of terms',
    body: [
      'By using this website or engaging VIRALMEDIA, you agree to these Terms of Service. If you do not agree, please do not use the site. This is a demonstration site; a production engagement is governed additionally by a written contract.',
    ],
  },
  {
    heading: 'Services',
    body: [
      'VIRALMEDIA provides brand design, web design, web development and optimization services. Specific deliverables, timelines and fees are defined in a written proposal or statement of work for each engagement.',
      'Content, pricing and timelines shown on this site are illustrative and may change without notice until a proposal is signed.',
    ],
  },
  {
    heading: 'Intellectual property',
    body: [
      'The VIRALMEDIA name, logo, site content and design system are our property. Upon full payment, clients own the final deliverables produced for them; we retain the right to display the work in our portfolio unless agreed otherwise in writing.',
    ],
  },
  {
    heading: 'Payment',
    body: [
      'Unless otherwise agreed, projects are billed 50% up front and 50% on delivery. Late payments may pause work. All fees exclude applicable taxes.',
    ],
  },
  {
    heading: 'Limitation of liability',
    body: [
      'The site and its contents are provided "as is" without warranties of any kind. VIRALMEDIA is not liable for indirect or consequential damages arising from use of this site or of delivered work, to the maximum extent permitted by law.',
    ],
  },
  {
    heading: 'Governing law',
    body: [
      'These terms are governed by the laws of the jurisdiction in which VIRALMEDIA is registered, without regard to conflict-of-law principles. Disputes will be resolved in the competent courts of that jurisdiction.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      'Questions about these terms: hello@viralmedia.agency.',
    ],
  },
]

export default function Terms() {
  usePageTitle('Terms of Service', 'The terms governing use of the VIRALMEDIA website and services.')

  return (
    <section className="bg-background px-8 pb-24 pt-40">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Legal"
          title="Terms of"
          accent="Service"
          subtitle="Last updated: November 2026"
        />
        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.heading}>
              <h2 className="font-body text-xl font-medium text-foreground">
                {section.heading}
              </h2>
              {section.body.map((para, i) => (
                <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
