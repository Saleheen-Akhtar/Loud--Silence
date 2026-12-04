"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";
import { RevealGroup } from "@/components/core/RevealGroup";
import { OFF_FIELD_PILLARS, VIDEO_VAULT } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const NAV_PILLARS = [
  { id: "fashion-streetwear", label: "Origins & Craft" },
  { id: "community-cyphers", label: "Digital Reach" },
  { id: "talks-mentorship", label: "Appearances" },
  { id: "digital-video-vault", label: "Video Vault" },
];

export function PillarShowcase() {
  const [activeId, setActiveId] = useState<string>(NAV_PILLARS[0].id);
  const gridRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sticky 4-pillar sub-nav IntersectionObserver
  useEffect(() => {
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.add(id);
            setActiveId(id);
          } else {
            visible.delete(id);
            if (visible.size > 0) {
              setActiveId(Array.from(visible)[visible.size - 1]);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    OFF_FIELD_PILLARS.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  // Multi-column ScrollTrigger + quickTo mouse-X parallax grid
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const offsets = [-14, 14, -10];
    const ctx = gsap.context(() => {
      colRefs.current.forEach((col, i) => {
        if (!col) return;
        const pct = offsets[i % offsets.length];
        gsap.fromTo(
          col,
          { yPercent: pct },
          {
            yPercent: -pct,
            ease: "none",
            scrollTrigger: {
              trigger: grid,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      });

      const quickYs = colRefs.current.map((col) =>
        col ? gsap.quickTo(col, "y", { duration: 0.7, ease: "power3.out" }) : null
      );

      const onMove = (e: MouseEvent) => {
        const norm = (e.clientX / window.innerWidth) * 2 - 1;
        quickYs.forEach((fn, i) => {
          if (fn) fn(norm * (i % 2 === 0 ? 18 : -18));
        });
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      return () => window.removeEventListener("mousemove", onMove);
    }, grid);

    return () => ctx.revert();
  }, []);

  const scrollToPillar = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section
      data-tone="dark"
      data-section="off-field-pillars"
      className="relative px-6 py-24 md:px-14 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Sticky 4-Pillar Sub-Nav */}
        <div className="sticky top-20 z-30 mb-14 flex flex-wrap items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[#0b0a0f]/80 p-2 backdrop-blur-md">
          {NAV_PILLARS.map((nav) => {
            const active = activeId === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => scrollToPillar(nav.id)}
                className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[var(--theme-accent)] font-bold text-[#0b0a0f]"
                    : "text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </div>

        {/* Staggered Pillar Cards — Borderless Editorial */}
        <RevealGroup className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {OFF_FIELD_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="group overflow-hidden border-b border-[var(--theme-border)] pb-8"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-black/75 px-3 py-1 font-mono text-xs font-bold text-[var(--theme-accent)]">
                  PILLAR {pillar.number}
                </span>
              </div>
              <div className="p-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--theme-accent)]">
                  {pillar.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--theme-fg)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--theme-muted)]">
                  {pillar.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--theme-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--theme-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </RevealGroup>

        {/* Multi-Column ScrollTrigger + Mouse-X Parallax Visual Grid */}
        <div className="mt-28">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]">
            Visual Archive · Parallax Wall
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold uppercase text-[var(--theme-fg)] md:text-5xl">
            NOCTURNAL FRAMES
          </h3>

          <div
            ref={gridRef}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {[0, 1, 2].map((colIdx) => (
              <div
                key={colIdx}
                ref={(el) => {
                  colRefs.current[colIdx] = el;
                }}
                className="flex flex-col gap-6"
              >
                {VIDEO_VAULT.filter((_, i) => i % 3 === colIdx).map((item) => (
                  <a
                    key={item.id}
                    href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-grid-card
                    className="group relative overflow-hidden bg-black/40"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--theme-accent)] text-[#0b0a0f]">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--theme-accent)]">
                        {item.tag} · {item.year}
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[var(--theme-fg)]">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
