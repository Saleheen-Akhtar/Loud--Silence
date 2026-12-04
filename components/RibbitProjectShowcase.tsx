'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight, Disc, Headphones } from 'lucide-react';
import Link from 'next/link';

const featuredPressings = [
  {
    code: 'LS-REC // 01',
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    year: '2026',
    tag: 'LATEST SINGLE',
    cover: '/music/show-me-to-the-world.jpg',
    languages: 'English / Hindi'
  },
  {
    code: 'LS-REC // 02',
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    year: '2025',
    tag: 'LEAD SINGLE + VIDEO',
    cover: '/music/nadaan.jpg',
    languages: 'Hindi / Urdu'
  },
  {
    code: 'LS-REC // 03',
    title: 'Overdose',
    artists: 'Mc Blue × Loud Silence × Vrun',
    year: '2025',
    tag: 'COLLABORATION',
    cover: '/music/overdose.jpg',
    languages: 'Multilingual'
  }
];

export default function RibbitProjectShowcase() {
  return (
    <section className="py-24 md:py-32 bg-black text-white px-4 md:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        {/* Brutalist Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-neutral-800 pb-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 block mb-2">
              {'//'} 080 RECORD SHOP &amp; MASTER CONSOLE PREVIEW
            </span>
            <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none">
              LATEST <span className="text-red-600">WAX</span> &amp; HEAT
            </h2>
          </div>

          <Link
            href="/music"
            className="group inline-flex items-center gap-3 bg-red-600 text-black font-oswald uppercase px-6 py-3 text-sm font-bold tracking-wider hover:bg-white transition-colors self-start md:self-auto"
          >
            <Headphones size={16} />
            <span>Enter Full Vinyl Crate (12 Releases)</span>
            <ArrowUpRight
              size={17}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </motion.div>

        {/* 3-Card Brutalist Vinyl Sleeve Teaser Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPressings.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <Link
                href="/music"
                className="group block rounded-3xl border border-white/10 hover:border-red-600/60 bg-neutral-950 p-5 transition-all duration-300 hover:-translate-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-400 border-b border-neutral-800 pb-2.5 mb-4">
                  <span className="text-red-500 font-bold">{item.code}</span>
                  <span>{item.tag}</span>
                </div>

                {/* Sleeve + Peeking Vinyl Record */}
                <div className="relative aspect-square w-full mb-5 pt-2 pr-7">
                  <div
                    className="absolute top-2 right-0 w-[84%] aspect-square rounded-full border border-neutral-700 shadow-2xl transition-all duration-500 flex items-center justify-center translate-x-1 group-hover:translate-x-3.5 group-hover:-translate-y-1.5 group-hover:rotate-45"
                    style={{
                      background:
                        'repeating-radial-gradient(circle at center, #090909 0px, #090909 2px, #202020 3px, #090909 4px)'
                    }}
                  >
                    <div className="w-[34%] h-[34%] rounded-full bg-red-600 border-2 border-black flex items-center justify-center">
                      <div className="h-2.5 w-2.5 rounded-full bg-black border border-neutral-300" />
                    </div>
                  </div>

                  <div className="relative z-10 w-[90%] h-[96%] rounded-2xl border border-white/10 bg-neutral-900 overflow-hidden shadow-[10px_10px_25px_rgba(0,0,0,0.9)]">
                    <Image
                      src={item.cover}
                      alt={`Cover art for ${item.title} by Loud Silence`}
                      fill
                      sizes="(max-width: 768px) 90vw, 360px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 bottom-2 right-0 w-1 bg-neutral-200/75"
                    />
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 block">
                      {item.languages} • {item.year}
                    </span>
                    <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors truncate mt-0.5">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                      {item.artists}
                    </p>
                  </div>

                  <span className="h-9 w-9 rounded-full border border-neutral-800 group-hover:border-red-600 group-hover:bg-red-600 text-neutral-400 group-hover:text-black flex items-center justify-center transition-colors shrink-0">
                    <Disc size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
