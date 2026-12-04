"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { SIGNATURE_MOMENTS } from "@/data/loud-silence";
import { DotReveal } from "@/components/core/DotReveal";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const FAN_ANGLES = [-10, 12, -15, 8, -5];
const STAGE_MARKERS = ["01 · CIPHER", "02 · STUDIO", "03 · STAGE", "04 · CULTURE"];

export function SignatureMoments() {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = sectionRef.current;
    const fan = fanRef.current;
    if (!sec || !fan) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fan,
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, sec);

    return () => ctx.revert();
  }, []);

  const toggleFlip = (id: string, index: number) => {
    const el = cardRefs.current[id];
    const nextFlipped = flippedId === id ? null : id;
    setFlippedId(nextFlipped);

    if (!el || prefersReducedMotion()) return;

    const isOpening = nextFlipped === id;
    gsap.to(el, {
      rotateY: isOpening ? 180 : 0,
      rotateZ: isOpening ? 0 : FAN_ANGLES[index % FAN_ANGLES.length],
      scale: isOpening ? 1.08 : 1,
      y: isOpening ? -18 : 0,
      zIndex: isOpening ? 30 : 10 + index,
      duration: 0.78,
      ease: "power3.inOut",
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mxf = ((e.clientX - rect.left) / rect.width) * 100;
    e.currentTarget.style.setProperty("--mxf", `${mxf.toFixed(1)}%`);
  };

  return (
    <section
      ref={sectionRef}
      data-tone="home"
      className="relative pt-14 pb-20 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <DotReveal
              as="h2"
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[#f3efe7]"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6.2rem)" } as React.CSSProperties}
            >
              Proof of Craft
            </DotReveal>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f3efe7]/65 max-w-xs">
            Tap any tilted card in the fan to flip 180° and inspect the milestone.
          </p>
        </div>

        {/* Authentic Rapper Portfolio Markers */}
        <div className="hidden md:flex items-center justify-between border-y border-white/15 py-2.5 mb-16 font-mono text-[10px] uppercase tracking-[0.28em] text-[#f3efe7]/55">
          {STAGE_MARKERS.map((mark) => (
            <span key={mark}>{mark}</span>
          ))}
        </div>

        {/* Overlapping Tilted Editorial Fan with GPU Parallax */}
        <div
          ref={fanRef}
          className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-6 lg:gap-0 lg:-space-x-6 py-6 will-change-transform"
          style={{ perspective: "1600px" }}
        >
          {SIGNATURE_MOMENTS.map((moment, idx) => {
            const isFlipped = flippedId === moment.id;
            const tilt = FAN_ANGLES[idx % FAN_ANGLES.length];
            return (
              <div
                key={moment.id}
                ref={(el) => {
                  cardRefs.current[moment.id] = el;
                }}
                onClick={() => toggleFlip(moment.id, idx)}
                onPointerMove={handlePointerMove}
                data-cursor="interactive"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(moment.id, idx);
                  }
                }}
                aria-pressed={isFlipped}
                className="group relative w-64 sm:w-60 lg:w-64 aspect-[3/4.2] shrink-0 cursor-pointer select-none"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateZ(${tilt}deg)`,
                  zIndex: isFlipped ? 30 : 10 + idx,
                }}
              >
                {/* Front Face (Borderless Full-Bleed) */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden bg-[#11131a] shadow-[0_25px_60px_rgba(0,0,0,0.75)]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Image
                    src={moment.image}
                    alt={moment.title}
                    fill
                    sizes="260px"
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Holographic Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-75 transition-opacity duration-300"
                    style={{
                      mixBlendMode: "screen",
                      background:
                        "linear-gradient(115deg, transparent 15%, rgba(176,27,36,0.42) calc(var(--mxf, 50%) - 12%), rgba(74,37,170,0.5) var(--mxf, 50%), rgba(243,239,231,0.35) calc(var(--mxf, 50%) + 12%), transparent 85%)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/95 via-[#0b0a0f]/20 to-transparent p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className="text-[var(--theme-accent)] font-semibold">{moment.code}</span>
                      <span className="inline-flex items-center gap-1 text-[#f3efe7]/75">
                        <RotateCw size={10} /> Flip
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#f3efe7]/65 block mb-1">
                        {moment.year} · {moment.category}
                      </span>
                      <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-[#f3efe7]">
                        {moment.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className="absolute inset-0 rounded-2xl bg-[#14121b] p-5 flex flex-col justify-between shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                      <span>{moment.code}</span>
                      <span>{moment.metric}</span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold uppercase leading-tight text-[#f3efe7]">
                      {moment.title}
                    </h3>
                    <p className="text-xs text-[#f3efe7]/75 leading-relaxed">
                      {moment.subtitle}
                    </p>
                  </div>

                  <Link
                    href={moment.href}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-between w-full rounded-full bg-[var(--theme-accent)] text-white px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    <span>Inspect Story</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
