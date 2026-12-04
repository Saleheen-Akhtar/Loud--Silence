"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Sparkles } from "lucide-react";
import { COLLABORATORS, CollaboratorCase } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { ScrambleText } from "@/components/core/ScrambleText";
import { FooterPortal } from "@/components/core/FooterPortal";
import { useLenis } from "@/components/core/LenisProvider";
import { prefersReducedMotion } from "@/lib/motion";
import { InquiryRoutingGrid } from "./InquiryRoutingGrid";

gsap.registerPlugin(ScrollTrigger);

export function PartnershipsClient() {
  const [openId, setOpenId] = useState<string | null>(COLLABORATORS.cases[0]?.id ?? null);
  const { scrollTo } = useLenis();
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const conversionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.setAttribute("data-theme", "tone-dark");

    if (!prefersReducedMotion() && conversionRef.current) {
      const st = ScrollTrigger.create({
        trigger: conversionRef.current,
        start: "top 65%",
        end: "bottom 20%",
        onEnter: () => document.body.setAttribute("data-theme", "tone-purple"),
        onLeaveBack: () => document.body.setAttribute("data-theme", "tone-dark"),
      });
      return () => {
        st.kill();
        document.body.removeAttribute("data-theme");
      };
    }

    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  const handleToggle = (item: CollaboratorCase) => {
    const nextId = openId === item.id ? null : item.id;
    setOpenId(nextId);

    if (nextId) {
      const rowEl = rowRefs.current[nextId];
      if (rowEl) {
        scrollTo(rowEl, { offset: -110, duration: 0.9 });
      }
      requestAnimationFrame(() => {
        const panel = panelRefs.current[nextId];
        if (!panel || prefersReducedMotion()) return;
        const items = panel.querySelectorAll("[data-strip-item]");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 18, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.6,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "filter",
            }
          );
        }
      });
    }
  };

  return (
    <div className="relative min-h-screen">
      <SubpageVeil />

      {/* Editorial Hero */}
      <header className="mx-auto max-w-7xl px-5 pt-32 pb-16 md:px-10 md:pt-44 md:pb-24">
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--theme-accent)]">
          Collaborations &amp; Brand Roster · 080
        </span>
        <DotReveal
          as="h1"
          waitForVeil
          className="mt-4 font-[var(--font-display)] text-[clamp(44px,10.5vw,148px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
        >
          PARTNERSHIPS
        </DotReveal>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--theme-muted)] md:text-lg">
          From national arena tours with Royal Stag and Red Bull Spotlight finals to streetwear
          campaigns with MAX URB_N and Bengaluru’s underground collectives—every partnership
          bridges raw 080 credibility with cultural scale.
        </p>
      </header>

      {/* Expandable Editorial Hairline Roster */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-10">
        <div className="border-t border-[var(--theme-border)]">
          {COLLABORATORS.cases.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  rowRefs.current[item.id] = el;
                }}
                className="border-b border-[var(--theme-border)]"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? "COLLAPSE" : "EXPAND"}
                  className="group flex w-full flex-col gap-3 py-8 text-left transition-colors md:flex-row md:items-center md:justify-between md:py-10"
                >
                  <div className="flex items-baseline gap-4 md:gap-10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-accent)]">
                      {item.code}
                    </span>
                    <h2 className="font-[var(--font-display)] text-2xl font-extrabold uppercase tracking-[-0.03em] transition-colors group-hover:text-[var(--theme-accent)] sm:text-4xl md:text-5xl">
                      <ScrambleText text={item.name} />
                    </h2>
                  </div>

                  <div className="flex items-center justify-between gap-6 md:justify-end">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--theme-muted)]">
                      {item.category} · {item.year}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[var(--theme-muted)] transition-transform duration-500 ease-out ${
                        isOpen ? "rotate-180 text-[var(--theme-accent)]" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    ref={(el) => {
                      panelRefs.current[item.id] = el;
                    }}
                    className="grid grid-cols-1 gap-10 pb-12 pt-2 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-5" data-strip-item>
                      <div className="overflow-hidden bg-[#0b0a0f] aspect-[4/3]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-5 md:col-span-7">
                      <div
                        data-strip-item
                        className="inline-flex w-fit items-center gap-2 border-b border-[var(--theme-accent)]/50 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-[var(--theme-accent)]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {item.role}
                      </div>

                      <p
                        data-strip-item
                        className="text-base leading-relaxed text-[var(--theme-fg)]/90 md:text-xl md:leading-relaxed"
                      >
                        {item.summary}
                      </p>

                      <div
                        data-strip-item
                        className="mt-2 grid grid-cols-3 gap-4 border-t border-[var(--theme-border)] pt-5 font-mono text-xs uppercase tracking-wider text-[var(--theme-muted)]"
                      >
                        <div>
                          <span className="block text-[10px] opacity-55">Lane</span>
                          <span className="mt-1 block text-[var(--theme-fg)]">{item.category}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] opacity-55">Timeline</span>
                          <span className="mt-1 block text-[var(--theme-fg)]">{item.year}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] opacity-55">Status</span>
                          <span className="mt-1 block text-[var(--theme-accent)]">Verified</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Embedded Conversion Section with tone-purple scroll transition */}
      <div ref={conversionRef}>
        <InquiryRoutingGrid
          heading="WORK WITH LOUD SILENCE"
          subheading="Ready to align on 2026 live tours, brand campaigns, or studio collaborations? Choose your lane below."
        />
      </div>

      <FooterPortal
        headline="LET'S BUILD SOMETHING"
        nextLabel="Inquiries & Bookings"
        nextHref="/inquiries"
      />
    </div>
  );
}
