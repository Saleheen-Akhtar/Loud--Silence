"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DotReveal } from "@/components/core/DotReveal";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const MOSAIC_TILES = [
  { src: "/images/music/show-me-to-the-world.jpg", label: "Show Me To The World", href: "/on-field", tag: "On-Field" },
  { src: "/images/shows/luru-humming-tree.jpg", label: "The Humming Tree '26", href: "/journal?item=humming-tree-luru-5", tag: "Journal" },
  { src: "/images/music/nadaan.jpg", label: "Nadaan (Official Video)", href: "/off-field", tag: "Off-Field" },
  { src: "/images/shows/max-urban-rap-hunt.webp", label: "MAX URB_N Rap Hunt", href: "/partnerships", tag: "Partnerships" },
  { src: "/images/music/ashwamedha.jpg", label: "Ashwamedha w/ Gravity", href: "/on-field", tag: "On-Field" },
  { src: "/images/shows/bbq1-loud-silence.webp", label: "#BBQ1 Battle League", href: "/foundation", tag: "Foundation" },
  { src: "/images/music/writers-block.jpg", label: "Writer's Block", href: "/journal?item=writers-block-clinic", tag: "Journal" },
  { src: "/images/shows/wanandaf-court.webp", label: "Wanandaf Street Cypher", href: "/foundation", tag: "Foundation" },
  { src: "/images/music/overdose.jpg", label: "Overdose", href: "/on-field", tag: "On-Field" },
  { src: "/images/shows/luru-issue-05-cover.png", label: "LURU Issue #5", href: "/off-field", tag: "Off-Field" },
  { src: "/images/music/tower-of-babel-2.jpg", label: "Tower of Babel 2.0", href: "/journal?item=tower-of-babel-2", tag: "Journal" },
  { src: "/images/shows/meter-down-vol1.jpg", label: "Meter Down Vol. 1", href: "/on-field", tag: "On-Field" },
  { src: "/images/music/purple-papers.jpg", label: "Purple Papers", href: "/off-field", tag: "Off-Field" },
  { src: "/images/shows/wanandaf-cypher-1.webp", label: "080 Cypher Circle", href: "/foundation", tag: "Foundation" },
  { src: "/images/music/hashtag.jpg", label: "#Hashtag w/ Pasha Bhai", href: "/partnerships", tag: "Partnerships" },
  { src: "/images/shows/bbq1-newstrail.jpg", label: "NewsTrail Feature", href: "/journal?item=bbq1-battle-league", tag: "Journal" },
];

export function WorldMosaic() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = sectionRef.current;
    const grid = gridRef.current;
    if (!sec || !grid) return;

    const ctx = gsap.context(() => {
      const tiles = Array.from(grid.children) as HTMLElement[];
      gsap.fromTo(
        tiles,
        { opacity: 0, y: 28, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.75,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        }
      );

      tiles.forEach((tile, i) => {
        const col = i % 4;
        const offset = col % 2 === 0 ? -6 : 6;
        gsap.fromTo(
          tile,
          { yPercent: offset },
          {
            yPercent: -offset,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, sec);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="tone-dark"
      className="relative py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <DotReveal
            as="h2"
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[#f3efe7]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6.2rem)" } as React.CSSProperties}
          >
            Make Every Verse Count
          </DotReveal>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f3efe7]/65 max-w-xs">
          16 artifacts across releases, cyphers, battle leagues, and brand stages.
        </p>
      </div>

      {/* Edge-to-Edge 16-Tile Editorial Photo Collage with GPU Column Parallax */}
      <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-2 sm:px-4">
        {MOSAIC_TILES.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            data-cursor="interactive"
            className="group relative aspect-square overflow-hidden rounded-xl bg-[#14121b] will-change-transform"
          >
            <Image
              src={tile.src}
              alt={tile.label}
              fill
              sizes="(max-width: 640px) 49vw, 24vw"
              className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/90 via-[#0b0a0f]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--theme-accent)] font-semibold">
                  {tile.tag}
                </span>
                <ArrowUpRight size={14} className="text-[#f3efe7]" />
              </div>
              <span className="font-display text-sm sm:text-base font-bold uppercase text-[#f3efe7] leading-tight">
                {tile.label}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
