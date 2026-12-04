"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Play, X, Disc3, MapPin, Users } from "lucide-react";
import { DotReveal } from "@/components/core/DotReveal";
import { RevealGroup } from "@/components/core/RevealGroup";
import {
  CAREER_STATS,
  SHOW_DOSSIERS,
  TRACK_CATALOG,
  type ShowType,
  type TrackRelease,
} from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const RECORD_FILTERS: ("All" | TrackRelease["recordType"])[] = [
  "All",
  "Latest Single",
  "Lead Single",
  "Collaboration",
  "Cypher Anthem",
];

const SHOW_FILTERS: ("All" | ShowType)[] = [
  "All",
  "Headline",
  "Festival",
  "Finalist",
  "Judge",
  "Panelist",
  "Battle League",
  "Support",
];

function parseStatNumeric(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: raw };
  return { num: parseInt(match[1], 10), suffix: match[2] ?? "" };
}

export function CareerStatsAndCatalog() {
  const statsRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeTab, setActiveTab] = useState<"tracks" | "shows">("tracks");
  const [recordFilter, setRecordFilter] = useState<"All" | TrackRelease["recordType"]>("All");
  const [showFilter, setShowFilter] = useState<"All" | ShowType>("All");
  const [playingTrack, setPlayingTrack] = useState<TrackRelease | null>(null);

  useEffect(() => {
    const container = statsRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      CAREER_STATS.forEach((stat, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const { num, suffix } = parseStatNumeric(stat.value);

        if (reduced || num <= 0) {
          el.textContent = stat.value;
          return;
        }

        const proxy = { v: 0 };
        el.textContent = `0${suffix}`;

        gsap.to(proxy, {
          v: num,
          duration: 1.6,
          delay: 0.08 * idx,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${Math.round(proxy.v)}${suffix}`;
          },
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const filteredTracks = useMemo(
    () =>
      recordFilter === "All"
        ? TRACK_CATALOG
        : TRACK_CATALOG.filter((t) => t.recordType === recordFilter),
    [recordFilter]
  );

  const filteredShows = useMemo(
    () =>
      showFilter === "All"
        ? SHOW_DOSSIERS
        : SHOW_DOSSIERS.filter((s) => s.type === showFilter),
    [showFilter]
  );

  return (
    <section
      data-tone="purple"
      data-section="on-field-stats-catalog"
      className="relative px-6 py-24 md:px-14 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Career Stat Counters */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]">
              Career Telemetry · 2014–2026
            </p>
            <DotReveal
              as="h2"
              className="mt-2 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[var(--theme-fg)]"
            >
              BY THE NUMBERS
            </DotReveal>
          </div>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 border-y border-[var(--theme-border)] md:grid-cols-3 lg:grid-cols-6"
        >
          {CAREER_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between border-b border-[var(--theme-border)] py-6 pr-4 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
            >
              <span
                ref={(el) => {
                  counterRefs.current[idx] = el;
                }}
                className="font-display text-3xl font-extrabold text-[var(--theme-accent)] md:text-4xl"
              >
                {stat.value}
              </span>
              <div className="mt-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--theme-fg)]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--theme-muted)]">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Catalog & Show Dossiers Switcher */}
        <div className="mt-24">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[var(--theme-border)] pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]">
                Discography & Live Stage Archive
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[var(--theme-fg)] md:text-4xl">
                {activeTab === "tracks"
                  ? `12 Spotify Releases`
                  : `19 Live Show Dossiers`}
              </h3>
            </div>

            <div className="flex rounded-full border border-[var(--theme-border)] bg-black/25 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("tracks")}
                className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                  activeTab === "tracks"
                    ? "bg-[var(--theme-accent)] font-bold text-[#0b0a0f]"
                    : "text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                }`}
              >
                Catalog ({TRACK_CATALOG.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("shows")}
                className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                  activeTab === "shows"
                    ? "bg-[var(--theme-accent)] font-bold text-[#0b0a0f]"
                    : "text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                }`}
              >
                Live Shows ({SHOW_DOSSIERS.length})
              </button>
            </div>
          </div>

          {activeTab === "tracks" ? (
            <div className="mt-8">
              <div className="mb-8 flex flex-wrap gap-2">
                {RECORD_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setRecordFilter(f)}
                    className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      recordFilter === f
                        ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-[#0b0a0f] font-semibold"
                        : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)] hover:text-[var(--theme-fg)]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <RevealGroup className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredTracks.map((track) => (
                  <article
                    key={track.id}
                    className="group flex flex-col justify-between border-t border-[var(--theme-border)] pt-5 transition-colors hover:border-[var(--theme-accent)]"
                  >
                    <div>
                      <div className="flex items-start gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10">
                          <Image
                            src={track.cover}
                            alt={track.title}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--theme-accent)]">
                            {track.recordType} · {track.year}
                          </span>
                          <h4 className="mt-1 truncate font-display text-lg font-bold text-[var(--theme-fg)]">
                            {track.title}
                          </h4>
                          <p className="truncate text-xs text-[var(--theme-muted)]">
                            {track.artists}
                          </p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--theme-muted)]">
                            {track.languages} · {track.duration}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--theme-muted)]">
                        {track.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--theme-border)] pt-4">
                      <button
                        type="button"
                        onClick={() => setPlayingTrack(track)}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--theme-fg)] transition-colors hover:text-[var(--theme-accent)]"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Preview Player
                      </button>
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--theme-accent)] hover:underline"
                      >
                        Spotify
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </RevealGroup>
            </div>
          ) : (
            <div className="mt-8">
              <div className="mb-8 flex flex-wrap gap-2">
                {SHOW_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setShowFilter(f)}
                    className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      showFilter === f
                        ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-[#0b0a0f] font-semibold"
                        : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)] hover:text-[var(--theme-fg)]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-[var(--theme-border)] rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]">
                {filteredShows.map((show) => (
                  <div
                    key={show.id}
                    className="grid grid-cols-1 items-center gap-4 p-5 transition-colors hover:bg-white/[0.03] md:grid-cols-12"
                  >
                    <div className="md:col-span-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-[var(--theme-accent)]">
                        {show.dossierCode}
                      </span>
                      <p className="mt-1 font-mono text-[11px] text-[var(--theme-muted)]">
                        {show.date}
                      </p>
                    </div>
                    <div className="md:col-span-4">
                      <h4 className="font-display text-base font-bold text-[var(--theme-fg)]">
                        {show.title}
                      </h4>
                      <p className="text-xs text-[var(--theme-muted)]">
                        {show.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--theme-muted)] md:col-span-3">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--theme-accent)]" />
                      <span>{show.location}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--theme-muted)]">
                        <Users className="h-3.5 w-3.5" />
                        {show.attendees}
                      </span>
                      <span className="rounded-full border border-[var(--theme-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--theme-fg)]">
                        {show.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inline Spotify Embed Modal */}
      {playingTrack && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setPlayingTrack(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#14121b] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[var(--theme-accent)]">
                <Disc3 className="h-4 w-4 animate-spin" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  {playingTrack.title}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close player"
                onClick={() => setPlayingTrack(null)}
                className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              src={playingTrack.spotifyEmbedUrl}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl border-0"
              title={`Spotify player for ${playingTrack.title}`}
            />
          </div>
        </div>
      )}
    </section>
  );
}
