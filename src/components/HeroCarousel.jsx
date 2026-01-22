import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80",
    alt: "Building 1"
  },
  {
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1920&q=80",
    alt: "Building 2"
  },
  {
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80",
    alt: "Building 3"
  }
];

export default function HeroCarousel({ 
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
    }, 5000);
    return () => clearInterval(interval);
  }, [activeSlides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="hero relative h-screen w-full overflow-hidden">
      {/* Carousel Slides */}
      <div 
        className="hero-carousel absolute w-full h-full flex transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {activeSlides.map((slide, index) => (
          <div key={index} className="hero-slide min-w-full h-full relative">
            <img 
              src={slide.image} 
              alt={slide.alt}
              className="w-full h-full object-cover brightness-50 animate-kenburns"
            />
            <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-transparent to-black/70" />
          </div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="hero-content relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-8">
        <motion.h1 
          className="text-6xl md:text-8xl font-thin tracking-[20px] mb-8 uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ 
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            animation: "glitchText 5s infinite"
          }}
        >
          {title}
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl tracking-[5px] text-white/80 font-extralight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {subtitle}
        </motion.p>
      </div>

      {/* Carousel Dots */}
      <div className="carousel-dots absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {activeSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`dot w-2.5 h-2.5 rounded-full border border-white cursor-pointer transition-all duration-300 ${
              index === currentIndex 
                ? "bg-white scale-125" 
                : "bg-transparent hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        
        .animate-kenburns {
          animation: kenburns 15s ease infinite alternate;
        }
        
        @keyframes glitchText {
          0%, 90%, 100% { transform: translateX(0); }
          92% { transform: translateX(-2px); }
          94% { transform: translateX(2px); }
          96% { transform: translateX(-1px); }
        }
      `}</style>
    </section>
  );
}
