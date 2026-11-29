'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { showsData, type ShowDossier } from '@/data/shows';

type EraKey = 'ALL' | '2026' | '2022_24' | '2021' | '2019_20';

const eraOptions: { key: EraKey; label: string }[] = [
  { key: 'ALL', label: `All (${showsData.length})` },
  { key: '2026', label: '2026' },
  { key: '2022_24', label: '2022–24' },
  { key: '2021', label: '2021' },
  { key: '2019_20', label: '2019–20' },
];

const heroPillars = ['HEADLINES', 'BATTLES', 'FESTIVALS', 'CYPHERS'];

const spotlightSlugs = [
  'bbq1-battle-league-karnataka',
  'the-humming-tree-luru-finale',
  'max-urban-wanandaf-rap-hunt',
];

const posterGraphicSlugs = new Set([
  'bbq1-battle-league-karnataka',
  'the-humming-tree-luru-finale',
  'meter-down-vol-one',
]);

const getImageFitClass = (slug: string) => {
  if (slug === 'max-urban-wanandaf-rap-hunt') return 'object-contain p-4 bg-black';
  if (posterGraphicSlugs.has(slug)) return 'object-cover object-center';
  return 'object-cover object-top';
};

const matchesEra = (code: string, era: EraKey) => {
  if (era === 'ALL') return true;
  if (era === '2026') return code.startsWith('LS-2026');
  if (era === '2022_24') {
    return (
      code.startsWith('LS-2024') ||
      code.startsWith('LS-2023') ||
      code.startsWith('LS-2022')
    );
  }
  if (era === '2021') return code.startsWith('LS-2021');
  if (era === '2019_20') {
    return code.startsWith('LS-2020') || code.startsWith('LS-2019');
  }
  return true;
};

export default function PerformanceGrid() {
  const [activeEra, setActiveEra] = useState<EraKey>('ALL');

  const spotlightShows = useMemo(
    () =>
      spotlightSlugs
        .map((slug) => showsData.find((s) => s.slug === slug))
        .filter((s): s is ShowDossier => Boolean(s)),
    []
  );

  // Separate shows with unique flyers/photos from historic text-backed credits without duplicating images
  const { visualShows, ledgerShows } = useMemo(() => {
    const filtered = showsData.filter((show) =>
      matchesEra(show.dossierCode, activeEra)
    );
    const spotlightSet = new Set(spotlightSlugs);
    const seenSrcs = new Set<string>(['/Loud_silence.jpg']);
    const visuals: { show: ShowDossier; poster: string }[] = [];
    const ledger: ShowDossier[] = [];

    for (const show of filtered) {
      // Avoid repeating Featured Stage poster artwork right below in the default All view
      if (activeEra === 'ALL' && spotlightSet.has(show.slug)) {
        ledger.push(show);
        continue;
      }
      const uniqueImg = show.media.find(
        (m) => m.type === 'image' && m.src && !seenSrcs.has(m.src)
      )?.src;
      if (uniqueImg) {
        seenSrcs.add(uniqueImg);
        visuals.push({ show, poster: uniqueImg });
      } else {
        ledger.push(show);
      }
    }

    return { visualShows: visuals, ledgerShows: ledger };
  }, [activeEra]);

  return (
    <div id="shows" className="bg-black text-white">
      {/* =====================================================================
          SECTION 1: PLAIN BLACK STAGE HERO (Matches Homepage Hero Canvas)
         ===================================================================== */}
      <section className="px-4 md:px-8 pt-24 pb-12 md:pt-28 md:pb-16 overflow-x-clip">
        <div className="w-full max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-center gap-4 mb-6"
          >
            <span className="font-oswald text-lg md:text-xl text-neutral-400 tracking-widest uppercase">
              Verified Live Stage Archive — {showsData.length} Milestones
            </span>
            <motion.div
              className="h-[1px] flex-grow bg-neutral-800"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            />
          </motion.div>

          <div className="flex flex-wrap gap-x-6 gap-y-1 leading-none">
            {heroPillars.map((pillar, index) => (
              <motion.span
                key={pillar}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className={`font-oswald text-5xl sm:text-7xl md:text-8xl lg:text-[7.25rem] font-bold uppercase tracking-tighter ${
                  index % 2 === 0 ? 'text-white' : 'text-neutral-800'
                }`}
              >
                {pillar}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="max-w-lg text-neutral-400 text-base md:text-lg leading-relaxed"
            >
              Every battle league showcase, headline set, festival bill, and hip-hop panel from 2019 to 2026—with the story behind each room.
            </motion.p>

            <motion.a
              href="#featured-stages"
              aria-label="Scroll to Featured Stages"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="text-red-600 hover:text-white transition-colors self-end sm:self-center"
            >
              <ArrowDown size={28} />
            </motion.a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: NARROW & TALLER STORYTELLING SPOTLIGHTS (Decluttered)
         ===================================================================== */}
      <section
        id="featured-stages"
        className="py-16 md:py-20 border-t border-white/[0.08] px-4 md:px-8 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-600 block mb-1.5">
                Spotlight Chapters • 2026
              </span>
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tighter leading-none">
                Featured <span className="text-neutral-800">Stages</span>
              </h2>
            </div>

            <a
              href="#stage-chronicle"
              className="px-5 py-2 rounded-full bg-neutral-900 hover:bg-white text-neutral-200 hover:text-black border border-white/10 font-oswald text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
            >
              <span>Follow Full Journey</span>
              <ArrowDown size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {spotlightShows.map((show, idx) => {
              const mediaItem =
                show.media.find((m) => m.type === 'image' && m.src) || show.media[0];
              const poster = mediaItem?.type === 'image' ? mediaItem.src : undefined;

              return (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={`/shows/${show.slug}`}
                    className="group h-full flex flex-col rounded-3xl bg-neutral-950 border border-white/10 hover:border-red-600/50 p-4 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                  >
                    {/* Compact Image Header */}
                    <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-black shrink-0">
                      {poster && (
                        <Image
                          src={poster}
                          alt={show.title}
                          fill
                          priority={idx < 3}
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, 310px"
                          className={`${getImageFitClass(show.slug)} opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500`}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-widest text-neutral-200">
                        {show.date}
                      </span>
                    </div>

                    {/* Clean Taller Story Body (3 Signals Only) */}
                    <div className="flex-1 flex flex-col justify-between pt-5 px-1 pb-1 gap-6">
                      <div className="space-y-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-500 block">
                          {show.type} • {show.location}
                        </span>

                        <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors leading-[1.08]">
                          {show.title}
                        </h3>

                        <p className="text-[13px] text-neutral-400 leading-relaxed line-clamp-5">
                          {show.story[0] || show.subtitle}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
                        <span className="font-oswald text-xs uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">
                          Read Stage Dossier
                        </span>
                        <span className="h-8 w-8 rounded-full bg-neutral-900 group-hover:bg-red-600 text-neutral-300 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CONSOLIDATED ORIGIN NARRATIVE + CLEAN JOURNEY ARCHIVE
         ===================================================================== */}
      <section
        id="stage-chronicle"
        className="pt-20 pb-24 border-t border-white/[0.08] px-4 md:px-8 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto">
          {/* Open Origin / Seal / Evolution Trio */}
          <div className="pb-16 mb-16 border-b border-white/[0.08]">
            <h2 className="font-oswald text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white mb-12">
              STAGES{' '}
              <span className="font-extralight italic text-neutral-500">THAT</span>{' '}
              <span className="text-red-600">CARVED</span>{' '}
              <span className="font-extralight italic text-neutral-500">A</span>{' '}
              CULTURE <span className="text-neutral-700">LIVE.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-4 space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-red-500 block">
                  01 {'//'} THE ORIGIN (2019–20)
                </span>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Before headline clubs, Loud Silence cut his teeth opening 5,000+ Bengaluru amphitheatre and mall stages for Chris Gayle, DIVINE, and Ayushmann Khurrana—before winning Red Bull Spotlight Bengaluru.
                </p>
              </div>

              <div className="md:col-span-4 flex items-center justify-center">
                <div className="relative h-48 w-48 flex items-center justify-center">
                  <motion.svg
                    viewBox="0 0 220 220"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <path
                        id="showsStampPath"
                        d="M 110, 110 m -84, 0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
                      />
                    </defs>
                    <text className="fill-neutral-500 font-mono text-[10px] uppercase tracking-[0.26em]">
                      <textPath href="#showsStampPath" startOffset="0%">
                        080 LIVE ARCHIVE • BANGALORE STAGES • 2019–2026 •
                      </textPath>
                    </text>
                  </motion.svg>

                  <div className="relative h-28 w-28 rounded-full overflow-hidden border-2 border-red-600 bg-black">
                    <Image
                      src="/shows/luru-humming-tree.jpg"
                      alt="Loud Silence performing live in Bengaluru"
                      fill
                      loading="eager"
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 space-y-2.5 md:text-right">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-red-500 block">
                  02 {'//'} THE EVOLUTION (2021–26)
                </span>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  From co-headlining Indiranagar Social and leading Tower of Babel cyphers across five languages with Raftaar’s acclaim to judging battle leagues and closing LURU’s Humming Tree finale.
                </p>
              </div>
            </div>
          </div>

          {/* FOLLOW THE LIVE JOURNEY — Single Clean Filter + Flyers Grid + Stage Ledger */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-red-600 block mb-2">
                  {'//'} STAGE ARCHIVE &amp; SETLIST LEDGER
                </span>
                <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-none">
                  FOLLOW{' '}
                  <span className="font-extralight italic text-neutral-400">
                    THE LIVE
                  </span>{' '}
                  <span className="text-red-600">JOURNEY</span>
                </h2>
              </div>

              <div className="inline-flex flex-wrap gap-1 bg-neutral-900/90 p-1.5 rounded-full self-start md:self-auto shrink-0">
                {eraOptions.map((opt) => {
                  const isActive = activeEra === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setActiveEra(opt.key)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="shows-era-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-red-600"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeEra}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-20"
              >
                {/* Part A: Unique Photographed Shows Grid (Aligned, Clean 3-Signal Cards) */}
                {visualShows.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-x-8 gap-y-12 ${
                      visualShows.length <= 2 || visualShows.length === 4
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {visualShows.map(({ show, poster }) => {
                      const storyHook =
                        show.pullQuote?.text || show.story[0] || show.subtitle;

                      return (
                        <Link
                          key={show.id}
                          href={`/shows/${show.slug}`}
                          className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-xl"
                        >
                          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-neutral-950">
                            <Image
                              src={poster}
                              alt={show.title}
                              fill
                              loading="eager"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 46vw, 360px"
                              className={`${getImageFitClass(
                                show.slug
                              )} md:grayscale md:contrast-[1.12] md:group-hover:grayscale-0 md:group-hover:contrast-100 group-hover:scale-105 transition-all duration-500`}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                            />
                            <span className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-black/75 group-hover:bg-red-600 text-neutral-300 group-hover:text-white flex items-center justify-center transition-colors">
                              <ArrowUpRight size={15} />
                            </span>
                          </div>

                          <div className="pt-4 space-y-1.5">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block">
                              <span className="text-red-500">{show.date}</span> • {show.location}
                            </span>

                            <h3 className="font-oswald text-2xl font-bold uppercase tracking-tight text-white group-hover:text-red-500 transition-colors leading-tight">
                              {show.title}
                            </h3>

                            <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed line-clamp-2">
                              {storyHook}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {/* Part B: Clean Borderless Stage & Support Ledger (Matching RibbitServices Rhythm) */}
                {ledgerShows.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                        Tour Dates, Opening Bills &amp; Festivals
                      </span>
                      <span className="font-mono text-[11px] text-neutral-600">
                        {ledgerShows.length} {ledgerShows.length === 1 ? 'Entry' : 'Entries'}
                      </span>
                    </div>

                    <div className="divide-y divide-white/[0.07]">
                      {ledgerShows.map((show) => (
                        <Link
                          key={show.id}
                          href={`/shows/${show.slug}`}
                          className="group py-5 px-2 -mx-2 rounded-xl flex flex-col md:flex-row md:items-center gap-3 md:gap-8 hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                          <div className="md:w-36 shrink-0 flex items-center gap-3 md:block">
                            <span className="font-mono text-xs text-red-500 uppercase tracking-wider block">
                              {show.date}
                            </span>
                            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
                              {show.type}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-red-500 transition-colors leading-none">
                              {show.title}
                            </h3>
                            <p className="text-xs text-neutral-400 mt-1.5 line-clamp-1">
                              {show.subtitle}
                            </p>
                          </div>

                          <div className="md:w-64 shrink-0 md:text-right">
                            <span className="text-xs text-neutral-300 block truncate">
                              {show.location}
                            </span>
                            <span className="font-mono text-[11px] text-neutral-500 block truncate">
                              {show.highlights[0]?.value || show.attendees}
                            </span>
                          </div>

                          <div className="hidden md:flex items-center justify-end shrink-0">
                            <ArrowUpRight
                              size={18}
                              className="text-neutral-600 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                            />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal Stage Inquiry Footer Link */}
          <div className="mt-20 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-600 block mb-1">
                2026 Bookings Open
              </span>
              <p className="font-oswald text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight">
                Headline Sets, Festivals &amp; Judging
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-red-600 text-black hover:text-white font-oswald text-sm font-bold uppercase tracking-wider transition-colors self-start sm:self-auto shrink-0"
            >
              <span>Inquire For Stage</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
