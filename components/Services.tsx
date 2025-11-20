'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Live Performance',
    description: 'High-energy shows that bridge the gap between trap and metal. Available for festivals, clubs, and private events.',
    tags: ['Touring', 'Festivals', 'Support']
  },
  {
    id: '02',
    title: 'Music Production',
    description: 'Custom beat production, mixing, and mastering services. Specialized in dark, heavy, and experimental soundscapes.',
    tags: ['Beats', 'Mixing', 'Mastering']
  },
  {
    id: '03',
    title: 'Visual Art',
    description: 'Creative direction for album art, merchandise, and music videos. defined by a dark, gritty aesthetic.',
    tags: ['Cover Art', 'Merch Design', 'Video']
  },
  {
    id: '04',
    title: 'Collaboration',
    description: 'Open to features and cross-genre projects. Lets create something that breaks boundaries.',
    tags: ['Features', 'Remixes', 'Co-writes']
  }
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          className="mb-20 flex flex-col md:flex-row justify-between items-end border-b border-white/20 pb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
             <h2 className="text-sm font-mono text-red-600 mb-2 tracking-widest uppercase">What We Do</h2>
             <h3 className="text-4xl md:text-6xl font-oswald font-bold uppercase">Our Craft</h3>
          </div>
          <p className="text-gray-400 max-w-sm text-sm md:text-right mt-4 md:mt-0 font-light">
            Beyond the music, we build worlds. Explore the services and creative outlets of Loud Silence.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="flex flex-col">
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="group relative border-b border-white/10 py-12 md:py-16 transition-colors duration-500 hover:bg-white/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">

                {/* ID */}
                <span className="text-sm font-mono text-gray-500 group-hover:text-red-600 transition-colors duration-300">
                  {service.id}/
                </span>

                {/* Title & Arrow */}
                <div className="flex-1">
                   <div className="flex items-center justify-between mb-4">
                     <h4 className="text-3xl md:text-5xl font-bold font-oswald uppercase group-hover:text-white text-gray-200 transition-colors duration-300">
                       {service.title}
                     </h4>
                     <ArrowUpRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-red-600" />
                   </div>

                   {/* Description Reveal on Desktop, Always visible on mobile but styled */}
                   <div className="overflow-hidden md:max-h-0 group-hover:max-h-40 transition-all duration-500 ease-in-out">
                      <p className="text-gray-400 font-light max-w-xl text-lg mb-6">
                        {service.description}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {service.tags.map(tag => (
                          <span key={tag} className="text-xs border border-white/20 px-3 py-1 rounded-full text-gray-400 uppercase tracking-wider">
                            {tag}
                          </span>
                        ))}
                      </div>
                   </div>
                   {/* Mobile fallback for description visibility can be handled via CSS media queries if JS hover isn't enough,
                       but often tap acts as hover on mobile. We'll keep it simple for now. */}
                   <div className="md:hidden mt-4">
                      <p className="text-gray-400 font-light text-sm mb-4">
                        {service.description}
                      </p>
                   </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
