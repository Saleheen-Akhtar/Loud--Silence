'use client';

import { motion } from 'framer-motion';

interface StaggeredRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function StaggeredReveal({ text, className = "", delay = 0 }: StaggeredRevealProps) {
  const words = text.split(" ");

  return (
    <div className={`flex flex-wrap justify-center ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-3 mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: delay + (index * 0.05),
            ease: "easeOut"
          }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}