import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Fast loading simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + 8, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 600);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-extralight text-white tracking-[0.3em] uppercase">
              Uxbridge
            </h1>
            
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#c9a962] to-transparent mt-4" />
          </motion.div>

          {/* Progress Bar */}
          <div className="w-40 md:w-48">
            <div className="h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#c9a962]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="flex justify-center mt-3">
              <span className="font-['Inter'] text-xs tracking-wider text-white/40">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
