import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";

// 360° panoramic images/scenes for the building tour
// Using equirectangular panorama images for true 360° experience
const scenes = [
  {
    id: "lobby",
    name: "Grand Lobby",
    // Equirectangular panorama image
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=4096&q=90",
    description: "Experience the stunning double-height entrance",
  },
  {
    id: "penthouse",
    name: "Penthouse Suite",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=4096&q=90",
    description: "Panoramic views from the top floor",
  },
  {
    id: "terrace",
    name: "Rooftop Terrace",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=4096&q=90",
    description: "Al fresco living with city views",
  },
  {
    id: "pool",
    name: "Infinity Pool",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=4096&q=90",
    description: "Resort-style amenities",
  },
  {
    id: "garden",
    name: "Private Gardens",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=4096&q=90",
    description: "Lush landscaped outdoor spaces",
  },
];

export default function Viewer360({ isOpen, onClose }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [currentScene, setCurrentScene] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Rotation state
  const rotationRef = useRef({ yaw: 0, pitch: 0 });
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef(null);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Initialize 360° viewer
  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = "anonymous";
    
    setIsLoading(true);
    
    img.onload = () => {
      setIsLoading(false);
      
      // Set canvas size
      const updateCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      updateCanvasSize();
      window.addEventListener('resize', updateCanvasSize);

      // Render loop
      const render = () => {
        if (!ctx || !canvas) return;
        
        const { yaw, pitch } = rotationRef.current;
        
        // Calculate source position based on yaw (horizontal rotation)
        const sourceX = ((yaw % 360 + 360) % 360) / 360 * img.width;
        const viewWidth = img.width * 0.5; // Show 50% of image width at a time (180° FOV)
        
        // Clear canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Calculate vertical offset based on pitch
        const maxPitchOffset = img.height * 0.3;
        const pitchOffset = (pitch / 90) * maxPitchOffset;
        
        // Draw the panorama with wrapping
        const drawPanorama = (offsetX) => {
          let sx = sourceX + offsetX;
          if (sx >= img.width) sx -= img.width;
          if (sx < 0) sx += img.width;
          
          const remainingWidth = img.width - sx;
          const drawWidth = Math.min(viewWidth, remainingWidth);
          const canvasDrawWidth = (drawWidth / viewWidth) * canvas.width;
          
          // Source and destination calculations
          const sy = Math.max(0, Math.min(img.height * 0.1 - pitchOffset, img.height * 0.3));
          const sh = img.height * 0.8;
          
          ctx.drawImage(
            img,
            sx, sy, drawWidth, sh,
            offsetX === 0 ? 0 : canvasDrawWidth, 0, canvasDrawWidth, canvas.height
          );
          
          // Draw wrapped portion if needed
          if (drawWidth < viewWidth) {
            const wrapWidth = viewWidth - drawWidth;
            const wrapCanvasWidth = (wrapWidth / viewWidth) * canvas.width;
            ctx.drawImage(
              img,
              0, sy, wrapWidth, sh,
              canvasDrawWidth, 0, wrapCanvasWidth, canvas.height
            );
          }
        };
        
        drawPanorama(0);
        
        animationFrameRef.current = requestAnimationFrame(render);
      };
      
      render();
      
      return () => {
        window.removeEventListener('resize', updateCanvasSize);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    };
    
    img.src = scenes[currentScene].image;
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isOpen, currentScene]);

  // Mouse/Touch handlers for 360° rotation
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    
    const deltaX = e.clientX - lastMouseRef.current.x;
    const deltaY = e.clientY - lastMouseRef.current.y;
    
    rotationRef.current.yaw -= deltaX * 0.3;
    rotationRef.current.pitch = Math.max(-45, Math.min(45, rotationRef.current.pitch + deltaY * 0.2));
    
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Touch events
  const handleTouchStart = (e) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return;
    
    const deltaX = e.touches[0].clientX - lastMouseRef.current.x;
    const deltaY = e.touches[0].clientY - lastMouseRef.current.y;
    
    rotationRef.current.yaw -= deltaX * 0.3;
    rotationRef.current.pitch = Math.max(-45, Math.min(45, rotationRef.current.pitch + deltaY * 0.2));
    
    lastMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const nextScene = () => {
    setCurrentScene((prev) => (prev + 1) % scenes.length);
    rotationRef.current = { yaw: 0, pitch: 0 };
  };

  const prevScene = () => {
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length);
    rotationRef.current = { yaw: 0, pitch: 0 };
  };

  const goToScene = (index) => {
    setCurrentScene(index);
    rotationRef.current = { yaw: 0, pitch: 0 };
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] bg-black"
        >
          {/* 360° Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          />

          {/* Loading Indicator */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
              <div className="text-center">
                <div className="w-12 h-12 border-2 border-[#c9a962] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="font-['Inter'] text-sm text-white/60">Loading panorama...</p>
              </div>
            </div>
          )}

          {/* Vignette overlay */}
          <div 
            className="absolute inset-0 pointer-events-none z-10" 
            style={{
              background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)"
            }}
          />

          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 md:p-6 bg-gradient-to-b from-black/80 to-transparent pointer-events-auto">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-2 md:gap-3">
                {/* 360 Icon */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-5 h-5 md:w-6 md:h-6 text-[#c9a962]">
                  <path d="M12 12h0.01" />
                  <path d="M8 12a4 4 0 0 1 8 0" />
                  <path d="M5 12a7 7 0 0 1 14 0" />
                  <path d="M2 12a10 10 0 0 1 20 0" />
                </svg>
                <span className="font-['Playfair_Display'] text-lg md:text-2xl font-extralight text-white tracking-wider">
                  UXBRIDGE
                </span>
              </div>
              <span className="font-['Inter'] text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#c9a962] uppercase hidden sm:inline">
                360° Virtual Tour
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleFullscreen}
                className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors duration-300"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors duration-300"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>

          {/* Current Scene Info */}
          <motion.div 
            key={`info-${currentScene}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 text-center pointer-events-none z-20"
          >
            <h3 className="font-['Playfair_Display'] text-2xl md:text-4xl font-extralight text-white mb-1 md:mb-2">
              {scenes[currentScene].name}
            </h3>
            <p className="font-['Inter'] text-xs md:text-sm text-white/60">
              {scenes[currentScene].description}
            </p>
          </motion.div>

          {/* Drag instruction */}
          <div className="absolute bottom-20 md:bottom-20 left-1/2 -translate-x-1/2 pointer-events-none z-20">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-['Inter'] text-[10px] md:text-xs text-white/40 tracking-wider flex items-center gap-2"
            >
              <span className="inline-block w-4 h-4 border border-white/40 rounded-sm" />
              DRAG TO LOOK AROUND
            </motion.p>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevScene}
            className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 border border-white/20 text-white hover:bg-black/70 hover:border-[#c9a962] transition-all duration-300 pointer-events-auto z-20"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={nextScene}
            className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 border border-white/20 text-white hover:bg-black/70 hover:border-[#c9a962] transition-all duration-300 pointer-events-auto z-20"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Scene Thumbnails */}
          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 md:gap-3 pointer-events-auto z-20">
            {scenes.map((scene, index) => (
              <button
                key={scene.id}
                onClick={() => goToScene(index)}
                className={`relative overflow-hidden rounded transition-all duration-300 ${
                  index === currentScene 
                    ? "w-14 h-14 md:w-20 md:h-20 ring-2 ring-[#c9a962]" 
                    : "w-10 h-10 md:w-14 md:h-14 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={scene.image}
                  alt={scene.name}
                  className="w-full h-full object-cover"
                />
                {index === currentScene && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#c9a962] rounded-full animate-pulse" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Scene Counter */}
          <div className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 pointer-events-none z-20">
            <span className="font-['Inter'] text-xs md:text-sm tracking-wider text-white/50">
              {String(currentScene + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
