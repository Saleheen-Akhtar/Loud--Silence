"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { DotReveal } from "@/components/core/DotReveal";
import { FooterPortal } from "@/components/core/FooterPortal";

gsap.registerPlugin(ScrollTrigger);

export function LegacyManifesto() {
  const manifestoRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    if (sections.length === 0) return;

    const triggers: ScrollTrigger[] = [];
    sections.forEach((sec) => {
      const tone = sec.getAttribute("data-tone") || "home";
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => document.body.setAttribute("data-theme", tone),
          onEnterBack: () => document.body.setAttribute("data-theme", tone),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
      document.body.setAttribute("data-theme", "home");
    };
  }, []);

  return (
    <>
      <section
        ref={manifestoRef}
        data-tone="tone-accent"
        className="relative py-32 md:py-44 px-5 md:px-10 text-[var(--theme-fg)] transition-colors duration-700"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="space-y-6">
            <DotReveal
              as="h2"
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[var(--theme-fg)]"
              style={{ fontSize: "clamp(2.8rem, 7.5vw, 6.8rem)" } as React.CSSProperties}
            >
              Five Tongues. One Unfiltered Voice.
            </DotReveal>
            <p className="text-lg sm:text-2xl text-[var(--theme-muted)] max-w-3xl font-light leading-relaxed">
              {ARTIST_PROFILE.narrativeArc[2].copy}
            </p>
          </div>

          {/* Borderless Hairline 5-Language Editorial Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 border-y border-[var(--theme-border)]">
            {ARTIST_PROFILE.languages.map((lang) => (
              <div
                key={lang.name}
                className="py-6 px-3 sm:px-5 border-b sm:border-b-0 sm:border-r last:border-r-0 border-[var(--theme-border)]"
              >
                <span className="font-display text-xl font-bold uppercase block text-[var(--theme-fg)]">
                  {lang.name}
                </span>
                <span className="font-mono text-sm text-[var(--theme-accent)] block my-1">
                  {lang.script}
                </span>
                <span className="text-xs text-[var(--theme-muted)] leading-snug block">
                  {lang.note}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/on-field"
              data-cursor="interactive"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent)] text-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-colors"
            >
              <span>Enter On-Field &amp; Catalog</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link
              href="/foundation"
              data-cursor="interactive"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[var(--theme-fg)] hover:border-[var(--theme-fg)] transition-colors"
            >
              <span>080 Battle &amp; Cypher Movement</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <FooterPortal
        nextLabel="On-Field & Discography"
        nextHref="/on-field"
        headline="SILENCE SPEAKS LOUDEST"
      />
    </>
  );
}
