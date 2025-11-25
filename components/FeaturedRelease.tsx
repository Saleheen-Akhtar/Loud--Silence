'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Music, Disc } from 'lucide-react';
import Image from 'next/image';

export default function FeaturedRelease() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);
  // const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative py-20 md:py-32 bg-zinc-950 overflow-hidden text-white">

      {/* Background Text Parallax */}
      <motion.div
        className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 opacity-5 pointer-events-none whitespace-nowrap"
        style={{ x }}
      >
        <span className="text-[15vw] md:text-[12vw] font-bold font-oswald uppercase leading-none">
          New Single Release New Single Release
        </span>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">

          {/* Album Art / Video Side */}
          <div className="w-full lg:w-1/2">
            <motion.div
              className="relative aspect-square w-full max-w-md mx-auto"
              initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Rotating Disc Effect Behind */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 -z-10"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                 <div className="absolute inset-[40%] bg-black rounded-full" />
              </motion.div>

              {/* Album Art Image */}
              <div className="relative w-full h-full bg-gray-900 border border-white/10 shadow-2xl overflow-hidden group">
                <Image
                  src="/silence.webp" // Placeholder, ideally distinct from hero
                  alt="New Release Cover"
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0"
                />

                {/* "Vinyl" Glare overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -top-6 -right-6 bg-red-600 text-white rounded-full p-6 shadow-lg z-20 flex flex-col items-center justify-center w-24 h-24"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs font-bold uppercase tracking-wider">Out</span>
                <span className="text-xl font-black font-oswald">NOW</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4 text-red-500">
                <Disc className="w-5 h-5 animate-spin-slow" />
                <span className="text-sm font-mono tracking-widest uppercase">Latest Drop</span>
              </div>

              <h2 className="text-5xl md:text-7xl font-bold font-oswald mb-6 leading-tight">
                CHAOS <br/> <span className="text-outline text-transparent stroke-white stroke-1">THEORY</span>
              </h2>

              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                A sonic journey into the depths of distortion and melody.
                Our heaviest track yet, blending atmospheric textures with crushing riffs.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.a
                  href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl?si=mtLufC8NRk6gr2vtBx0_Vw"
                  target="_blank"
                  className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-colors duration-300"
                  whileHover={{ x: 10 }}
                >
                  <Music className="w-4 h-4" />
                  Stream Now
                </motion.a>

                <motion.a
                  href="/music"
                  className="px-8 py-4 border border-white/30 text-white font-light uppercase tracking-widest flex items-center justify-center gap-2 hover:border-white hover:bg-white/5 transition-all duration-300"
                  whileHover={{ x: 10 }}
                >
                  View Discography
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .text-outline {
          -webkit-text-stroke: 1px white;
        }
      `}</style>
    </section>
  );
}
