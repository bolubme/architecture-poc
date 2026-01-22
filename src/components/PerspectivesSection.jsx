import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const perspectives = [
  {
    number: "01",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=70",
    title: "Your Home",
    description: "Dual aspect residences with unobstructed panoramic views of coast, sea, park, and mountains.",
  },
  {
    number: "02",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=70",
    title: "Design Excellence",
    description: "Modern finishes with generous balconies and verdant gardens merging seamlessly with interiors.",
  },
  {
    number: "03",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=70",
    title: "Your Oasis",
    description: "An exceptional lifestyle between city and sea with private pools and world-class amenities.",
  },
  {
    number: "04",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=70",
    title: "360° Views",
    description: "Views to the horizon, city skyline, marina, parks, and mountain ranges.",
  },
  {
    number: "05",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=70",
    title: "Urban Living",
    description: "Minutes from the city centre, ideally situated on the prestigious waterfront.",
  },
];

export default function PerspectivesSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0a]">
      {/* Header */}
      <div className="text-center mb-12 px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="font-['Inter'] text-xs tracking-[0.4em] text-[#c9a962] mb-4"
        >
          EXPLORE THE VIEWS
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-['Playfair_Display'] text-4xl md:text-6xl font-extralight text-white"
        >
          Perspectives
        </motion.h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-black/70 hover:border-white/40 transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-black/70 hover:border-white/40 transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-6 md:px-12 py-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {perspectives.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative flex-shrink-0 w-[350px] md:w-[450px] h-[500px] md:h-[600px] overflow-hidden rounded group"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Number */}
              <span className="absolute top-6 left-6 font-['Playfair_Display'] text-5xl md:text-6xl font-extralight text-[#c9a962] opacity-30">
                {item.number}
              </span>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-extralight text-white mb-2">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-sm text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
