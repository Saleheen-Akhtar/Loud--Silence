'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ArtistShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <section ref={containerRef} className="relative h-screen bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-grid-pattern"></div>
      </div>
      
      {/* Real Loud Silence Image with Parallax */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center"
        style={{ y, opacity, scale }}
      >
        <div className="relative w-full h-full max-w-4xl mx-auto">
          <motion.img
            src="/silence.webp"
            alt="Loud Silence - Shubhankar Das"
            className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all duration-1000"
            whileHover={{ scale: 1.02 }}
          />
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-red-600/10 blur-xl scale-110 opacity-0 hover:opacity-100 transition-opacity duration-1000" />
        </div>
      </motion.div>
      
      {/* Overlay Text */}
      <div className="relative z-10 h-full flex items-end pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 font-oswald">
              <span className="text-white">THE ART OF</span>
              <br />
              <span className="text-red-600">LOUD SILENCE</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Where words become weapons and silence speaks volumes. 
              A journey through hip-hop&apos;s rawest emotions since 2014.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}