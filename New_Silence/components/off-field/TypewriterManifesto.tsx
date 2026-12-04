"use client";

import React, { useEffect, useRef } from "react";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

const MANIFESTO_TEXT =
  "Born in Cottonpet, Bengaluru. Built on five tongues—English, Hindi, Kannada, Bengali, and Dakhni. Turning silence into sound, pain into poetry, and street cyphers into permanent cultural infrastructure.";

export function TypewriterManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-tr-char]"));
    if (chars.length === 0) return;

    if (prefersReducedMotion()) {
      chars.forEach((c) => {
        c.style.opacity = "1";
      });
      return;
    }

    let revealed = false;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || revealed) return;
        revealed = true;
        io.disconnect();

        let idx = 0;
        let last = performance.now();
        const stepMs = 1000 / 60;

        const tick = (now: number) => {
          if (now - last >= stepMs) {
            last = now;
            // Reveal 2 characters per frame for crisp editorial pacing
            for (let k = 0; k < 2 && idx < chars.length; k++) {
              chars[idx].style.opacity = "1";
              idx++;
            }
          }
          if (idx < chars.length) {
            rafId = requestAnimationFrame(tick);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.05 }
    );

    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      data-tone="accent"
      data-section="off-field-manifesto"
      className="relative px-6 py-24 md:px-14 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-muted)]">
          080 Craft Manifesto · 5-Language Architecture
        </p>

        <div
          ref={containerRef}
          className="mt-6 font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--theme-fg)]"
        >
          {MANIFESTO_TEXT.split("").map((char, i) => (
            <span
              key={i}
              data-tr-char
              style={{ opacity: 0.14, transition: "opacity 120ms ease" }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* 5 Languages Matrix — Hairline Editorial Columns */}
        <div className="mt-14 grid grid-cols-1 border-t border-[var(--theme-border)] sm:grid-cols-2 lg:grid-cols-5">
          {ARTIST_PROFILE.languages.map((lang) => (
            <div
              key={lang.name}
              className="border-b border-[var(--theme-border)] py-5 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg font-bold text-[var(--theme-fg)]">
                  {lang.name}
                </span>
                <span className="font-mono text-xs text-[var(--theme-muted)]">
                  {lang.script}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--theme-muted)]">
                {lang.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
