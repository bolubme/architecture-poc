import React from "react";
import { motion } from "framer-motion";

const specs = [
  { number: "52", label: "FLOORS" },
  { number: "240", label: "RESIDENCES" },
  { number: "680K", label: "SQ FT" },
  { number: "2026", label: "COMPLETION" },
];

export default function SpecificationsSection() {
  return (
    <section className="py-32 px-4 md:px-8 bg-[#0a0a0a]">
      {/* Section Header */}
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.2em] text-white"
        >
          SPECIFICATIONS
        </motion.h2>
      </div>

      {/* Specs Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {specs.map((spec, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center py-16 md:py-20 px-8 border border-white/10 hover:border-white/25 transition-all duration-500"
          >
            <div className="font-['Playfair_Display'] text-6xl md:text-7xl lg:text-8xl font-extralight tracking-wide mb-4 text-white/90">
              {spec.number}
            </div>
            <div className="font-['Inter'] text-xs tracking-[0.4em] text-white/50">
              {spec.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
