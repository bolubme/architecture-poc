import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Car, Plane, Train, ShoppingBag, GraduationCap, Utensils } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollAnimations";

const nearbyPlaces = [
  {
    icon: ShoppingBag,
    name: "Premium Shopping District",
    distance: "5 min walk",
    description: "Designer boutiques & luxury retail"
  },
  {
    icon: Utensils,
    name: "Fine Dining Quarter",
    distance: "8 min walk",
    description: "Michelin-starred restaurants"
  },
  {
    icon: GraduationCap,
    name: "International Schools",
    distance: "10 min drive",
    description: "World-class education"
  },
  {
    icon: Train,
    name: "Central Station",
    distance: "15 min drive",
    description: "High-speed rail connections"
  },
  {
    icon: Plane,
    name: "International Airport",
    distance: "25 min drive",
    description: "Global connectivity"
  },
  {
    icon: Car,
    name: "Financial District",
    distance: "12 min drive",
    description: "Business hub access"
  }
];

const highlights = [
  { label: "Walk Score", value: "98", suffix: "/100" },
  { label: "Transit Score", value: "95", suffix: "/100" },
  { label: "Bike Score", value: "92", suffix: "/100" }
];

export default function LocationSection() {
  return (
    <section className="relative py-24 md:py-32 bg-[#FAFAFA] dark:bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 md:mb-24">
          <span className="font-['Inter'] text-[10px] md:text-xs tracking-[0.4em] text-[#c9a962] uppercase mb-4 block">
            Prime Location
          </span>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl font-extralight mb-6">
            In the Heart of the City
          </h2>
          <p className="font-['Inter'] text-sm md:text-base text-black/50 dark:text-white/50 max-w-2xl mx-auto">
            Perfectly positioned at the intersection of culture, commerce, and convenience. 
            Every essential destination is within effortless reach.
          </p>
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Map / Visual Side */}
          <ScrollReveal direction="left" className="relative">
            <div className="relative aspect-square lg:aspect-[4/5] rounded-sm overflow-hidden">
              {/* Map Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80')",
                  filter: "grayscale(100%) contrast(1.1)"
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              
              {/* Location Pin */}
              <motion.div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                {/* Pulse rings */}
                <motion.div
                  className="absolute inset-0 -m-8 border-2 border-[#c9a962]/30 rounded-full"
                  animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 -m-4 border border-[#c9a962]/50 rounded-full"
                  animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                />
                
                {/* Pin */}
                <div className="relative w-12 h-12 bg-[#c9a962] rounded-full flex items-center justify-center shadow-2xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </motion.div>

              {/* Location Label */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-sm p-4">
                  <p className="font-['Inter'] text-[10px] tracking-[0.2em] text-[#c9a962] uppercase mb-1">
                    Address
                  </p>
                  <p className="font-['Playfair_Display'] text-xl text-white">
                    123 Uxbridge Avenue
                  </p>
                  <p className="font-['Inter'] text-sm text-white/60">
                    Metropolitan District, City Center
                  </p>
                </div>
              </div>
            </div>

            {/* Score Cards */}
            <div className="absolute -bottom-6 -right-6 hidden lg:block">
              <motion.div 
                className="bg-white dark:bg-[#111] shadow-2xl rounded-sm p-6 border border-black/5 dark:border-white/10"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex gap-6">
                  {highlights.map((item, index) => (
                    <div key={index} className="text-center">
                      <p className="font-['Playfair_Display'] text-3xl font-light text-[#c9a962]">
                        {item.value}<span className="text-lg">{item.suffix}</span>
                      </p>
                      <p className="font-['Inter'] text-[10px] tracking-wider text-black/40 dark:text-white/40 uppercase mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Nearby Places */}
          <div className="lg:pl-8">
            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-3 mb-8">
                <Clock className="w-4 h-4 text-[#c9a962]" />
                <span className="font-['Inter'] text-xs tracking-[0.2em] text-black/40 dark:text-white/40 uppercase">
                  Minutes Away
                </span>
              </div>
            </ScrollReveal>

            <StaggerContainer className="space-y-4" staggerDelay={0.1}>
              {nearbyPlaces.map((place, index) => (
                <StaggerItem key={index} direction="right">
                  <motion.div 
                    className="group flex items-center gap-4 p-4 rounded-sm bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 hover:border-[#c9a962]/30 transition-all duration-500 cursor-pointer"
                    whileHover={{ x: 8 }}
                  >
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-full bg-[#c9a962]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a962]/20 transition-colors duration-300">
                      <place.icon className="w-5 h-5 text-[#c9a962]" />
                    </div>
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="font-['Inter'] text-sm font-medium text-black dark:text-white truncate">
                          {place.name}
                        </h4>
                        <span className="font-['Inter'] text-xs text-[#c9a962] whitespace-nowrap">
                          {place.distance}
                        </span>
                      </div>
                      <p className="font-['Inter'] text-xs text-black/40 dark:text-white/40 mt-0.5">
                        {place.description}
                      </p>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Mobile Scores */}
            <ScrollReveal delay={0.6} className="mt-8 lg:hidden">
              <div className="flex justify-around p-6 bg-white dark:bg-white/5 rounded-sm border border-black/5 dark:border-white/10">
                {highlights.map((item, index) => (
                  <div key={index} className="text-center">
                    <p className="font-['Playfair_Display'] text-2xl font-light text-[#c9a962]">
                      {item.value}<span className="text-sm">{item.suffix}</span>
                    </p>
                    <p className="font-['Inter'] text-[9px] tracking-wider text-black/40 dark:text-white/40 uppercase mt-1">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
