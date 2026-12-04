"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ExternalLink } from "lucide-react";
import { PRESS_RECORDS } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

const MARQUEE_ITEMS = [
  ...PRESS_RECORDS,
  {
    id: "cipher-080",
    title: "5-Language Live Switching",
    outlet: "080 Cipher Circuit",
    year: "2020–2026",
    summary:
      "Seamless mid-verse code-switching across English, Hindi, Kannada, Bengali, and Dakhni.",
  },
];

export function RecordsMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    offset: 0,
    vel: -0.45,
    half: 1,
    dragging: false,
    startX: 0,
    startOffset: 0,
    inView: true,
    jumping: false,
  });
  const [activeId, setActiveId] = useState<string>(MARQUEE_ITEMS[0].id);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const reduced = prefersReducedMotion();
    const s = stateRef.current;

    const measure = () => {
      s.half = Math.max(1, track.scrollWidth / 2);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const io = new IntersectionObserver(
      (entries) => {
        s.inView = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "25% 0px" }
    );
    io.observe(container);

    let rafId = 0;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!s.inView || s.dragging || s.jumping || reduced) return;

      s.offset += s.vel;
      if (s.offset <= -s.half) s.offset += s.half;
      if (s.offset > 0) s.offset -= s.half;
      track.style.transform = `translate3d(${s.offset.toFixed(2)}px, 0, 0)`;
    };
    rafId = requestAnimationFrame(loop);

    const onPointerDown = (e: PointerEvent) => {
      s.dragging = true;
      s.startX = e.clientX;
      s.startOffset = s.offset;
      track.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!s.dragging) return;
      const dx = e.clientX - s.startX;
      s.offset = s.startOffset + dx;
      if (s.offset <= -s.half) s.offset += s.half;
      if (s.offset > 0) s.offset -= s.half;
      track.style.transform = `translate3d(${s.offset.toFixed(2)}px, 0, 0)`;
    };

    const onPointerUp = () => {
      if (!s.dragging) return;
      s.dragging = false;
      track.style.cursor = "grab";
    };

    track.style.cursor = "grab";
    track.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gsap.killTweensOf(s);
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const jumpToRecord = useCallback((id: string, index: number) => {
    const track = trackRef.current;
    if (!track) return;
    setActiveId(id);

    const s = stateRef.current;
    const cardWidth = 360; // approx card + gap
    let target = -(index * cardWidth);
    while (target > 0) target -= s.half;
    while (target <= -s.half) target += s.half;

    s.jumping = true;
    gsap.killTweensOf(s);
    const reduced = prefersReducedMotion();

    gsap.to(s, {
      offset: target,
      duration: reduced ? 0 : 0.9,
      ease: "power3.inOut",
      onUpdate: () => {
        track.style.transform = `translate3d(${s.offset.toFixed(2)}px, 0, 0)`;
      },
      onComplete: () => {
        s.jumping = false;
      },
    });
  }, []);

  return (
    <section
      data-tone="dark"
      data-section="on-field-records"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]">
          Press & Records · Interactive Marquee
        </p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,4rem)] font-bold uppercase leading-[0.95] text-[var(--theme-fg)]">
          MILESTONES IN PRINT
        </h2>

        {/* Filterable Jump Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {MARQUEE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToRecord(item.id, idx)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                activeId === item.id
                  ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] font-bold text-[#0b0a0f]"
                  : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)] hover:text-[var(--theme-fg)]"
              }`}
            >
              {item.outlet.split(" ")[0]} · {item.year}
            </button>
          ))}
        </div>
      </div>

      {/* Infinite rAF Track */}
      <div ref={containerRef} className="mt-12 w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max select-none gap-6 px-6 will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-6" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <article
                  key={`${dup}-${item.id}`}
                  data-record-card
                  className={`flex w-[320px] shrink-0 flex-col justify-between border-l-2 py-4 pl-6 pr-4 transition-colors md:w-[340px] ${
                    activeId === item.id
                      ? "border-[var(--theme-accent)]"
                      : "border-[var(--theme-border)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                      <span>{item.outlet}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold leading-tight text-[var(--theme-fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--theme-muted)]">
                      {item.summary}
                    </p>
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--theme-accent)] hover:underline"
                    >
                      Read Feature
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
