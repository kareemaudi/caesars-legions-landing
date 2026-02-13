import { useEffect, useRef } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Hero } from '../components/landing/Hero'
import { ProductPreview } from '../components/landing/ProductPreview'
import { TrustBar } from '../components/landing/TrustBar'
import { OneOS } from '../components/landing/OneOS'
import { BuiltFor } from '../components/landing/BuiltFor'
import { FeatureSections } from '../components/landing/FeatureSections'
import { AgentGrid } from '../components/landing/AgentGrid'
import { Extensibility } from '../components/landing/Extensibility'
import { FAQ } from '../components/landing/FAQ'
import { CTASection } from '../components/landing/CTASection'
import { Footer } from '../components/landing/Footer'

export function Landing() {
  const sectionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const sections = sectionsRef.current?.querySelectorAll('.fade-in-section')
    sections?.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground" ref={sectionsRef}>
      <Navbar />
      
      {/* Hero - no fade, immediate */}
      <Hero />

      {/* Product Preview - Dashboard showcase */}
      <div className="fade-in-section">
        <ProductPreview />
      </div>

      {/* Trust Bar */}
      <div className="fade-in-section">
        <TrustBar />
      </div>

      {/* One OS Section */}
      <div className="fade-in-section">
        <OneOS />
      </div>

      {/* Built For Section */}
      <div className="fade-in-section">
        <BuiltFor />
      </div>

      {/* Feature Sections (Management, Marketing, Ops) */}
      <div className="fade-in-section">
        <FeatureSections />
      </div>

      {/* Agent Grid + Stats */}
      <div className="fade-in-section">
        <AgentGrid />
      </div>

      {/* Extensibility / Developer Section */}
      <div className="fade-in-section">
        <Extensibility />
      </div>

      {/* FAQ Section */}
      <div className="fade-in-section">
        <FAQ />
      </div>

      {/* CTA Section */}
      <div className="fade-in-section">
        <CTASection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
