import React from "react";

export default function Footer() {
  return (
    <footer className="py-20 px-6 bg-[#1a1a1a] text-center">
      {/* Brand */}
      <h2 className="font-['Playfair_Display'] text-4xl font-extralight text-[#c9a962] tracking-wider mb-3">
        UXBRIDGE
      </h2>
      <p className="font-['Inter'] text-xs tracking-[0.3em] text-white/40 uppercase mb-8">
        Premium Living · Redefined
      </p>

      {/* Divider */}
      <div className="w-16 h-px bg-[#c9a962] mx-auto mb-8" />

      {/* Links */}
      <div className="flex flex-wrap justify-center gap-8 mb-8">
        {["Residences", "Amenities", "Location", "Contact"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="font-['Inter'] text-xs tracking-[0.2em] text-white/50 uppercase hover:text-[#c9a962] transition-colors duration-300"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Copyright */}
      <p className="font-['Inter'] text-xs text-white/30 tracking-wider">
        © 2026 UXBRIDGE. All rights reserved.
      </p>
    </footer>
  );
}
