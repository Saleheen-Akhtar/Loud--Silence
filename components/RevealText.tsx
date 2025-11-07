'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function RevealText({ text, className = "", delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const words = text.split(' ');
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], ['30px', '0px']);

  return (
    <motion.div 
      ref={ref}
      className={`flex flex-wrap justify-center ${className}`}
      style={{ opacity, y }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2 mb-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.5, 
            delay: delay + (index * 0.1),
            ease: "easeOut"
          }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}