'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import StyledButton from './StyledButton';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  // Set isClient to true only on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Enhanced parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const blur = useTransform(scrollYProgress, [0, 1], ['0px', '4px']);
  
  // Smooth spring animations
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 });

  // Mouse movement effect - Client-side only
  useEffect(() => {
    // Only run on client to avoid SSR issues
    if (typeof window === 'undefined') return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / rect.width,
          y: (e.clientY - rect.top - rect.height / 2) / rect.height
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-black">
      {/* Enhanced Background with Multi-layer Parallax */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: smoothY, scale: smoothScale, filter: blur }}
      >
        <div className="relative w-full h-full">
          <img
            src="/silence.webp"
            alt="Loud Silence - Shubhankar Das"
            className="w-full h-full object-cover grayscale contrast-125 brightness-75"
          />
          
          {/* Enhanced Glow Effects */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-red-600/30 via-transparent to-purple-900/20"
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Animated particles effect - Fixed for SSR */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => {
              // Use deterministic positions based on index to avoid SSR mismatch
              const left = (i * 37 + 13) % 100; // Deterministic position
              const top = (i * 53 + 7) % 100;   // Deterministic position
              const duration = 3 + (i % 3);     // Deterministic duration
              const delay = (i % 4);             // Deterministic delay
              
              return (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: duration,
                    repeat: Infinity,
                    delay: delay,
                    ease: "easeInOut"
                  }}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
      
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/90" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          key={1}
          className="absolute text-white/10"
          style={{
            left: `20%`,
            top: `30%`,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
        </motion.div>
        
        <motion.div
          key={2}
          className="absolute text-white/10"
          style={{
            left: `70%`,
            top: `50%`,
          }}
          animate={{
            y: [20, -20, 20],
            rotate: [360, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
        </motion.div>
      </div>
      
      {/* Enhanced Content */}
      <motion.div 
        className="relative z-10 h-full flex items-center justify-center text-center"
        style={{ opacity }}
      >
        <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          {/* Main Title with Enhanced Animation */}
          <motion.h1 
              className="text-8xl md:text-9xl lg:text-[10rem] font-bold mb-6 font-oswald leading-none"
              initial={{ opacity: 0, y: 100, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 2, 
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2 
              }}
              style={{
                transform: isClient ? `translateX(${mousePosition.x * 20}px) translateY(${mousePosition.y * 20}px)` : 'none'
              }}
            >
            <span className="text-white tracking-tighter block">LOUD</span>
            <motion.span 
              className="text-red-600 tracking-tighter block"
              initial={{ opacity: 0, x: -100, rotate: -5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1.8, delay: 0.8 }}
            >
              SILENCE
            </motion.span>
          </motion.h1>
          
          {/* Enhanced Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="mt-8"
          >
            <motion.p 
              className="text-3xl md:text-4xl text-gray-200 mb-6 font-light tracking-wide italic"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(220, 38, 38, 0)",
                  "0 0 40px rgba(220, 38, 38, 0.5)",
                  "0 0 20px rgba(220, 38, 38, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              &quot;Life is a free style&quot;
            </motion.p>
            
            {/* Enhanced Divider */}
            <motion.div 
              className="w-40 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-6"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 2 }}
            />
            
            {/* Location with Icon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="flex items-center justify-center space-x-3"
            >
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p className="text-xl text-gray-300 uppercase tracking-widest font-light">
                Shubhankar Das • Bangalore
              </p>
            </motion.div>
          </motion.div>
          
          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#music">
              <StyledButton>Listen Now</StyledButton>
            </a>
            
            <a href="#contact">
              <motion.button 
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg tracking-widest uppercase font-medium transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Show
              </motion.button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <ChevronDown className="w-10 h-10 text-white opacity-70" />
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent mt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}