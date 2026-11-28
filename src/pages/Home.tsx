import Hero from '../components/Hero'
import About from '../components/About'
import Work from '../components/Work'
import LogoMarquee from '../components/LogoMarquee'
import Testimonials from '../components/Testimonials'
import VideoShowcase from '../components/VideoShowcase'
import CTA from '../components/CTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle(
    '',
    'AI-powered websites crafted for beauty, speed, and lasting performance.',
  )

  return (
    <>
      <Hero />
      <About />
      <LogoMarquee />
      <Work />
      <VideoShowcase />
      <Testimonials />
      <CTA />
    </>
  )
}
