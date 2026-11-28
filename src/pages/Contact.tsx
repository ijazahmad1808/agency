import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'

interface FormState {
  name: string
  email: string
  service: string
  budget: string
  message: string
}

const INITIAL: FormState = {
  name: '',
  email: '',
  service: 'AI Web Design',
  budget: '$5k – $10k',
  message: '',
}

const inputClass =
  'w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-white/40'

export default function Contact() {
  usePageTitle('Contact', 'Start a project with VIRALMEDIA — AI-powered web design agency.')
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [sent, setSent] = useState(false)

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: Partial<FormState> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email'
    if (form.message.trim().length < 10)
      next.message = 'Tell us a little more (10+ characters)'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section className="bg-background px-8 pb-24 pt-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          accent="extraordinary"
          subtitle="Tell us about your project — we reply within one business day."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <div className="liquid-glass rounded-2xl p-6">
                <Mail size={20} className="text-foreground" />
                <h3 className="mt-4 font-body text-lg font-medium text-foreground">
                  Email us
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  hello@viralmedia.agency
                </p>
              </div>
              <div className="liquid-glass rounded-2xl p-6">
                <MapPin size={20} className="text-foreground" />
                <h3 className="mt-4 font-body text-lg font-medium text-foreground">
                  Studio
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Remote-first, working worldwide
                </p>
              </div>
              <div className="liquid-glass rounded-2xl p-6">
                <h3 className="font-body text-lg font-medium text-foreground">
                  Response time
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Under 24 hours, Monday to Friday
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            {sent ? (
              <div className="liquid-glass flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl p-10 text-center">
                <CheckCircle2 size={48} className="text-foreground" />
                <h3 className="mt-6 font-body text-2xl font-medium text-foreground">
                  Message{' '}
                  <span className="font-accent italic">received</span>
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  Thanks, {form.name.split(' ')[0]}. We'll get back to{' '}
                  {form.email} within one business day.
                </p>
                <button
                  onClick={() => {
                    setForm(INITIAL)
                    setSent(false)
                  }}
                  className="mt-8 rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-background"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="liquid-glass space-y-5 rounded-2xl p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Jane Smith"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="jane@company.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-foreground">
                      Service
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className={inputClass}
                    >
                      <option className="bg-black">Brand Design</option>
                      <option className="bg-black">AI Web Design</option>
                      <option className="bg-black">AI Web Development</option>
                      <option className="bg-black">Optimization</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="mb-2 block text-sm font-medium text-foreground">
                      Budget
                    </label>
                    <select
                      id="budget"
                      value={form.budget}
                      onChange={(e) => update('budget', e.target.value)}
                      className={inputClass}
                    >
                      <option className="bg-black">Under $5k</option>
                      <option className="bg-black">$5k – $10k</option>
                      <option className="bg-black">$10k – $25k</option>
                      <option className="bg-black">$25k+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                    Project details
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your goals, timeline, and anything else that matters…"
                    className={inputClass}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold tracking-wide text-background"
                >
                  Send message <Send size={16} />
                </motion.button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
