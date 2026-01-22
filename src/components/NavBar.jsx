import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

// Custom 360° Icon Component
const Icon360 = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5"
    strokeLinecap="round"
    className={className}
  >
    {/* Signal/broadcast lines for 360° effect */}
    <path d="M12 12h0.01" />
    <path d="M8 12a4 4 0 0 1 8 0" />
    <path d="M5 12a7 7 0 0 1 14 0" />
    <path d="M2 12a10 10 0 0 1 20 0" />
  </svg>
);

export default function NavBar({ 
  isDark, 
  setIsDark,
  logoText = "Uxbridge",
  navItems = [
    { name: "Vision", path: "#vision" },
    { name: "Residence & View", path: "#residence" },
    { name: "Architecture & Design", path: "#architecture" },
  ],
  onOpen360
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#vision");

  // Track scroll for nav styling and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.path.replace('#', ''));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const isActive = (path) => {
    return activeSection === path;
  };

  const handleNavClick = (e, path) => {
    e.preventDefault();
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Fixed 360° Button - Top Right Corner */}
      <button
        onClick={onOpen360}
        className="fixed top-6 right-6 md:top-8 md:right-8 z-[60] group flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 bg-black/30 backdrop-blur-md hover:bg-black/50 hover:border-[#c9a962]/50 transition-all duration-500"
        title="360° Virtual Tour"
      >
        <Icon360 className="w-5 h-5 text-white group-hover:text-[#c9a962] transition-colors duration-300" />
        <span className="font-['Inter'] text-[10px] tracking-[0.15em] text-white/80 group-hover:text-white uppercase hidden sm:inline">
          360° Tour
        </span>
      </button>

      {/* Desktop Floating Glass Navigation */}
      <nav
        className={`hidden md:block fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-white/70 dark:bg-black/70 backdrop-blur-xl shadow-2xl py-4 px-8 text-inherit"
            : "bg-transparent py-6 px-10 text-white"
        }`}
        style={{
          border: scrolled ? "1px solid rgba(0,0,0,0.05)" : "1px solid transparent",
        }}
      >
        <div className="flex items-center gap-12">
          {/* Logo / Brand Name */}
          <a
            href="#vision"
            onClick={(e) => handleNavClick(e, '#vision')}
            className="group relative"
          >
            <div className="flex items-center gap-3">
              <span className="font-['Playfair_Display'] text-2xl font-extralight tracking-tight opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                {logoText}
              </span>
              <div className="flex flex-col gap-[2px]">
                <div className="w-8 h-[1px] bg-current opacity-30 group-hover:opacity-60 transition-all duration-500" />
                <div className="w-6 h-[1px] bg-current opacity-20 group-hover:opacity-40 transition-all duration-500" />
              </div>
            </div>
          </a>

          {/* Navigation Links */}
          <div className="flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className={`font-['Inter'] text-[11px] tracking-[0.2em] uppercase transition-all duration-500 relative group ${
                  isActive(item.path)
                    ? "opacity-100"
                    : "opacity-40 hover:opacity-100"
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-[1px] bg-current transition-all duration-500 origin-left ${
                    isActive(item.path)
                      ? "scale-x-100 opacity-30"
                      : "scale-x-0 group-hover:scale-x-100 opacity-20"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDark(!isDark)}
            className="opacity-30 hover:opacity-100 transition-opacity duration-500"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation Header */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-[100] bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-black/5 dark:border-white/5 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <a
            href="#vision"
            onClick={(e) => handleNavClick(e, '#vision')}
            className="flex items-center gap-2"
          >
            <span className="font-['Playfair_Display'] text-xl font-extralight tracking-tight">
              {logoText}
            </span>
            <div className="flex flex-col gap-[1px]">
              <div className="w-6 h-[1px] bg-current opacity-30" />
              <div className="w-4 h-[1px] bg-current opacity-20" />
            </div>
          </a>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              className="opacity-50 hover:opacity-100 transition-opacity"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-[90] bg-white/98 dark:bg-black/98 backdrop-blur-xl"
            style={{ paddingTop: '80px' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full space-y-8 px-8"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                >
                  <a
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`font-['Playfair_Display'] text-4xl font-extralight tracking-tight transition-all duration-500 ${
                      isActive(item.path)
                        ? "opacity-100"
                        : "opacity-40"
                    }`}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="h-[1px] bg-current opacity-20 mt-8"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
