import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=2000&q=90"
          alt="Cityscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="font-['Inter'] text-xs tracking-[0.4em] text-[#c9a962] mb-6">
            EXPERIENCE UXBRIDGE
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-extralight text-white mb-8">
            Begin Your Journey
          </h2>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="px-10 py-4 border border-[#c9a962] text-[#c9a962] font-['Inter'] text-xs tracking-[0.2em] uppercase hover:bg-[#c9a962] hover:text-black transition-all duration-500"
          >
            Schedule a Private Viewing
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
