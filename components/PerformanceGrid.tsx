'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowUpRight, ShieldCheck, Disc, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { showsData, type ShowDossier } from '@/data/shows';

type FilterKey = 'ALL' | '2026' | 'HEADLINE' | 'ARENA' | 'CULTURE';

const filterOptions: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'All Verified Acts' },
  { key: '2026', label: '2026 Takeover' },
  { key: 'HEADLINE', label: 'Headlines & Battles' },
  { key: 'ARENA', label: 'Festivals & Support' },
  { key: 'CULTURE', label: 'Panels, Judging & Cyphers' }
];

// Pick 4 visually rich shows with real posters/covers for the asymmetric Tour Wall
const spotlightSlugs = [
  'bbq1-battle-league-karnataka',
  'the-humming-tree-luru-finale',
  'max-urban-wanandaf-rap-hunt',
  'meter-down-vol-one'
];

export default function PerformanceGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [hoveredShow, setHoveredShow] = useState<ShowDossier>(showsData[0]);

  const spotlightShows = useMemo(
    () =>
      spotlightSlugs
        .map((slug) => showsData.find((s) => s.slug === slug))
        .filter((s): s is ShowDossier => Boolean(s)),
    []
  );

  const filteredShows = useMemo(() => {
    return showsData.filter((show) => {
      if (activeFilter === 'ALL') return true;
      if (activeFilter === '2026') return show.date.includes('2026');
      if (activeFilter === 'HEADLINE') {
        return show.type === 'Headline' || show.type === 'Battle League';
      }
      if (activeFilter === 'ARENA') {
        return (
          show.type === 'Support' ||
          show.type === 'Festival' ||
          show.type === 'Finalist' ||
          show.type === 'Showcase'
        );
      }
      if (activeFilter === 'CULTURE') {
        return (
          show.type === 'Panelist' ||
          show.type === 'Judge' ||
          show.type === 'Cypher'
        );
      }
      return true;
    });
  }, [activeFilter]);

  const activeMedia =
    hoveredShow.media.find((m) => m.type === 'image' && m.src) || hoveredShow.media[0];

  return (
    <section className="relative bg-black text-white pt-24 pb-32 overflow-hidden" id="shows">
      {/* Giant Hollow Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-20 -left-8 font-oswald text-[20vw] font-bold uppercase leading-none whitespace-nowrap opacity-20"
        style={{
          WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)',
          color: 'transparent'
        }}
      >
        080 LIVE ARCHIVE {'//'} BENGALURU
      </div>

      {/* Top Brutalist Ticker Strip */}
      <div className="border-y border-neutral-800 bg-neutral-950/90 py-2.5 mb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          <span className="flex items-center gap-2 text-red-500">
            <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
            CHRONOLOGICAL STAGE LOG (REVERSE ORDER: 2026 → 2019)
          </span>
          <span className="hidden md:inline">
            19 VERIFIED MILESTONES {'//'} PRESS RECEIPTS ATTACHED
          </span>
          <span className="text-white">SHUBHANKAR DAS A.K.A. LOUD SILENCE</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Deconstructed Monumental Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-red-600/40 bg-red-600/10 text-red-500 font-mono text-xs uppercase tracking-widest mb-6">
              <Sparkles size={13} />
              <span>Tour & Press Dossiers {'//'} Verified Record</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-oswald text-6xl sm:text-8xl md:text-9xl font-bold uppercase tracking-tighter leading-[0.88]"
            >
              LIVE{' '}
              <span
                style={{
                  WebkitTextStroke: '2px #dc2626',
                  color: 'transparent'
                }}
              >
                DOSSIERS
              </span>
              <span className="text-red-600">.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-6">
            <p className="font-mono text-xs md:text-sm text-neutral-400 leading-relaxed lg:text-right max-w-sm">
              Every stage appearance, battle league showcase, brand hunt, and cultural panel—documented with official posters, verbatim quotes, and direct source receipts.
            </p>
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 bg-red-600 text-white font-oswald uppercase px-8 py-4 text-lg font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300"
            >
              <span>Book for {new Date().getFullYear()}</span>
              <ArrowUpRight
                size={20}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>

        {/* UNCONVENTIONAL FEATURE 1: Asymmetric Tilted "Poster & Evidence Wall" (Spotlight Deck) */}
        <div className="mb-28">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500">
              {'//'} FEATURED ARTIFACTS & POSTER WALL (2025–2026)
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 hidden sm:inline">
              SELECT ANY ARTIFACT TO OPEN FULL DOSSIER
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {spotlightShows.map((show, idx) => {
              const poster = show.media.find((m) => m.type === 'image' && m.src)?.src;
              const tilts = [
                'lg:-rotate-2 lg:translate-y-2',
                'lg:rotate-1 lg:-translate-y-2',
                'lg:-rotate-1 lg:translate-y-3',
                'lg:rotate-2 lg:-translate-y-1'
              ];

              return (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className={`group relative ${tilts[idx % tilts.length]} hover:rotate-0 hover:translate-y-0 hover:z-20 transition-all duration-500`}
                >
                  <Link
                    href={`/shows/${show.slug}`}
                    className="block border border-neutral-800 bg-neutral-950 hover:border-red-600 transition-colors overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
                  >
                    {/* Red Security Tape Strip */}
                    <div className="bg-red-600 text-black font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 flex items-center justify-between">
                      <span>{show.dossierCode}</span>
                      <span>{show.date}</span>
                    </div>

                    {/* Poster Viewport */}
                    <div className="relative aspect-[3/4] w-full bg-neutral-950 overflow-hidden">
                      {poster && (
                        <Image
                          src={poster}
                          alt={show.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain p-3 group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-85" />

                      {/* Bottom Overlay Inside Poster */}
                      <div className="absolute bottom-0 inset-x-0 p-4">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-red-400 bg-black/80 border border-red-600/40 px-2 py-0.5 mb-2">
                          {show.type}
                        </span>
                        <h3 className="font-oswald text-2xl font-bold uppercase leading-tight text-white group-hover:text-red-500 transition-colors">
                          {show.title}
                        </h3>
                        <p className="font-mono text-[11px] text-neutral-400 truncate mt-1">
                          {show.location}
                        </p>
                      </div>
                    </div>

                    {/* Perforated Ticket Footer */}
                    <div className="border-t border-dashed border-neutral-800 px-4 py-3 bg-black flex items-center justify-between font-mono text-[11px] uppercase">
                      <span className="text-neutral-400 flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-red-600" />
                        {show.sources.length} {show.sources.length === 1 ? 'Receipt' : 'Receipts'}
                      </span>
                      <span className="text-white group-hover:text-red-500 flex items-center gap-1 transition-colors">
                        Inspect <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Category Filter Matrix */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-neutral-800 py-5 mb-12">
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveFilter(opt.key)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-widest border transition-all cursor-pointer ${
                    active
                      ? 'border-red-600 bg-red-600 text-white font-bold'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            SHOWING <strong className="text-white">{filteredShows.length}</strong> OF{' '}
            <strong className="text-white">{showsData.length}</strong> ARCHIVED LOGS
          </div>
        </div>

        {/* UNCONVENTIONAL FEATURE 2: Split-Stage Index + Sticky Live Telemetry Lens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Deconstructed Brutalist Timeline Rows */}
          <div className="lg:col-span-8 divide-y divide-neutral-900 border-t border-b border-neutral-800">
            {filteredShows.map((show, idx) => {
              const isSelected = hoveredShow.id === show.id;
              const primarySource = show.sources[0];
              const indexStr = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(idx * 0.03, 0.25) }}
                  onMouseEnter={() => setHoveredShow(show)}
                  className={`group relative transition-colors duration-300 ${
                    isSelected ? 'bg-neutral-950' : 'bg-black hover:bg-neutral-950/70'
                  }`}
                >
                  {/* Active Left Crimson Bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                      isSelected ? 'bg-red-600' : 'bg-transparent group-hover:bg-red-600/50'
                    }`}
                  />

                  <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* Left: Giant Outlined Index + Date + Title */}
                    <Link
                      href={`/shows/${show.slug}`}
                      className="flex items-start sm:items-center gap-5 flex-1 cursor-pointer"
                    >
                      {/* Giant Outlined Number */}
                      <span
                        className="font-oswald text-4xl sm:text-5xl font-bold leading-none select-none shrink-0 transition-all duration-300"
                        style={
                          isSelected
                            ? { color: '#dc2626' }
                            : {
                                WebkitTextStroke: '1px rgba(255,255,255,0.28)',
                                color: 'transparent'
                              }
                        }
                      >
                        {indexStr}
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest">
                          <span className="text-red-500 font-bold">{show.date}</span>
                          <span className="text-neutral-700">{'//'}</span>
                          <span className="text-neutral-400 border border-neutral-800 px-2 py-0.5">
                            {show.type}
                          </span>
                          <span className="text-neutral-600 hidden md:inline">
                            {show.dossierCode}
                          </span>
                        </div>

                        <h3 className="font-oswald text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white group-hover:text-red-500 transition-colors leading-none">
                          {show.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-neutral-400">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={13} className="text-red-600" />
                            {show.location}
                          </span>
                          <span className="text-neutral-600">•</span>
                          <span className="text-neutral-300">{show.attendees}</span>
                        </div>
                      </div>
                    </Link>

                    {/* Right: Dual Triggers (Direct Receipt Link + Dossier Entry) */}
                    <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                      {primarySource && (
                        <a
                          href={primarySource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${primarySource.publication}: ${primarySource.label}`}
                          className="px-3 py-2 border border-neutral-800 bg-black hover:border-red-600 text-neutral-400 hover:text-white font-mono text-[10px] uppercase tracking-widest transition-colors hidden xl:inline-flex items-center gap-1.5"
                        >
                          <ShieldCheck size={12} className="text-red-600" />
                          <span>Receipt</span>
                        </a>
                      )}

                      <Link
                        href={`/shows/${show.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-800 group-hover:border-red-600 group-hover:bg-red-600 text-white font-mono text-xs uppercase tracking-widest transition-all"
                      >
                        <span>Dossier</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right 4 Columns: Sticky Live Inspection Deck (Updates as you hover any show!) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 hidden lg:block">
            <div className="border border-neutral-800 bg-neutral-950 overflow-hidden relative">
              {/* Top Scanner Header */}
              <div className="px-4 py-3 border-b border-neutral-800 bg-black flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span className="text-red-500 flex items-center gap-2">
                  <Disc size={13} className="animate-spin" style={{ animationDuration: '6s' }} />
                  LIVE DOSSIER LENS
                </span>
                <span className="text-neutral-500">{hoveredShow.dossierCode}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredShow.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Visual Preview */}
                  {activeMedia?.type === 'image' && activeMedia.src ? (
                    <div className="relative aspect-[4/4] w-full bg-neutral-950 border-b border-neutral-800 overflow-hidden">
                      <Image
                        src={activeMedia.src}
                        alt={hoveredShow.title}
                        fill
                        sizes="33vw"
                        className="object-contain p-3"
                      />
                    </div>
                  ) : (
                    <div className="relative aspect-[4/4] w-full bg-neutral-950 border-b border-neutral-800 p-6 flex flex-col justify-between">
                      <div
                        className="absolute inset-0 opacity-15 pointer-events-none"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 2px 2px, rgba(220,38,38,0.5) 1px, transparent 0)',
                          backgroundSize: '18px 18px'
                        }}
                      />
                      <div className="relative z-10 flex justify-between font-mono text-[10px] uppercase text-neutral-500">
                        <span>STAGE TELEMETRY</span>
                        <span className="text-red-500">{hoveredShow.date}</span>
                      </div>
                      <div className="relative z-10 my-auto">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 border border-red-600/40 px-2 py-0.5">
                          {hoveredShow.type}
                        </span>
                        <h4 className="font-oswald text-3xl font-bold uppercase text-white mt-2 leading-none">
                          {hoveredShow.title}
                        </h4>
                      </div>
                      <div className="relative z-10 font-mono text-[10px] uppercase text-neutral-500">
                        {hoveredShow.venueDetail}
                      </div>
                    </div>
                  )}

                  {/* Dossier Brief & Verbatim Quote Preview */}
                  <div className="p-5 space-y-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 block mb-1">
                        {hoveredShow.fullDate}
                      </span>
                      <h4 className="font-oswald text-2xl font-bold uppercase text-white leading-tight">
                        {hoveredShow.title}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                        {hoveredShow.subtitle}
                      </p>
                    </div>

                    {hoveredShow.pullQuote && (
                      <blockquote className="border-l-2 border-red-600 pl-3 py-1 bg-black/60">
                        <p className="font-mono text-[11px] text-neutral-300 italic line-clamp-3">
                          “{hoveredShow.pullQuote.text}”
                        </p>
                        <footer className="font-mono text-[10px] uppercase text-neutral-500 mt-1">
                          — {hoveredShow.pullQuote.attribution}
                        </footer>
                      </blockquote>
                    )}

                    {/* Verified Receipts Preview */}
                    <div className="pt-2 border-t border-neutral-900 flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase text-neutral-400">
                        <strong className="text-white">{hoveredShow.sources.length}</strong> Verified{' '}
                        {hoveredShow.sources.length === 1 ? 'Source' : 'Sources'}
                      </span>
                      <Link
                        href={`/shows/${hoveredShow.slug}`}
                        className="inline-flex items-center gap-1.5 font-oswald text-sm uppercase font-bold text-red-500 hover:text-white transition-colors"
                      >
                        <span>Open Full Dossier</span>
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
