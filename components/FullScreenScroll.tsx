'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface FullScreenScrollProps {
  slides: React.ReactNode[];
}

export default function FullScreenScroll({ slides }: FullScreenScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {slides.map((slide, index) => {
          const scale = useTransform(
            scrollYProgress,
            [index / slides.length, (index + 1) / slides.length],
            [1, 0.8]
          );
          const rotate = useTransform(
            scrollYProgress,
            [index / slides.length, (index + 1) / slides.length],
            [0, -5]
          );
          const opacity = useTransform(
            scrollYProgress,
            [
              (index - 0.5) / slides.length,
              index / slides.length,
              (index + 0.5) / slides.length,
            ],
            [0, 1, 0]
          );

          return (
            <motion.div
              key={index}
              className="absolute flex h-screen w-screen items-center justify-center"
              style={{
                scale,
                rotate,
                opacity,
              }}
            >
              {slide}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
