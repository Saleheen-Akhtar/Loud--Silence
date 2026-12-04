"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DotReveal } from "@/components/core/DotReveal";
import { ScrambleText } from "@/components/core/ScrambleText";
import { DepthSlide } from "@/components/core/DepthSlide";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function OnFieldHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftCardRef.current;
    const right = rightCardRef.current;
    const center = centerRef.current;
    if (!section || !left || !right || !center) return;

    if (prefersReducedMotion()) {
      gsap.set([left, right, center], { clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        left,
        { xPercent: -14, y: 120, rotate: -10 },
        {
          xPercent: 0,
          y: -20,
          rotate: -3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        right,
        { xPercent: 14, y: 160, rotate: 8 },
        {
          xPercent: 0,
          y: -36,
          rotate: 3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        center,
        { scale: 0.94 },
        {
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="dark"
      data-section="on-field-hero"
      className="relative min-h-[165svh] px-6 pt-28 pb-20 md:px-14"
    >
      <div
        data-stats-pane
        className="sticky top-0 flex min-h-svh flex-col justify-between py-12 md:py-16"
      >
        {/* Top Header */}
        <div className="relative z-20 mx-auto w-full max-w-7xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--theme-border)] pb-4">
            <ScrambleText
              text="080 · ON-FIELD & DISCOGRAPHY"
              className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]"
              scrambleOnMount
            />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--theme-muted)]">
              {ARTIST_PROFILE.realName} · {ARTIST_PROFILE.yearsActive}
            </span>
          </div>

          <DotReveal
            as="h1"
            waitForVeil
            className="font-display text-[clamp(2.8rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[var(--theme-fg)]"
          >
            SILENCE INTO SOUND
          </DotReveal>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--theme-muted)] md:text-lg">
            {ARTIST_PROFILE.shortBio}
          </p>
        </div>

        {/* Sticky Scroll-Pin 3D Centerpiece + Converging Stage Layers */}
        <div className="relative mx-auto mt-10 flex w-full max-w-7xl flex-1 items-center justify-center">
          {/* Left scrubbed card */}
          <div
            ref={leftCardRef}
            className="pointer-events-none absolute left-0 top-6 z-10 hidden w-48 overflow-hidden rounded-xl border border-white/15 bg-black/50 shadow-2xl md:block lg:w-60"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={ARTIST_PROFILE.portraits.primary}
                alt="Loud Silence — Shubhankar Das"
                fill
                sizes="240px"
                className="object-cover"
                priority
              />
            </div>
            <div className="p-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--theme-muted)]">
              080 · COTTONPET
            </div>
          </div>

          {/* Center 3D DepthSlide */}
          <div
            ref={centerRef}
            className="relative z-20 aspect-[16/10] w-full max-w-3xl overflow-hidden bg-[#0b0a0f] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)]"
          >
            <DepthSlide
              src={ARTIST_PROFILE.portraits.performance}
              alt="Loud Silence live performance centerpiece"
              dispScale={0.2}
              intensity={0.18}
              focalPoint={[0.5, 0.0]}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                3D Depth Stage · Move Cursor
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                080 Live Stage
              </span>
            </div>
          </div>

          {/* Right scrubbed card */}
          <div
            ref={rightCardRef}
            className="pointer-events-none absolute bottom-6 right-0 z-10 hidden w-48 overflow-hidden rounded-xl border border-white/15 bg-black/50 shadow-2xl md:block lg:w-60"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/images/music/writers-block.jpg"
                alt="Writer's Block cover art"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
            <div className="p-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--theme-muted)]">
              5 LANGUAGES · 1 VOICE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
