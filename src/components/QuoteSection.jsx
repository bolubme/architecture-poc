import React from "react";
import { motion } from "framer-motion";

export default function QuoteSection() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=2000&q=90"
          alt="Architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl"
        >
          <p className="font-['Playfair_Display'] text-2xl md:text-4xl lg:text-5xl font-extralight italic text-white leading-relaxed mb-8">
            "Where the Aegean meets architectural poetry — a home that transcends the ordinary."
          </p>
          <p className="font-['Inter'] text-xs tracking-[0.4em] text-[#c9a962] uppercase">
            — Foster + Partners
          </p>
        </motion.div>
      </div>
    </section>
  );
}
