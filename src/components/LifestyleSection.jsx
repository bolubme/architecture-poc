import React from "react";
import { motion } from "framer-motion";
import { Waves, TreePine, Star, ArrowRight } from "lucide-react";

const amenityIcons = [
  { icon: Waves, label: "Infinity Pools" },
  { icon: TreePine, label: "Private Gardens" },
  { icon: Star, label: "Concierge" },
];

export default function LifestyleSection() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left Side - Video */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative h-[50vh] lg:h-auto"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://theellinikonrivieratower.com/wp-content/uploads/2021/06/02_Residences_DBOX_MRT_Bedroom-sequence.m4v" type="video/mp4" />
        </video>
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
      </motion.div>

      {/* Right Side - Content */}
      <div className="bg-[#1a1a1a] text-white p-8 md:p-16 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Label */}
          <p className="font-['Inter'] text-xs tracking-[0.3em] text-[#c9a962] mb-6">
            LIFESTYLE & AMENITIES
          </p>

          {/* Heading */}
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-extralight leading-tight mb-8">
            An exceptional lifestyle,<br />
            between the city and the sea
          </h2>

          {/* Description */}
          <p className="font-['Inter'] text-base text-white/70 leading-relaxed mb-6 max-w-xl">
            Aegean light and fresh sea air drawn inside to private infinity pools and ample indoor and outdoor areas, including a lounge, library, fitness centre, business centre and more — for pleasure, community and wellbeing.
          </p>

          <p className="font-['Inter'] text-base text-white/70 leading-relaxed mb-10 max-w-xl">
            The UXBRIDGE grounds include lush landscaped gardens, swimming pools and sports facilities. Adjacent amenities feature beaches, luxury retail and exclusive marina access.
          </p>

          {/* Amenity Icons */}
          <div className="flex flex-wrap gap-6 mb-10">
            {amenityIcons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full border border-[#c9a962] flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-[#c9a962]" />
                </div>
                <span className="font-['Inter'] text-sm text-white/90">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="group flex items-center gap-3 bg-[#c9a962] text-black px-8 py-4 font-['Inter'] text-xs tracking-[0.2em] hover:bg-[#d4b872] transition-all duration-300"
          >
            DISCOVER MORE
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
