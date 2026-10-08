'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Calendar,
  ShieldCheck,
  Radio,
  Disc,
  Users,
  Sparkles
} from 'lucide-react';
import type { ShowDossier } from '@/data/shows';

interface ShowDetailClientProps {
  show: ShowDossier;
  prevShow: ShowDossier | null;
  nextShow: ShowDossier | null;
}

export default function ShowDetailClient({
  show,
  prevShow,
  nextShow
}: ShowDetailClientProps) {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const currentMedia = show.media[activeMediaIndex] || show.media[0];
  const secondaryMedia = show.media[1] || show.media[0];
  const primarySource = show.sources[0];

  return (
    <article className="bg-black text-white min-h-screen pt-20 overflow-x-clip selection:bg-red-600 selection:text-white">
      {/* Top Classified Telemetry Bar */}
      <div className="border-y border-neutral-800 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/shows"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-red-500 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Index {'//'} All Live Dossiers</span>
          </Link>

          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
            <span className="text-neutral-500 hidden sm:inline">
              FILE <strong className="text-white">{show.dossierCode}</strong>
            </span>
            <span className="inline-flex items-center gap-2 text-red-500">
              <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
              {show.sources.length} {show.sources.length === 1 ? 'Receipt' : 'Receipts'} On Record
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: DECONSTRUCTED ARCHITECTURAL STAGE HERO */}
      <header className="relative pt-12 pb-20 md:pt-16 md:pb-28 border-b border-neutral-800 overflow-hidden">
        {/* Giant Hollow Stroke Background Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-6 -left-6 font-oswald text-[22vw] font-bold uppercase leading-none whitespace-nowrap opacity-20"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.25)',
            color: 'transparent'
          }}
        >
          {show.dossierCode} {'//'} {show.date}
        </div>

        {/* Subtle Brutalist Grid Hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left 7 Columns: Monumental Kinetic Title & Editorial Lead */}
            <div className="lg:col-span-7 space-y-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 bg-red-600 text-black font-mono text-xs font-bold uppercase tracking-[0.2em]">
                  {show.type}
                </span>
                <span className="px-3.5 py-1 border border-neutral-700 bg-black/80 font-mono text-xs uppercase tracking-widest text-neutral-300 flex items-center gap-2">
                  <Calendar size={13} className="text-red-600" />
                  {show.fullDate}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-oswald text-5xl sm:text-7xl xl:text-[5.75rem] font-bold uppercase tracking-tighter leading-[0.9]"
              >
                {show.title}
              </motion.h1>

              <p className="text-xl md:text-2xl text-neutral-300 font-light leading-relaxed max-w-2xl border-l-4 border-red-600 pl-5">
                {show.subtitle}
              </p>

              {/* Venue Coordinates Strip */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 font-mono text-xs uppercase tracking-widest text-neutral-400">
                <div className="inline-flex items-center gap-2 bg-neutral-950 border border-neutral-800 px-4 py-3">
                  <MapPin size={15} className="text-red-600 shrink-0" />
                  <span className="text-white">{show.venueDetail}</span>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Tilted Tactile Artifact / Poster Showcase in the Hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none lg:-rotate-2 hover:rotate-0 transition-transform duration-500 border-2 border-neutral-800 bg-neutral-950 shadow-[0_25px_70px_rgba(220,38,38,0.15)]">
                {/* Red Security Evidence Tape Header */}
                <div className="bg-red-600 text-black px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Disc size={13} className="animate-spin" style={{ animationDuration: '6s' }} />
                    {currentMedia.tag}
                  </span>
                  <span>
                    FRAME 0{activeMediaIndex + 1} / 0{show.media.length}
                  </span>
                </div>

                {/* Artifact Viewport */}
                {currentMedia.type === 'image' && currentMedia.src ? (
                  <div className="relative aspect-[4/5] w-full bg-neutral-950 overflow-hidden">
                    <Image
                      src={currentMedia.src}
                      alt={currentMedia.caption}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-contain p-3"
                    />
                  </div>
                ) : (
                  /* Bespoke Brutalist Stage Pass Graphic when no photo is released */
                  <div className="relative aspect-[4/5] w-full bg-neutral-950 overflow-hidden flex flex-col justify-between p-8">
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 2px 2px, rgba(220,38,38,0.6) 1px, transparent 0)',
                        backgroundSize: '18px 18px'
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between font-mono text-xs text-neutral-400 uppercase border-b border-neutral-800 pb-4">
                      <span>STAGE PASS {'//'} {show.dossierCode}</span>
                      <span className="text-red-500 font-bold">{show.date}</span>
                    </div>

                    <div className="relative z-10 my-auto space-y-4">
                      <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] text-red-500 border border-red-600/50 bg-red-600/10 px-3 py-1">
                        VERIFIED STAGE RECORD
                      </span>
                      <div className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tighter leading-[0.92] text-white">
                        {show.title}
                      </div>
                      <p className="font-mono text-xs uppercase text-neutral-400">
                        {show.location} {'//'} {show.attendees}
                      </p>
                    </div>

                    {/* Barcode Graphic Footer */}
                    <div className="relative z-10 pt-5 border-t border-dashed border-neutral-800 flex items-center justify-between">
                      <div className="flex items-center gap-0.5 h-6" aria-hidden="true">
                        {[2, 4, 1, 3, 1, 2, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3].map((w, i) => (
                          <span
                            key={i}
                            className="bg-neutral-500 h-full inline-block"
                            style={{ width: `${w * 2}px` }}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                        080 {'//'} AUTHENTICATED
                      </span>
                    </div>
                  </div>
                )}

                {/* Caption Strip */}
                <div className="p-4 border-t border-neutral-800 bg-black">
                  <p className="font-mono text-xs text-neutral-400 leading-relaxed">
                    {currentMedia.caption}
                  </p>
                </div>

                {/* Multi-Frame Switcher Pills */}
                {show.media.length > 1 && (
                  <div className="p-3 border-t border-neutral-800 bg-neutral-950 flex flex-wrap gap-1.5">
                    {show.media.map((m, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveMediaIndex(idx)}
                        className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          activeMediaIndex === idx
                            ? 'border-red-600 bg-red-600 text-white font-bold'
                            : 'border-neutral-800 bg-black text-neutral-400 hover:border-neutral-600 hover:text-white'
                        }`}
                      >
                        {`0${idx + 1} // ${m.tag}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* SECTION 2: THOUGHT-PROVOKING "PROOF OF RECORD // RECEIPTS" PERFORATED TICKET WIRE */}
      <section
        aria-label="Verified Press and Event Sources"
        className="relative border-b border-neutral-800 bg-neutral-950 py-14"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-red-500 font-mono text-xs uppercase tracking-[0.2em] mb-2">
                <ShieldCheck size={16} />
                <span>PROOF OF RECORD {'//'} PUBLIC RECEIPTS</span>
              </div>
              <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight">
                IN HIP-HOP, <span className="text-red-600">RECEIPTS</span> MATTER.
              </h2>
            </div>
            <p className="font-mono text-xs text-neutral-400 max-w-md">
              Every appearance in this archive is cross-examined against independent press features, official ticketing dispatches, or stage records:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {show.sources.map((source, idx) => (
              <a
                key={idx}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative border border-neutral-800 hover:border-red-600 bg-black p-6 md:p-7 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Ticket Notch Cutouts */}
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-neutral-950 border border-neutral-800 group-hover:border-red-600 transition-colors"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-neutral-950 border border-neutral-800 group-hover:border-red-600 transition-colors"
                />

                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-dashed border-neutral-800 pb-4 mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">
                      {`RECEIPT 0${idx + 1} // ${source.publication}`}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 group-hover:text-white transition-colors">
                      EXTERNAL SOURCE ↗
                    </span>
                  </div>

                  <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white group-hover:text-red-500 transition-colors leading-tight">
                    {source.label}
                  </h3>

                  {source.snippet && (
                    <p className="mt-3 text-sm text-neutral-400 leading-relaxed border-l-2 border-neutral-800 group-hover:border-red-600 pl-3.5 transition-colors">
                      {source.snippet}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 truncate max-w-[70%]">
                    {source.url}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 group-hover:bg-red-600 text-white font-mono text-xs uppercase tracking-widest transition-colors">
                    <span>Inspect</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: 4-CELL ARCHITECTURAL TELEMETRY STRIP WITH GIANT HOLLOW NUMBERS */}
      <section className="border-b border-neutral-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-800">
            {show.highlights.map((item, idx) => (
              <div
                key={idx}
                className="relative py-8 px-5 first:pl-0 last:pr-0 overflow-hidden group"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-2 -bottom-4 font-oswald text-7xl font-bold leading-none opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{
                    WebkitTextStroke: '1px rgba(220,38,38,0.6)',
                    color: 'transparent'
                  }}
                >
                  0{idx + 1}
                </span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-red-500 mb-2">
                  {`0${idx + 1} // ${item.label}`}
                </span>
                <span className="relative z-10 font-oswald text-2xl md:text-3xl uppercase font-bold text-white leading-tight block">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MONUMENTAL FULL-BLEED VERBATIM QUOTE STAGE */}
      {show.pullQuote && (
        <section className="relative border-b border-neutral-800 bg-neutral-950 py-20 md:py-28 overflow-hidden">
          {/* Oversized Decorative Quote Mark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-10 right-8 font-oswald text-[26rem] leading-none text-red-600/10 font-bold"
          >
            ”
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-red-500 mb-6">
              <Sparkles size={14} />
              <span>VERBATIM DISPATCH {'//'} ON THE RECORD</span>
            </div>

            <blockquote className="font-oswald text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight leading-[1.04] text-white max-w-6xl">
              “{show.pullQuote.text}”
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-red-600 inline-block" />
              <cite className="not-italic font-mono text-xs md:text-sm uppercase tracking-widest text-neutral-300">
                {show.pullQuote.attribution}
              </cite>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: DECONSTRUCTED STAGGERED 3-ACT EDITORIAL ARCHITECTURE */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28 space-y-24">
        {/* ACT I: Left-Aligned Narrative (Cols 1-8) + Right Stage Spec Box (Cols 9-12) */}
        {show.story[0] && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 relative border-l-2 border-red-600 pl-6 md:pl-10 py-2">
              <div className="flex items-baseline gap-4 mb-4">
                <span
                  className="font-oswald text-5xl md:text-6xl font-bold leading-none"
                  style={{
                    WebkitTextStroke: '1px #dc2626',
                    color: 'transparent'
                  }}
                >
                  01
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-500">
                  {'//'} ACT I: THE CONTEXT
                </span>
              </div>
              <p className="text-xl md:text-2xl text-neutral-200 font-light leading-relaxed">
                {show.story[0]}
              </p>
            </div>

            <div className="lg:col-span-4 border border-neutral-800 bg-neutral-950 p-6 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 block border-b border-neutral-800 pb-3">
                ARCHIVE CLASSIFICATION
              </span>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">DOSSIER ID:</span>
                  <span className="text-white font-bold">{show.dossierCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">DATE LOGGED:</span>
                  <span className="text-white">{show.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">ROLE / BILLING:</span>
                  <span className="text-red-500 font-bold uppercase">{show.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">SCALE / STATUS:</span>
                  <span className="text-white text-right">{show.attendees}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ACT II: Asymmetrically Shifted Right (Cols 5-12) + Secondary Visual / Billing Matrix on Left (Cols 1-4) */}
        {show.story[1] && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 4 Cols: Secondary Poster Frame or Lineup Matrix */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              {show.media.length > 1 && secondaryMedia.type === 'image' && secondaryMedia.src ? (
                <div className="border border-neutral-800 bg-neutral-950 overflow-hidden">
                  <div className="px-3 py-2 border-b border-neutral-800 font-mono text-[10px] uppercase tracking-widest text-red-500 flex justify-between">
                    <span>{secondaryMedia.tag}</span>
                    <span>ARTIFACT 02</span>
                  </div>
                  <div className="relative aspect-[4/4] w-full bg-black">
                    <Image
                      src={secondaryMedia.src}
                      alt={secondaryMedia.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="p-3 border-t border-neutral-800 font-mono text-[11px] text-neutral-400">
                    {secondaryMedia.caption}
                  </div>
                </div>
              ) : (
                <div className="border border-neutral-800 bg-neutral-950 p-6 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-red-500 border-b border-neutral-800 pb-3">
                    <Users size={15} />
                    <span>STAGE BILLING {'//'} LINEUP</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {show.lineup.map((artist, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1.5 font-mono text-xs uppercase border ${
                          artist.toLowerCase().includes('loud silence')
                            ? 'border-red-600 bg-red-600 text-white font-bold'
                            : 'border-neutral-800 bg-black text-neutral-300'
                        }`}
                      >
                        {artist}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right 8 Cols: Act II Narrative */}
            <div className="lg:col-span-8 order-1 lg:order-2 relative border-l-2 border-neutral-700 pl-6 md:pl-10 py-2">
              <div className="flex items-baseline gap-4 mb-4">
                <span
                  className="font-oswald text-5xl md:text-6xl font-bold leading-none"
                  style={{
                    WebkitTextStroke: '1px rgba(255,255,255,0.5)',
                    color: 'transparent'
                  }}
                >
                  02
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-500">
                  {'//'} ACT II: INSIDE THE ROOM
                </span>
              </div>
              <p className="text-xl md:text-2xl text-neutral-200 font-light leading-relaxed">
                {show.story[1]}
              </p>
            </div>
          </div>
        )}

        {/* THOUGHT-PROVOKING MID-STORY "PRIMARY SOURCE" PERFORATED TICKET INTERRUPTION */}
        {primarySource && (
          <div className="relative border-2 border-red-600 bg-gradient-to-r from-red-950/30 via-black to-black p-8 md:p-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-red-500">
                  <ShieldCheck size={15} />
                  <span>PRIMARY ARCHIVE DISPATCH {'//'} {primarySource.publication}</span>
                </span>
                <h3 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">
                  VERIFY THIS MILESTONE DIRECTLY AT THE SOURCE
                </h3>
                {primarySource.snippet && (
                  <p className="font-mono text-xs text-neutral-300 leading-relaxed">
                    {primarySource.snippet}
                  </p>
                )}
              </div>

              <a
                href={primarySource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-red-600 hover:bg-white text-white hover:text-black font-oswald text-lg uppercase font-bold tracking-wider px-8 py-4 transition-all shrink-0"
              >
                <span>{primarySource.label}</span>
                <ArrowUpRight
                  size={20}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        )}

        {/* ACT III: Climax Narrative (Cols 1-7) + Full Lineup & Collaborators Matrix (Cols 8-12) */}
        {show.story[2] && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 relative border-l-2 border-red-600 pl-6 md:pl-10 py-2">
              <div className="flex items-baseline gap-4 mb-4">
                <span
                  className="font-oswald text-5xl md:text-6xl font-bold leading-none"
                  style={{
                    WebkitTextStroke: '1px #dc2626',
                    color: 'transparent'
                  }}
                >
                  03
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-500">
                  {'//'} ACT III: CULTURAL FOOTPRINT
                </span>
              </div>
              <p className="text-xl md:text-2xl text-neutral-200 font-light leading-relaxed">
                {show.story[2]}
              </p>
            </div>

            <div className="lg:col-span-5 border border-neutral-800 bg-neutral-950 p-6 md:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white">
                  <Users size={15} className="text-red-600" />
                  <span>Full Billing {'//'} Collaborators</span>
                </div>
                <span className="font-mono text-[11px] text-neutral-500">
                  {show.lineup.length} CREDITS
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {show.lineup.map((artist, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 font-mono text-xs uppercase border ${
                      artist.toLowerCase().includes('loud silence')
                        ? 'border-red-600 bg-red-600/15 text-white font-bold'
                        : 'border-neutral-800 bg-black text-neutral-300'
                    }`}
                  >
                    {artist}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-900 flex items-center justify-between font-mono text-xs">
                <span className="text-neutral-400 flex items-center gap-2">
                  <Radio size={14} className="text-red-600" />
                  Booking & Press Inquiries
                </span>
                <Link
                  href="/contact"
                  className="text-white hover:text-red-500 underline underline-offset-4 uppercase transition-colors"
                >
                  Contact Management →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 6: VISUAL CONTACT SHEET (If show has multiple posters/photos) */}
        {show.media.length > 1 && (
          <div className="pt-8 border-t border-neutral-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 block mb-1">
                  {'//'} VISUAL EVIDENCE VAULT
                </span>
                <h3 className="font-oswald text-3xl font-bold uppercase">
                  EVENT POSTERS & ARCHIVE FRAMES ({show.media.length})
                </h3>
              </div>
              <span className="font-mono text-xs uppercase text-neutral-500 hidden sm:inline">
                CLICK ANY FRAME TO INSPECT IN HERO STAGE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {show.media.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveMediaIndex(idx);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`group text-left border transition-all cursor-pointer overflow-hidden bg-neutral-950 ${
                    activeMediaIndex === idx
                      ? 'border-red-600 ring-1 ring-red-600'
                      : 'border-neutral-800 hover:border-neutral-600'
                  }`}
                >
                  <div className="px-3 py-1.5 border-b border-neutral-800 font-mono text-[10px] uppercase tracking-widest flex justify-between">
                    <span className="text-red-500">0{idx + 1}</span>
                    <span className="text-neutral-400 truncate max-w-[120px]">{item.tag}</span>
                  </div>
                  {item.type === 'image' && item.src ? (
                    <div className="relative aspect-square w-full bg-black overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.caption}
                        fill
                        sizes="(max-width: 768px) 50vw, 20vw"
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-square w-full bg-black p-4 flex items-center justify-center font-oswald text-xl uppercase text-neutral-500 text-center">
                      {item.tag}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 7: CHRONOLOGICAL DOSSIER SWITCHER (PREV / NEXT SHOW) */}
      <nav
        aria-label="Chronological Dossier Navigation"
        className="border-t border-neutral-800 bg-neutral-950"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-800">
          {prevShow ? (
            <Link
              href={`/shows/${prevShow.slug}`}
              className="group p-8 md:p-12 flex flex-col justify-between hover:bg-neutral-900/50 transition-colors"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 group-hover:text-red-500 flex items-center gap-2 mb-4 transition-colors">
                <ArrowLeft size={14} />
                <span>Newer Dossier {'//'} {prevShow.date}</span>
              </span>
              <div>
                <h4 className="font-oswald text-2xl md:text-4xl font-bold uppercase text-white group-hover:text-red-500 transition-colors">
                  {prevShow.title}
                </h4>
                <p className="font-mono text-xs text-neutral-400 mt-1 uppercase">
                  {prevShow.location}
                </p>
              </div>
            </Link>
          ) : (
            <div className="p-8 md:p-12 flex flex-col justify-center text-neutral-600 font-mono text-xs uppercase tracking-widest">
              {'//'} LATEST ARCHIVED APPEARANCE (TOP OF TIMELINE)
            </div>
          )}

          {nextShow ? (
            <Link
              href={`/shows/${nextShow.slug}`}
              className="group p-8 md:p-12 flex flex-col justify-between items-start md:items-end text-left md:text-right hover:bg-neutral-900/50 transition-colors"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 group-hover:text-red-500 flex items-center gap-2 mb-4 transition-colors">
                <span>Earlier Dossier {'//'} {nextShow.date}</span>
                <ArrowRight size={14} />
              </span>
              <div>
                <h4 className="font-oswald text-2xl md:text-4xl font-bold uppercase text-white group-hover:text-red-500 transition-colors">
                  {nextShow.title}
                </h4>
                <p className="font-mono text-xs text-neutral-400 mt-1 uppercase">
                  {nextShow.location}
                </p>
              </div>
            </Link>
          ) : (
            <div className="p-8 md:p-12 flex flex-col justify-center items-end text-neutral-600 font-mono text-xs uppercase tracking-widest">
              {'//'} ORIGIN ARCHIVE (START OF TIMELINE)
            </div>
          )}
        </div>
      </nav>
    </article>
  );
}
