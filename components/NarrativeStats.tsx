'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const stats = [
  {
    number: "8+",
    label: "Years Crafting Sound",
    imageUrl: "https://images.unsplash.com/photo-1581355931381-d1173e039b4a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFwJTIwY29uY2VydHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    number: "5",
    label: "Languages Mastered",
    imageUrl: "https://images.unsplash.com/photo-1508973379184-7517410fb0bc?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFwJTIwY29uY2VydHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    number: "50+",
    label: "Live Performances",
    imageUrl: "https://images.unsplash.com/photo-1546707012-c46675f12716?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFwJTIwY29uY2VydHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    number: "2020",
    label: "Red Bull Finalist",
    imageUrl: "https://images.unsplash.com/photo-1558258021-971dd2148be5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFwJTIwY29uY2VydHxlbnwwfHwwfHx8MA%3D%3D"
  }
];

interface StatProps {
  stat: {
    number: string;
    label: string;
    imageUrl: string;
  };
  i: number;
  scrollYProgress: MotionValue<number>;
}

const Stat = ({ stat, i, scrollYProgress }: StatProps) => {
  const start = i / stats.length;
  const end = (i + 1) / stats.length;
  const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [start, end], ['50%', '-50%']);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="absolute inset-0 flex flex-col items-center justify-center text-white"
    >
      <Image
        src={stat.imageUrl}
        alt={stat.label}
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-20"
      />
      <div className="relative z-10 text-center p-4">
        <div className="text-5xl md:text-7xl font-bold text-red-600">
          {stat.number}
        </div>
        <div className="text-xl md:text-2xl uppercase tracking-widest font-light mt-4">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
};

const NarrativeStats = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {stats.map((stat, i) => (
          <Stat key={stat.label} stat={stat} i={i} scrollYProgress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
};

export default NarrativeStats;
