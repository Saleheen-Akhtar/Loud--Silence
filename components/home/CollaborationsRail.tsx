"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { COLLABORATORS } from "@/data/loud-silence";
import { DotReveal } from "@/components/core/DotReveal";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const CASE_IMAGE_MAP: Record<string, string> = {
  "max-urban": "/images/shows/wanandaf-cypher-1.webp",
  "royal-stag": "/images/shows/wanandaf-cypher-2.webp",
  "red-bull": "/images/shows/wanandaf-court.webp",
  "luru-magazine": "/images/shows/luru-magazine.jpg",
  "wanandaf-cbp": "/images/shows/wanandaf-cypher-3.webp",
  "demixx-kyzer": "/images/music/ashwamedha.jpg",
};

export function CollaborationsRail() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const activeImgRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const cases = COLLABORATORS.cases.map((item) => ({
    ...item,
    image: CASE_IMAGE_MAP[item.id] || item.image,
  }));
  const activeCase = cases[activeIdx] || cases[0];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const rail = railRef.current;
    const parallaxEl = parallaxRef.current;
    const activeImg = activeImgRef.current;
    if (!section || !rail) return;

    const ctx = gsap.context(() => {
      if (activeImg) {
        gsap.fromTo(
          activeImg,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.to(rail, {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      if (parallaxEl && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const xTo = gsap.quickTo(parallaxEl, "x", { duration: 1.4, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const norm = (e.clientX / window.innerWidth) * 2 - 1;
          xTo(norm * 28);
        };
        section.addEventListener("pointermove", onMove);
        return () => section.removeEventListener("pointermove", onMove);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="tone-dark"
      className="relative py-28 md:py-40 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <DotReveal
              as="h2"
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[#f3efe7]"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6.2rem)" } as React.CSSProperties}
            >
              Aligned With The Wave
            </DotReveal>
          </div>
          <Link
            href="/partnerships"
            data-cursor="interactive"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#f3efe7] hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors self-start md:self-auto"
          >
            <span>View All Partnerships</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Borderless Editorial Switcher + Tall Portrait DepthSlide Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
          <div className="lg:col-span-5 flex flex-col border-t border-white/15">
            {cases.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  data-cursor="interactive"
                  className={`w-full text-left border-b border-white/15 py-4 transition-colors duration-300 flex items-center justify-between gap-4 ${
                    isActive ? "text-[#f3efe7]" : "text-[#f3efe7]/55 hover:text-[#f3efe7]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] block mb-1 ${
                        isActive ? "text-[var(--theme-accent)] font-semibold" : "text-[#f3efe7]/45"
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight">
                      {item.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className={`shrink-0 transition-all ${
                      isActive ? "text-[var(--theme-accent)] translate-x-0.5 -translate-y-0.5" : "opacity-30"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="relative aspect-[16/10] lg:h-[380px] lg:aspect-auto w-full overflow-hidden rounded-2xl bg-[#14121b] border border-white/10 shadow-2xl">
              <div ref={activeImgRef} className="relative w-full h-full will-change-transform">
                <Image
                  key={activeCase.id}
                  src={activeCase.image}
                  alt={activeCase.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center transition-all duration-700"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/80 via-transparent to-transparent"
              />
              <span className="absolute top-4 left-4 z-10 rounded-full bg-[#0b0a0f]/75 backdrop-blur-md px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                {activeCase.category}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                  {activeCase.role}
                </p>
                <p className="text-sm sm:text-base text-[#f3efe7]/80 leading-relaxed font-light">
                  {activeCase.summary}
                </p>
              </div>
              <Link
                href="/partnerships"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--theme-accent)] hover:underline shrink-0"
              >
                <span>Dossier</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scrubbed Horizontal Rail with quickTo Mouse Parallax */}
      <div ref={parallaxRef} className="will-change-transform">
        <div ref={railRef} className="flex gap-4 w-max px-5 will-change-transform">
          {[...cases, ...cases].map((item, i) => (
            <Link
              key={`${item.id}-${i}`}
              href="/partnerships"
              data-cursor="interactive"
              className="group relative w-64 sm:w-80 shrink-0 overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14121b]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="320px"
                  className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/90 via-transparent to-transparent p-3.5 flex flex-col justify-end">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                    {item.year}
                  </span>
                  <span className="font-display text-base font-bold uppercase text-[#f3efe7] truncate">
                    {item.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
