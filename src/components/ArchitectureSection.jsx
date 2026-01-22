import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const architectureItems = [
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=70",
    title: "FACADE",
    subtitle: "Contemporary elegance meets timeless design",
    number: "01",
  },
  {
    type: "video",
    src: "https://theellinikonrivieratower.com/wp-content/uploads/2021/06/02_Residences_DBOX_MRT_Balcony-South.m4v",
    poster: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=60",
    title: "BALCONY",
    subtitle: "Where interior living flows seamlessly into the sky",
    number: "02",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=70",
    title: "INTERIOR",
    subtitle: "Curated spaces that inspire and comfort",
    number: "03",
  },
  {
    type: "video",
    src: "https://theellinikonrivieratower.com/wp-content/uploads/2021/06/02_Residences_DBOX_MRT_Bedroom-sequence.m4v",
    poster: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=60",
    title: "BEDROOM",
    subtitle: "A sanctuary of rest and rejuvenation",
    number: "04",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=70",
    title: "LIVING",
    subtitle: "Generous proportions, natural light",
    number: "05",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=70",
    title: "AMENITIES",
    subtitle: "Resort-inspired wellness and leisure",
    number: "06",
  },
];

// Lazy video component - only loads when in view
const LazyVideo = ({ src, poster, className }) => {
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={videoRef} className={className}>
      {isVisible ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover"
        />
      ) : (
        <img src={poster} alt="" className="w-full h-full object-cover" />
      )}
    </div>
  );
};

// Individual magazine spread component - simplified for performance
const MagazineSpread = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 will-change-transform">
        {item.type === "video" ? (
          <LazyVideo 
            src={item.src} 
            poster={item.poster}
            className="w-full h-full"
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}
        
        {/* Overlay */}
        <div className={`absolute inset-0 ${
          isEven 
            ? "bg-gradient-to-r from-black/70 via-black/30 to-transparent" 
            : "bg-gradient-to-l from-black/70 via-black/30 to-transparent"
        }`} />
      </div>

      {/* Content */}
      <div className={`relative z-10 h-full flex items-center ${
        isEven ? "justify-start" : "justify-end"
      }`}>
        <motion.div 
          className={`px-8 md:px-16 lg:px-24 max-w-2xl ${
            isEven ? "text-left" : "text-right"
          }`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Number */}
          <span
            className="font-['Playfair_Display'] text-[100px] md:text-[150px] font-extralight text-white/10 absolute -top-4 md:-top-8"
            style={{ [isEven ? 'left' : 'right']: '5%' }}
          >
            {item.number}
          </span>

          {/* Label */}
          <div className={`flex items-center gap-4 mb-4 ${!isEven && 'justify-end'}`}>
            {isEven && <div className="w-12 h-[1px] bg-[#c9a962]" />}
            <span className="font-['Inter'] text-[10px] tracking-[0.4em] text-[#c9a962] uppercase">
              Architecture
            </span>
            {!isEven && <div className="w-12 h-[1px] bg-[#c9a962]" />}
          </div>

          {/* Title */}
          <h3 className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl font-extralight text-white mb-4 tracking-wide">
            {item.title}
          </h3>

          {/* Divider */}
          <div
            className="h-[1px] bg-white/30 mb-6"
            style={{ width: '100px', marginLeft: isEven ? 0 : 'auto' }}
          />

          {/* Subtitle */}
          <p className="font-['Inter'] text-sm md:text-base text-white/70 font-light tracking-wide leading-relaxed">
            {item.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Side accent line */}
      <div
        className={`absolute top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent ${
          isEven ? 'right-8 md:right-16' : 'left-8 md:left-16'
        }`}
      />
    </div>
  );
};

export default function ArchitectureSection() {
  return (
    <section className="relative bg-black">
      {/* Section Intro */}
      <div className="h-screen flex flex-col items-center justify-center text-center px-8 relative">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="font-['Inter'] text-[10px] md:text-xs tracking-[0.5em] text-[#c9a962] uppercase mb-6"
        >
          Design Excellence
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-extralight text-white tracking-[0.1em] mb-8"
        >
          ARCHITECTURE
        </motion.h2>

        <div className="w-20 h-[1px] bg-white/30 mb-8" />

        <p className="font-['Inter'] text-sm text-white/40 tracking-widest max-w-md">
          A visual journey through spaces designed for modern living
        </p>

        {/* Scroll indicator */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="font-['Inter'] text-[9px] tracking-[0.3em] text-white/30 uppercase">
            Scroll
          </span>
          <motion.div
            className="w-[1px] h-10 bg-gradient-to-b from-white/30 to-transparent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Magazine Spreads */}
      {architectureItems.map((item, index) => (
        <MagazineSpread key={index} item={item} index={index} />
      ))}

      {/* Ending transition */}
      <div className="h-[30vh] bg-gradient-to-b from-black to-[#FAFAFA] dark:to-[#0a0a0a]" />
    </section>
  );
}
