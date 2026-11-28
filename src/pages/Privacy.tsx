import SectionHeading from '../components/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: 'Overview',
    body: [
      'VIRALMEDIA ("VIRALMEDIA", "we", "us") respects your privacy. This page explains what information this website collects, how it is used, and the choices you have. This is a demonstration site; the practices below describe how the production version handles data.',
    ],
  },
  {
    heading: 'Information we collect',
    body: [
      'Contact form: when you submit a project enquiry, we receive the name, email address and message you provide, solely to respond to your enquiry.',
      'Newsletter: if you subscribe, we store your email address to send the content you asked for. You can unsubscribe at any time.',
      'Usage data: we may collect anonymous, aggregate analytics (pages visited, approximate region, device type) to understand what resonates. We do not build advertising profiles.',
    ],
  },
  {
    heading: 'How we use information',
    body: [
      'To reply to project enquiries and deliver contracted work.',
      'To send newsletters you explicitly requested, with an unsubscribe link in every email.',
      'To improve site performance, content and design decisions.',
      'We do not sell, rent, or trade your personal information to anyone.',
    ],
  },
  {
    heading: 'Cookies',
    body: [
      'We do not use advertising or cross-site tracking cookies. Any cookies we set are strictly necessary for the site to function (for example, locale or consent preferences).',
    ],
  },
  {
    heading: 'Hosting & third parties',
    body: [
      'The site is hosted on Vercel, which processes requests and may log standard server diagnostics (IP address, user agent) under its own privacy policy. We self-host fonts, media and all static assets — no third-party trackers are embedded.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'You may request access to, correction of, or deletion of your personal data at any time by emailing hello@viralmedia.agency. We respond within 30 days.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'If we change this policy, the date at the bottom of this page will be updated. Material changes will be announced on the site.',
    ],
  },
]

export default function Privacy() {
  usePageTitle('Privacy Policy', 'How VIRALMEDIA collects, uses and protects your information.')

  return (
    <section className="bg-background px-8 pb-24 pt-40">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Legal"
          title="Privacy"
          accent="Policy"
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
