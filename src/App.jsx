import React, { useState, lazy, Suspense } from 'react'
import NavBar from './components/NavBar'
import VideoHero from './components/VideoHero'
import LoadingScreen from './components/LoadingScreen'
import Viewer360 from './components/Viewer360'
import { ScrollReveal } from './components/ScrollAnimations'

// Lazy load sections for better performance
const ArchitectureSection = lazy(() => import('./components/ArchitectureSection'))
const SpecificationsSection = lazy(() => import('./components/SpecificationsSection'))
const LifestyleSection = lazy(() => import('./components/LifestyleSection'))
const QuoteSection = lazy(() => import('./components/QuoteSection'))
const PerspectivesSection = lazy(() => import('./components/PerspectivesSection'))
const ImageGridSection = lazy(() => import('./components/ImageGridSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const Footer = lazy(() => import('./components/Footer'))
const LocationSection = lazy(() => import('./components/LocationSection'))
const FloorPlansSection = lazy(() => import('./components/FloorPlansSection'))

// Minimal fallback for lazy loaded components
const SectionFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-8 h-8 border border-[#c9a962]/30 border-t-[#c9a962] rounded-full animate-spin" />
  </div>
)

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [is360Open, setIs360Open] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Customize your navigation items here (these will scroll to sections)
  const navItems = [
    { name: "Vision", path: "#vision" },
    { name: "Residence & View", path: "#residence" },
    { name: "Architecture & Design", path: "#architecture" },
  ]

  return (
    <div className={isDark ? "dark" : ""}>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <div className={`min-h-screen transition-colors duration-600 ${isDark ? 'bg-black text-white' : 'bg-[#FAFAFA] text-[#1A1A1A]'}`}>
        
        {/* 360° Viewer Modal */}
        <Viewer360 isOpen={is360Open} onClose={() => setIs360Open(false)} />

        {/* NavBar Component */}
        <NavBar 
          isDark={isDark}
          setIsDark={setIsDark}
          logoText="Uxbridge"
          navItems={navItems}
          onOpen360={() => setIs360Open(true)}
        />

        {/* Vision Section - Video Hero */}
        <section id="vision">
          <VideoHero 
            title="UXBRIDGE"
            subtitle="WHERE VISION MEETS REALITY"
          />
        </section>

        {/* Residence & View Section */}
        <section id="residence" className="py-24 md:py-32 px-6 md:px-8 min-h-screen flex items-center">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text Content */}
              <ScrollReveal direction="left">
                <span className="font-['Inter'] text-[10px] md:text-xs tracking-[0.4em] text-[#c9a962] uppercase mb-4 block">
                  The Vision
                </span>
                <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-extralight mb-8 leading-tight">
                  Residence & View
                </h2>
                <div className="space-y-6">
                  <p className="font-['Inter'] text-base md:text-lg opacity-60 leading-relaxed">
                    Discover our stunning residences with breathtaking views. Each home is thoughtfully designed 
                    to maximize natural light and frame the city's most spectacular vistas.
                  </p>
                  <p className="font-['Inter'] text-base md:text-lg opacity-60 leading-relaxed">
                    Floor-to-ceiling windows create a seamless connection between interior living spaces 
                    and the panoramic cityscape beyond.
                  </p>
                  <p className="font-['Inter'] text-base md:text-lg opacity-60 leading-relaxed">
                    Experience urban living at its finest, where every detail has been carefully considered 
                    to create an atmosphere of refined elegance and comfort.
                  </p>
                </div>
              </ScrollReveal>

              {/* Image */}
              <ScrollReveal direction="right" delay={0.2}>
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=70"
                      alt="Luxury residence interior"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Decorative frame */}
                  <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#c9a962]/30 -z-10" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Architecture & Design Section */}
        <section id="architecture">
          <Suspense fallback={<SectionFallback />}>
            <ArchitectureSection />
          </Suspense>
        </section>

        {/* Floor Plans Section */}
        <section id="floorplans">
          <Suspense fallback={<SectionFallback />}>
            <FloorPlansSection />
          </Suspense>
        </section>

        {/* Specifications Section */}
        <section id="specifications">
          <Suspense fallback={<SectionFallback />}>
            <SpecificationsSection />
          </Suspense>
        </section>

        {/* Lifestyle & Amenities Section */}
        <section id="lifestyle">
          <Suspense fallback={<SectionFallback />}>
            <LifestyleSection />
          </Suspense>
        </section>

        {/* Location Section */}
        <section id="location">
          <Suspense fallback={<SectionFallback />}>
            <LocationSection />
          </Suspense>
        </section>

        {/* Quote Section */}
        <section id="quote">
          <Suspense fallback={<SectionFallback />}>
            <QuoteSection />
          </Suspense>
        </section>

        {/* Perspectives / Views Section */}
        <section id="perspectives">
          <Suspense fallback={<SectionFallback />}>
            <PerspectivesSection />
          </Suspense>
        </section>

        {/* Image Grid Section */}
        <section id="gallery">
          <Suspense fallback={<SectionFallback />}>
            <ImageGridSection />
          </Suspense>
        </section>

        {/* Contact / CTA Section */}
        <section id="contact">
          <Suspense fallback={<SectionFallback />}>
            <ContactSection />
          </Suspense>
        </section>

        {/* Footer */}
        <Suspense fallback={<SectionFallback />}>
          <Footer />
        </Suspense>

      </div>
    </div>
  )
}
