import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, BedDouble, Bath, Square, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollAnimations";

const floorPlans = [
  {
    id: 1,
    name: "The Belvedere",
    type: "2 Bedroom",
    size: "1,450",
    bedrooms: 2,
    bathrooms: 2,
    price: "From $1.2M",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    floorPlan: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=1200&q=80",
    features: ["Open living concept", "Private balcony", "Walk-in closet", "En-suite master"]
  },
  {
    id: 2,
    name: "The Kensington",
    type: "3 Bedroom",
    size: "2,100",
    bedrooms: 3,
    bathrooms: 2.5,
    price: "From $1.8M",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    floorPlan: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=1200&q=80",
    features: ["Corner unit", "Dual exposure", "Family room", "Chef's kitchen"]
  },
  {
    id: 3,
    name: "The Mayfair",
    type: "4 Bedroom",
    size: "3,200",
    bedrooms: 4,
    bathrooms: 3.5,
    price: "From $2.5M",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    floorPlan: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=1200&q=80",
    features: ["Panoramic views", "Home office", "Wine cellar", "Private elevator"]
  },
  {
    id: 4,
    name: "The Penthouse",
    type: "5 Bedroom Duplex",
    size: "5,500",
    bedrooms: 5,
    bathrooms: 5.5,
    price: "From $6.5M",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    floorPlan: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=1200&q=80",
    features: ["Private rooftop", "360° views", "Pool terrace", "Smart home system"]
  }
];

export default function FloorPlansSection() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextPlan = () => {
    setActiveIndex((prev) => (prev + 1) % floorPlans.length);
  };

  const prevPlan = () => {
    setActiveIndex((prev) => (prev - 1 + floorPlans.length) % floorPlans.length);
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(201, 169, 98, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(201, 169, 98, 0.3) 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 md:mb-24">
          <span className="font-['Inter'] text-[10px] md:text-xs tracking-[0.4em] text-[#c9a962] uppercase mb-4 block">
            Residences
          </span>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl font-extralight text-white mb-6">
            Floor Plans
          </h2>
          <p className="font-['Inter'] text-sm md:text-base text-white/50 max-w-2xl mx-auto">
            Discover a collection of thoughtfully designed residences, each offering 
            a unique perspective on luxury urban living.
          </p>
        </ScrollReveal>

        {/* Floor Plan Cards - Desktop */}
        <div className="hidden lg:block">
          <StaggerContainer className="grid grid-cols-4 gap-6" staggerDelay={0.1}>
            {floorPlans.map((plan, index) => (
              <StaggerItem key={plan.id}>
                <motion.div
                  className={`group relative cursor-pointer rounded-sm overflow-hidden border transition-all duration-500 ${
                    index === activeIndex 
                      ? "border-[#c9a962]/50 shadow-2xl shadow-[#c9a962]/10" 
                      : "border-white/10 hover:border-white/20"
                  }`}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ y: -8 }}
                >
                  {/* Image */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={plan.image}
                      alt={plan.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    
                    {/* View Floor Plan Button */}
                    <motion.button
                      className="absolute top-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPlan(plan);
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Maximize2 className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>

                  {/* Info */}
                  <div className="p-4 bg-[#111]">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-['Playfair_Display'] text-lg text-white">
                        {plan.name}
                      </h3>
                      <span className="font-['Inter'] text-xs text-[#c9a962]">
                        {plan.price}
                      </span>
                    </div>
                    
                    <p className="font-['Inter'] text-xs text-white/40 mb-3">
                      {plan.type}
                    </p>
                    
                    <div className="flex items-center gap-4 text-white/50">
                      <div className="flex items-center gap-1">
                        <BedDouble className="w-3.5 h-3.5" />
                        <span className="font-['Inter'] text-xs">{plan.bedrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-3.5 h-3.5" />
                        <span className="font-['Inter'] text-xs">{plan.bathrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="w-3.5 h-3.5" />
                        <span className="font-['Inter'] text-xs">{plan.size} sqft</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Indicator */}
                  {index === activeIndex && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-[#c9a962]"
                      layoutId="activeIndicator"
                    />
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Floor Plan Carousel - Mobile */}
        <div className="lg:hidden">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-sm overflow-hidden border border-white/10"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative">
                  <img
                    src={floorPlans[activeIndex].image}
                    alt={floorPlans[activeIndex].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  {/* View Button */}
                  <button
                    className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center"
                    onClick={() => setSelectedPlan(floorPlans[activeIndex])}
                  >
                    <Maximize2 className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Info */}
                <div className="p-6 bg-[#111]">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-['Playfair_Display'] text-2xl text-white">
                      {floorPlans[activeIndex].name}
                    </h3>
                    <span className="font-['Inter'] text-sm text-[#c9a962]">
                      {floorPlans[activeIndex].price}
                    </span>
                  </div>
                  
                  <p className="font-['Inter'] text-sm text-white/40 mb-4">
                    {floorPlans[activeIndex].type}
                  </p>
                  
                  <div className="flex items-center gap-6 text-white/50 mb-4">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4" />
                      <span className="font-['Inter'] text-sm">{floorPlans[activeIndex].bedrooms} Bed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-4 h-4" />
                      <span className="font-['Inter'] text-sm">{floorPlans[activeIndex].bathrooms} Bath</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="w-4 h-4" />
                      <span className="font-['Inter'] text-sm">{floorPlans[activeIndex].size} sqft</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {floorPlans[activeIndex].features.map((feature, i) => (
                      <span 
                        key={i}
                        className="font-['Inter'] text-xs px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/60"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prevPlan}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {floorPlans.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? "bg-[#c9a962] w-6" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextPlan}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Selected Plan Details - Desktop */}
        <ScrollReveal delay={0.3} className="hidden lg:block mt-12">
          <motion.div 
            className="grid grid-cols-2 gap-8 p-8 bg-[#111] border border-white/10 rounded-sm"
            layout
          >
            <div>
              <span className="font-['Inter'] text-[10px] tracking-[0.3em] text-[#c9a962] uppercase">
                Selected Residence
              </span>
              <h3 className="font-['Playfair_Display'] text-3xl text-white mt-2 mb-4">
                {floorPlans[activeIndex].name}
              </h3>
              <p className="font-['Inter'] text-sm text-white/50 mb-6">
                Experience refined living in this {floorPlans[activeIndex].type.toLowerCase()} residence, 
                featuring {floorPlans[activeIndex].size} square feet of thoughtfully designed space.
              </p>
              
              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-3">
                {floorPlans[activeIndex].features.map((feature, i) => (
                  <div 
                    key={i}
                    className="flex items-center gap-2 text-white/60"
                  >
                    <div className="w-1.5 h-1.5 bg-[#c9a962] rounded-full" />
                    <span className="font-['Inter'] text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => setSelectedPlan(floorPlans[activeIndex])}
                className="mt-8 px-8 py-3 bg-[#c9a962] text-black font-['Inter'] text-sm tracking-wider uppercase hover:bg-[#d4b872] transition-colors duration-300"
              >
                View Floor Plan
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <p className="font-['Playfair_Display'] text-5xl font-light text-white">
                    {floorPlans[activeIndex].bedrooms}
                  </p>
                  <p className="font-['Inter'] text-xs tracking-wider text-white/40 uppercase mt-2">
                    Bedrooms
                  </p>
                </div>
                <div>
                  <p className="font-['Playfair_Display'] text-5xl font-light text-white">
                    {floorPlans[activeIndex].bathrooms}
                  </p>
                  <p className="font-['Inter'] text-xs tracking-wider text-white/40 uppercase mt-2">
                    Bathrooms
                  </p>
                </div>
                <div>
                  <p className="font-['Playfair_Display'] text-5xl font-light text-[#c9a962]">
                    {floorPlans[activeIndex].size}
                  </p>
                  <p className="font-['Inter'] text-xs tracking-wider text-white/40 uppercase mt-2">
                    Sq. Feet
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>

      {/* Floor Plan Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedPlan(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPlan(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title */}
              <div className="text-center mb-6">
                <h3 className="font-['Playfair_Display'] text-3xl text-white">
                  {selectedPlan.name}
                </h3>
                <p className="font-['Inter'] text-sm text-white/50 mt-1">
                  {selectedPlan.type} • {selectedPlan.size} sqft
                </p>
              </div>

              {/* Floor Plan Image */}
              <div className="aspect-[16/10] bg-white rounded-sm overflow-hidden">
                <img
                  src={selectedPlan.floorPlan}
                  alt={`${selectedPlan.name} Floor Plan`}
                  className="w-full h-full object-contain p-8"
                  style={{ filter: "invert(1) contrast(0.8)" }}
                />
              </div>

              {/* Info Bar */}
              <div className="flex items-center justify-between mt-6 p-4 bg-white/5 border border-white/10 rounded-sm">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-white/60">
                    <BedDouble className="w-4 h-4" />
                    <span className="font-['Inter'] text-sm">{selectedPlan.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Bath className="w-4 h-4" />
                    <span className="font-['Inter'] text-sm">{selectedPlan.bathrooms} Bathrooms</span>
                  </div>
                </div>
                <span className="font-['Inter'] text-lg text-[#c9a962]">
                  {selectedPlan.price}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
