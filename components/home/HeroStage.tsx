"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import {
  HERO_READY_EVENT,
  isVeilLifted,
  prefersReducedMotion,
  VEIL_LIFT_EVENT,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Walton Family Foundation-style hero:
 *  - Photos sit ON TOP of the giant letterforms (z-20), text below (z-10)
 *  - Center image is compact (not dominating the middle)
 *  - Photos are arranged left-to-right
 *  - Entry: text lines clip-reveal up -> photos pop/scale into resting positions
 *  - Scroll: as user scrolls down, photos SLOWLY SHRINK (scale: 1 -> 0) in a sequential left-to-right wave and disappear
 *  - Headline text stays pinned, then scales down (1 -> 0.78) and fades out
 *  - Pinned with pinSpacing: true for a dedicated, smooth scroll window
 */

interface HeroPhoto {
  src: string;
  alt: string;
  style: React.CSSProperties;
  aspect: string;
  depth: number;
  driftX: number;
  driftY: number;
}

// Ordered strictly left-to-right across the viewport
const HERO_PHOTOS: HeroPhoto[] = [
  // 0. Far-left thumbnail: Nadaan
  {
    src: "/images/music/nadaan.jpg",
    alt: "Nadaan",
    style: {
      left: "calc(50% - 44vw)",
      top: "calc(50% + 15vh)",
      width: "clamp(75px, 8vw, 115px)",
    },
    aspect: "1/1",
    depth: 0.85,
    driftX: -8,
    driftY: 6,
  },
  // 1. Mid-left upper venue: The Humming Tree
  {
    src: "/images/shows/luru-humming-tree.jpg",
    alt: "The Humming Tree live",
    style: {
      left: "calc(50% - 38vw)",
      top: "calc(50% - 15vh)",
      width: "clamp(120px, 13.5vw, 200px)",
    },
    aspect: "4/3",
    depth: 1.25,
    driftX: -6,
    driftY: -4,
  },
  // 2. Left-center album art: Show Me To The World
  {
    src: "/images/music/show-me-to-the-world.jpg",
    alt: "Show Me To The World",
    style: {
      left: "calc(50% - 24vw)",
      top: "calc(50% + 2vh)",
      width: "clamp(115px, 13vw, 185px)",
    },
    aspect: "1/1",
    depth: 1.15,
    driftX: -4,
    driftY: 4,
  },
  // 3. CENTER PORTRAIT (Compact, elegant, NOT dominating the middle)
  {
    src: "/images/loud-silence.jpg",
    alt: "Loud Silence portrait",
    style: {
      left: "calc(50% - 6.5vw)",
      top: "calc(50% - 9vh)",
      width: "clamp(105px, 11.5vw, 170px)",
    },
    aspect: "4/5",
    depth: 1.0,
    driftX: 0,
    driftY: 4,
  },
  // 4. Right-center: Writer's Block
  {
    src: "/images/music/writers-block.jpg",
    alt: "Writer's Block",
    style: {
      left: "calc(50% + 10vw)",
      top: "calc(50% + 10vh)",
      width: "clamp(110px, 12vw, 175px)",
    },
    aspect: "1/1",
    depth: 1.05,
    driftX: 4,
    driftY: 5,
  },
  // 5. Mid-right live stage portrait
  {
    src: "/images/silence.webp",
    alt: "Loud Silence live stage",
    style: {
      left: "calc(50% + 18vw)",
      top: "calc(50% - 11vh)",
      width: "clamp(120px, 13.5vw, 195px)",
    },
    aspect: "3/4",
    depth: 1.2,
    driftX: 6,
    driftY: -4,
  },
  // 6. Far-right upper thumbnail: #BBQ1 Battle League
  {
    src: "/images/shows/bbq1-loud-silence.webp",
    alt: "#BBQ1 Battle League",
    style: {
      left: "calc(50% + 32vw)",
      top: "calc(50% - 23vh)",
      width: "clamp(75px, 8vw, 120px)",
    },
    aspect: "4/3",
    depth: 0.8,
    driftX: 8,
    driftY: -6,
  },
];

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollHeadlineRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(
      () => window.dispatchEvent(new CustomEvent(HERO_READY_EVENT)),
      100
    );
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollHeadline = scrollHeadlineRef.current;
    if (!section || !scrollHeadline) return;

    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    const tiles = tileRefs.current.filter(Boolean) as HTMLDivElement[];

    if (prefersReducedMotion()) {
      gsap.set(lines, { yPercent: 0, rotation: 0, opacity: 1 });
      tiles.forEach((t) => gsap.set(t, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 }));
      return;
    }

    let onVeilLift: (() => void) | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      // ── Initial hidden state ────────────────────────────────────────────
      gsap.set(lines, {
        yPercent: 120,
        rotation: 4,
        opacity: 0,
        filter: "blur(6px)",
        transformOrigin: "0% 100%",
      });
      tiles.forEach((tile) => {
        gsap.set(tile, {
          scale: 0,
          opacity: 0,
          rotation: 0,
          transformOrigin: "50% 50%",
        });
      });

      // ── Entry (gated on veil lift) ──────────────────────────────────────
      const entryTl = gsap.timeline({ paused: true });

      // 1. Slow, deliberate line-by-line editorial reveal
      entryTl.to(lines, {
        yPercent: 0,
        rotation: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.24,
        duration: 0.95,
        ease: "power4.out",
      });

      // 2. Photos pop/scale into place as headline finishes revealing
      entryTl.to(
        tiles,
        {
          scale: 1,
          opacity: 1,
          stagger: {
            each: 0.1,
            from: "center",
          },
          duration: 0.85,
          ease: "back.out(1.25)",
        },
        0.75
      );

      if (isVeilLifted()) {
        entryTl.play();
      } else {
        onVeilLift = () => entryTl.play();
        window.addEventListener(VEIL_LIFT_EVENT, onVeilLift, { once: true });
      }

      // ── Natural Scroll Animation (Walton Sequential Shrink & Disappear) ──
      // Runs seamlessly as the user scrolls down, without blocking or getting stuck.
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // Sequential left-to-right photo shrink (scale: 1 -> 0)
      tiles.forEach((tile, idx) => {
        const p = HERO_PHOTOS[idx];
        if (!p) return;
        const startTime = 0.08 * idx;

        scrollTl
          .to(
            tile,
            {
              scale: 0,
              x: `+=${p.driftX}`,
              y: `+=${p.driftY}`,
              duration: 0.35,
              ease: "power2.inOut",
              immediateRender: false,
            },
            startTime
          )
          .to(
            tile,
            {
              opacity: 0,
              duration: 0.08,
              ease: "power1.in",
              immediateRender: false,
            },
            startTime + 0.28
          );
      });

      // Smooth headline parallax (does NOT rush away or vanish abruptly)
      scrollTl.to(
        scrollHeadline,
        {
          y: -50,
          scale: 0.94,
          duration: 0.8,
          ease: "none",
          immediateRender: false,
        },
        0.1
      );

      // ── Gentle cursor parallax on tiles (desktop fine pointer) ──────────
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const quickTiles = tiles.map((tile, idx) => {
          const depth = HERO_PHOTOS[idx]?.depth ?? 1;
          return {
            qx: gsap.quickTo(tile, "x", { duration: 1.1, ease: "power3.out" }),
            qy: gsap.quickTo(tile, "y", { duration: 1.1, ease: "power3.out" }),
            factor: depth * 14,
          };
        });

        onPointerMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          quickTiles.forEach(({ qx, qy, factor }) => {
            qx(-nx * factor);
            qy(-ny * factor);
          });
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      }
    }, section);

    return () => {
      if (onVeilLift) window.removeEventListener(VEIL_LIFT_EVENT, onVeilLift);
      if (onPointerMove) window.removeEventListener("pointermove", onPointerMove);
      ctx.revert();
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      data-tone="home"
      className="relative flex h-[100svh] min-h-[680px] w-full flex-col items-center justify-center overflow-hidden px-6"
    >
      <audio
        ref={audioRef}
        src={ARTIST_PROFILE.audioPreview.src}
        preload="none"
        onEnded={() => setIsPlaying(false)}
      />

      {/*
        ── Giant 4-line Editorial Serif Headline (z-10, underneath photos) ───
      */}
      <div
        ref={scrollHeadlineRef}
        className="relative z-10 flex flex-col items-center text-center will-change-transform"
      >
        <h1 className="flex flex-col items-center text-[#f3efe7] select-none">
          <span className="overflow-clip block">
            <span
              ref={(el) => { lineRefs.current[0] = el; }}
              className="block font-editorial text-[clamp(4.2rem,13vw,11.5rem)] font-normal uppercase leading-[0.86] tracking-[-0.03em]"
            >
              WHERE
            </span>
          </span>

          <span className="overflow-clip block -my-1 md:-my-2">
            <span
              ref={(el) => { lineRefs.current[1] = el; }}
              className="block font-editorial italic text-[clamp(4.2rem,13vw,11.5rem)] font-normal leading-[0.86] tracking-[-0.02em] text-[var(--theme-accent)]"
            >
              silence
            </span>
          </span>

          <span className="overflow-clip block">
            <span
              ref={(el) => { lineRefs.current[2] = el; }}
              className="block font-editorial text-[clamp(4.2rem,13vw,11.5rem)] font-normal uppercase leading-[0.86] tracking-[-0.03em]"
            >
              BECOMES
            </span>
          </span>

          <span className="overflow-clip block">
            <span
              ref={(el) => { lineRefs.current[3] = el; }}
              className="block font-editorial text-[clamp(4.2rem,13vw,11.5rem)] font-normal uppercase leading-[0.86] tracking-[-0.03em]"
            >
              SOUND
            </span>
          </span>
        </h1>
      </div>

      {/*
        ── Photos (z-20, ON TOP of the letterforms) ─────────────────────────
        Photos are arranged left-to-right across the letterforms.
        On scroll, they sequentially shrink down (scale: 1 -> 0) and disappear.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {HERO_PHOTOS.map((photo, idx) => (
          <div
            key={photo.src}
            ref={(el) => { tileRefs.current[idx] = el; }}
            className="absolute will-change-transform"
            style={{
              ...photo.style,
              aspectRatio: photo.aspect,
              opacity: 0,
            }}
          >
            <div
              className={`relative h-full w-full overflow-hidden ${
                idx === 0 || idx === 6 ? "rounded-sm" : "rounded-md"
              } shadow-[0_16px_48px_rgba(0,0,0,0.7)]`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1200px) 250px, 350px"
                className="object-cover object-top"
                priority={idx < 4}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Floating Audio Pill & On-Field CTA (z-30) */}
      <div className="pointer-events-auto absolute bottom-12 right-6 md:right-12 z-30 flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-2.5 rounded-full bg-[#0b0a0f]/80 px-3.5 py-2 backdrop-blur-md border border-white/10">
          <button
            type="button"
            onClick={toggleAudio}
            data-cursor="interactive"
            aria-label={isPlaying ? "Pause Writer's Block" : "Play Writer's Block"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white transition-colors hover:bg-white hover:text-black"
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3efe7]/85 pr-1">
            {isPlaying ? "Playing" : "Writer's Block"}
          </span>
        </div>
        <Link
          href="/on-field"
          data-cursor="interactive"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-accent)] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black"
        >
          <span>Enter On-Field Catalog</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </section>
  );
}
