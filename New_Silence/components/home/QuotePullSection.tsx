"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, Draggable);

const SCATTERED_POLAROIDS = [
  {
    src: "/images/loud-silence.jpg",
    caption: "Cottonpet, 080",
    posClass: "md:col-start-1 md:row-start-1 md:translate-y-4",
    rotate: -7,
    parallaxY: -12,
  },
  {
    src: "/images/silence.webp",
    caption: "Live Stage Energy",
    posClass: "md:col-start-2 md:row-start-1 md:-translate-y-6",
    rotate: 6,
    parallaxY: 14,
  },
  {
    src: "/images/shows/wanandaf-court.webp",
    caption: "Wanandaf Street Cypher",
    posClass: "md:col-start-3 md:row-start-1 md:translate-y-8",
    rotate: -5,
    parallaxY: -10,
  },
  {
    src: "/images/shows/luru-humming-tree.jpg",
    caption: "The Humming Tree '26",
    posClass: "md:col-start-4 md:row-start-1 md:-translate-y-4",
    rotate: 8,
    parallaxY: 12,
  },
];

export function QuotePullSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const quoteDescRef = useRef<HTMLParagraphElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        end: "center center",
        scrub: true,
        onUpdate: (self) => {
          const t = self.progress;
          const eased = 1 - Math.pow(1 - t, 2);
          const yPct = 55 * (1 - eased);
          const scale = 1.25 - 0.25 * eased;
          sticky.style.transform = `translate3d(0, ${yPct}%, 0) scale(${scale})`;

          if (t >= 0.86 && quoteDescRef.current) {
            gsap.to(quoteDescRef.current, {
              opacity: 0.9,
              duration: 0.9,
              ease: "power1.inOut",
              overwrite: "auto",
            });
          }
        },
      });

      photoRefs.current.forEach((el, idx) => {
        if (!el) return;
        const py = SCATTERED_POLAROIDS[idx]?.parallaxY ?? 0;
        gsap.to(el, {
          yPercent: py,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (finePointer) {
        photoRefs.current.forEach((el) => {
          if (!el) return;
          Draggable.create(el, {
            type: "x,y",
            bounds: section,
            onDragEnd: function () {
              const rect = el.getBoundingClientRect();
              const offScreen =
                rect.right < 40 ||
                rect.left > window.innerWidth - 40 ||
                rect.bottom < 40 ||
                rect.top > window.innerHeight - 40;
              if (offScreen || Math.abs(this.x) > 260 || Math.abs(this.y) > 260) {
                gsap.to(el, {
                  x: 0,
                  y: 0,
                  duration: 0.85,
                  ease: "power3.out",
                });
              }
            },
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="tone-purple"
      className="relative pt-16 pb-24 px-5 md:px-10 overflow-hidden"
    >
      <div
        ref={stickyRef}
        data-quote-photos-sticky
        className="max-w-6xl mx-auto will-change-transform"
      >
        <div className="text-center max-w-5xl mx-auto mb-20 space-y-6">
          <blockquote
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[#f3efe7]"
            style={{ fontSize: "clamp(2.2rem, 5.4vw, 5rem)" }}
          >
            &ldquo;A writer carved out of dirt,{" "}
            <span className="font-editorial italic font-normal text-[var(--theme-accent)]">
              turning pain into poetry
            </span>{" "}
            and silence into sound.&rdquo;
          </blockquote>
          <p
            ref={quoteDescRef}
            className="text-base sm:text-lg text-[#f3efe7]/80 max-w-2xl mx-auto font-light leading-relaxed opacity-0"
          >
            {ARTIST_PROFILE.narrativeArc[0].copy} Drag any polaroid to scatter &amp; inspect.
          </p>
        </div>

        {/* Scattered Overlapping Draggable Polaroids */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:-space-x-4 items-center">
          {SCATTERED_POLAROIDS.map((photo, idx) => (
            <div
              key={photo.caption}
              ref={(el) => {
                photoRefs.current[idx] = el;
              }}
              data-cursor="interactive"
              className={`group relative rounded-xl bg-[#f3efe7] p-2 pb-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-grab active:cursor-grabbing select-none hover:z-20 will-change-transform ${photo.posClass}`}
              style={{ transform: `rotate(${photo.rotate}deg)` }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#0b0a0f]">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 768px) 45vw, 24vw"
                  className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 pointer-events-none"
                />
              </div>
              <span className="absolute bottom-2 left-2.5 right-2.5 font-mono text-[10px] uppercase tracking-widest text-[#0b0a0f] truncate">
                {photo.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
