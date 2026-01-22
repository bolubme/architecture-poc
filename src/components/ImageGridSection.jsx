import React from "react";
import { motion } from "framer-motion";

const gridItems = [
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=90",
    title: "Refined Interiors",
    subtitle: "Open-plan living",
  },
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=90",
    title: "Pool Paradise",
    subtitle: "Tropical retreat",
  },
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=90",
    title: "Golden Hour",
    subtitle: "Natural light",
  },
  {
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=90",
    title: "Oceanfront",
    subtitle: "Coastal living",
  },
  {
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=90",
    title: "Master Suites",
    subtitle: "Ultimate comfort",
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=90",
    title: "Private Gardens",
    subtitle: "Verdant retreats",
  },
];

export default function ImageGridSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {gridItems.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative h-[40vh] md:h-[50vh] overflow-hidden group cursor-pointer"
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500 flex items-center justify-center">
            <div className="text-center transform group-hover:scale-105 transition-transform duration-500">
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-extralight text-white mb-1">
                {item.title}
              </h3>
              <p className="font-['Inter'] text-xs tracking-[0.2em] text-[#c9a962] uppercase">
                {item.subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
