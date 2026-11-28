import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import VideoShowcase from './components/VideoShowcase'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <VideoShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
