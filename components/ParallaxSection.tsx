'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxSectionProps {
  children: React.ReactNode;
  image: string;
  overlay?: boolean;
  speed?: number;
}

export default function ParallaxSection({ 
  children, 
  image, 
  overlay = false,
  speed = 0.5 
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 50}%`]);

  return (
    <section ref={ref} className="relative h-96 md:h-screen overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ 
          y,
          backgroundImage: `url(${image})`
        }}
      />
      {overlay && (
        <div className="absolute inset-0 bg-black bg-opacity-60" />
      )}
      <div className="relative z-10 h-full flex items-center justify-center">
        {children}
      </div>
    </section>
  );
}