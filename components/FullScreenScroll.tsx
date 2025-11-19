
'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface FullScreenScrollProps {
  slides: React.ReactNode[];
}

interface FullScreenScrollSlideProps {
  slide: React.ReactNode;
  index: number;
  slidesLength: number;
  scrollYProgress: MotionValue<number>;
}

function FullScreenScrollSlide({ slide, index, slidesLength, scrollYProgress }: FullScreenScrollSlideProps) {
  const scale = useTransform(
    scrollYProgress,
    [index / slidesLength, (index + 1) / slidesLength],
    [1, 0.8]
  );
  const rotate = useTransform(
    scrollYProgress,
    [index / slidesLength, (index + 1) / slidesLength],
    [0, -5]
  );
  const opacity = useTransform(
    scrollYProgress,
    [
      (index - 0.5) / slidesLength,
      index / slidesLength,
      (index + 0.5) / slidesLength,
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
        {slides.map((slide, index) => (
          <FullScreenScrollSlide
            key={index}
            slide={slide}
            index={index}
            slidesLength={slides.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
}
