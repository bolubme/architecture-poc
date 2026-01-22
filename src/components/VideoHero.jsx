import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=70",
    alt: "Luxury Building Exterior"
  },
  {
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&q=70",
    alt: "Modern Architecture"
  },
  {
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=70",
    alt: "City Skyline View"
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=70",
    alt: "Luxury Interior"
  }
];

export default function VideoHero({ 
  title = "UXBRIDGE", 
  subtitle = "WHERE VISION MEETS REALITY",
  customSlides = null
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeSlides = customSlides || slides;

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [activeSlides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="hero relative h-screen w-full overflow-hidden bg-black">
      {/* Carousel Slides - Sliding transition */}
      <div 
        className="absolute w-full h-full flex transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {activeSlides.map((slide, index) => (
          <div key={index} className="min-w-full h-full relative flex-shrink-0">
            <div 
              className="absolute inset-0 bg-cover bg-center animate-kenburns"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />
            {/* Per-slide overlay */}
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      
      {/* Animated grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Corner Accents */}
        <motion.div 
          className="absolute top-8 left-8 w-16 md:w-24 h-16 md:h-24 border-l border-t border-white/20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        <motion.div 
          className="absolute top-8 right-8 w-16 md:w-24 h-16 md:h-24 border-r border-t border-white/20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.div 
          className="absolute bottom-8 left-8 w-16 md:w-24 h-16 md:h-24 border-l border-b border-white/20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
        <motion.div 
          className="absolute bottom-8 right-8 w-16 md:w-24 h-16 md:h-24 border-r border-b border-white/20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />
        
        {/* Side Lines */}
        <motion.div 
          className="absolute left-8 md:left-12 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#c9a962]/40 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
        <motion.div 
          className="absolute right-8 md:right-12 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#c9a962]/40 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </div>

      {/* Hero Content */}
      <div className="hero-content relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-8">
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-4 mb-6 md:mb-8"
        >
          <motion.div 
            className="w-8 md:w-12 h-[1px] bg-[#c9a962]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <span className="font-['Inter'] text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.4em] text-[#c9a962] uppercase">
            Exclusive Residences
          </span>
          <motion.div 
            className="w-8 md:w-12 h-[1px] bg-[#c9a962]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Main Title */}
        <motion.h1 
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-thin tracking-[0.15em] md:tracking-[0.2em] mb-4 md:mb-6 uppercase"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ 
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            textShadow: "0 0 60px rgba(0,0,0,0.4)"
          }}
        >
          {title}
        </motion.h1>

        {/* Decorative Line */}
        <motion.div
          className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent mb-4 md:mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        {/* Subtitle */}
        <motion.p 
          className="text-xs sm:text-sm md:text-lg tracking-[0.2em] md:tracking-[0.3em] text-white/70 font-extralight uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {subtitle}
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="font-['Inter'] text-[8px] md:text-[9px] tracking-[0.3em] text-white/40 uppercase">
            Scroll to Explore
          </span>
          <motion.div
            className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-white/40 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* Carousel Dots */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-3 md:gap-4 z-20">
        {activeSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative w-2 h-2 md:w-2.5 md:h-2.5 rounded-full border transition-all duration-500 ${
              index === currentIndex 
                ? "border-[#c9a962] bg-[#c9a962] scale-125" 
                : "border-white/40 bg-transparent hover:border-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index === currentIndex && (
              <motion.div
                className="absolute inset-0 rounded-full border border-[#c9a962]"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Slide Counter */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-12 z-20 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="font-['Inter'] text-xs tracking-wider text-white/40">
          {String(currentIndex + 1).padStart(2, '0')} / {String(activeSlides.length).padStart(2, '0')}
        </span>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-[#FAFAFA] dark:from-black to-transparent pointer-events-none" />

      {/* CSS Animations */}
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        
        .animate-kenburns {
          animation: kenburns 15s ease infinite alternate;
        }
        
        /* Text vibration/glitch effect */
        @keyframes glitchText {
          0%, 90%, 100% { transform: translateX(0); }
          92% { transform: translateX(-2px); }
          94% { transform: translateX(2px); }
          96% { transform: translateX(-1px); }
          98% { transform: translateX(1px); }
        }
        
        .glitch-text {
          animation: glitchText 5s infinite;
        }
        
        /* Glitch color layers */
        @keyframes glitchLayer1 {
          0%, 90%, 100% { 
            transform: translate(0);
            clip-path: inset(0 0 85% 0);
          }
          92% { 
            transform: translate(-3px, 1px);
            clip-path: inset(10% 0 75% 0);
          }
          94% { 
            transform: translate(2px, -1px);
            clip-path: inset(30% 0 55% 0);
          }
          96% { 
            transform: translate(-1px, 2px);
            clip-path: inset(50% 0 35% 0);
          }
        }
        
        @keyframes glitchLayer2 {
          0%, 90%, 100% { 
            transform: translate(0);
            clip-path: inset(85% 0 0 0);
          }
          91% { 
            transform: translate(2px, -1px);
            clip-path: inset(65% 0 20% 0);
          }
          93% { 
            transform: translate(-2px, 1px);
            clip-path: inset(40% 0 45% 0);
          }
          95% { 
            transform: translate(1px, -2px);
            clip-path: inset(20% 0 65% 0);
          }
        }
        
        .glitch-layer-1 {
          animation: glitchLayer1 5s infinite;
        }
        
        .glitch-layer-2 {
          animation: glitchLayer2 5s infinite;
        }
      `}</style>
    </section>
  );
}
