"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, X } from "lucide-react";
import { VIDEO_VAULT, type VideoVaultItem } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function InfluenceAndReels() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const parallaxTextRef = useRef<HTMLDivElement>(null);
  const mouseLayerRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoVaultItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const floatEl = floatRef.current;
    const textEl = parallaxTextRef.current;
    const mouseEl = mouseLayerRef.current;
    if (!section || !floatEl || !textEl || !mouseEl) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Floating element (y: -16, rotate: 1.2, 2.8s sine.inOut, yoyo, paused off-screen)
      const floatTween = gsap.to(floatEl, {
        y: -16,
        rotate: 1.2,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) floatTween.resume();
          else floatTween.pause();
        },
        { rootMargin: "10% 0px" }
      );
      io.observe(section);

      // Scrubbed background display text
      gsap.fromTo(
        textEl,
        { yPercent: 9, x: 92 },
        {
          yPercent: -9,
          x: -92,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.3,
          },
        }
      );

      // Mouse-X quickTo parallax
      const qx = gsap.quickTo(mouseEl, "x", { duration: 0.9, ease: "power2.out" });
      const onMove = (e: MouseEvent) => {
        qx((e.clientX / window.innerWidth - 0.5) * 24);
      };
      window.addEventListener("mousemove", onMove, { passive: true });

      return () => {
        io.disconnect();
        window.removeEventListener("mousemove", onMove);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="dark"
      data-section="on-influence"
      className="relative overflow-hidden px-6 py-24 md:px-14 md:py-32"
    >
      {/* Scrubbed background display text */}
      <div
        ref={parallaxTextRef}
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap font-display text-[clamp(4rem,13vw,12rem)] font-extrabold uppercase leading-none text-white/[0.04]"
      >
        PAIN INTO POETRY · 080 BENGALURU ·
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div ref={mouseLayerRef}>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]">
              Video Vault & Visual Reels
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,4rem)] font-bold uppercase leading-[0.95] text-[var(--theme-fg)]">
              PERFORMANCE FILMS
            </h2>
          </div>

          <div
            ref={floatRef}
            className="rounded-full border border-[var(--theme-accent)]/40 bg-[var(--theme-accent)]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[var(--theme-accent)]"
          >
            {VIDEO_VAULT.length} Flagship Visuals
          </div>
        </div>

        {/* 3D Perspective Reel Cards */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: "1200px" }}
        >
          {VIDEO_VAULT.map((video, idx) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              className="group relative flex flex-col overflow-hidden border-b border-[var(--theme-border)] pb-4 text-left transition-transform duration-500 hover:-translate-y-2 hover:border-[var(--theme-accent)]"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${idx % 2 === 0 ? "-2deg" : "2deg"})`,
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-80 transition-opacity group-hover:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--theme-accent)] text-[#0b0a0f] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                  {video.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--theme-fg)]">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--theme-muted)]">
                    {video.subtitle}
                  </p>
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-[var(--theme-muted)]">
                  {video.credits} · {video.year}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* YouTube Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0a0f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--theme-accent)]">
                {activeVideo.title}
              </span>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
