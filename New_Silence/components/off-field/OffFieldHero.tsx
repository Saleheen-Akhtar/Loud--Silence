"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { RotateCcw } from "lucide-react";
import { DotReveal } from "@/components/core/DotReveal";
import { ScrambleText } from "@/components/core/ScrambleText";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(Draggable);

const DECK_CARDS = [
  {
    id: "max-urbn",
    src: "/images/shows/max-urban-rap-hunt.webp",
    title: "MAX URB_N Campaign",
    meta: "Streetwear & UN-MUTE",
    rotate: -6,
    offset: "md:-translate-x-10 md:translate-y-4",
  },
  {
    id: "wanandaf",
    src: "/images/shows/wanandaf-court.webp",
    title: "Wanandaf Cypher Court",
    meta: "080 Community",
    rotate: 4,
    offset: "md:translate-x-6 md:-translate-y-3",
  },
  {
    id: "luru-05",
    src: "/images/shows/luru-issue-05-cover.png",
    title: "LURU Issue N°05",
    meta: "Print Anthology",
    rotate: -3,
    offset: "md:-translate-x-4 md:translate-y-6",
  },
  {
    id: "cottonpet",
    src: "/images/loud-silence.jpg",
    title: "Cottonpet Roots",
    meta: "Est. 2014 · Bengaluru",
    rotate: 5,
    offset: "md:translate-x-10 md:translate-y-2",
  },
];

function snapBackIfOffscreen(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  if (
    rect.right <= 24 ||
    rect.left >= window.innerWidth - 24 ||
    rect.bottom <= 24 ||
    rect.top >= window.innerHeight - 24
  ) {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
}

export function OffFieldHero() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || prefersReducedMotion()) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-off-card]"));
    const instances = Draggable.create(cards, {
      type: "x,y",
      throwResistance: 3500,
      maxDuration: 0.7,
      cursor: "grab",
      activeCursor: "grabbing",
      onDragEnd() {
        snapBackIfOffscreen(this.target as HTMLElement);
      },
    });

    return () => {
      instances.forEach((d) => d.kill());
    };
  }, []);

  const resetDeck = useCallback(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-off-card]"));
    gsap.to(cards, {
      x: 0,
      y: 0,
      duration: prefersReducedMotion() ? 0 : 0.7,
      ease: "power3.out",
      stagger: 0.04,
      overwrite: "auto",
    });
  }, []);

  return (
    <section
      data-tone="light"
      data-section="off-field-hero"
      className="relative px-6 pt-28 pb-24 md:px-14 md:pt-36 md:pb-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--theme-border)] pb-4">
          <ScrambleText
            text="080 · OFF-FIELD & CULTURE"
            className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--theme-accent)]"
            scrambleOnMount
          />
          <button
            type="button"
            onClick={resetDeck}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--theme-muted)] transition-colors hover:text-[var(--theme-fg)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Deck
          </button>
        </div>

        <DotReveal
          as="h1"
          waitForVeil
          className="font-display text-[clamp(2.8rem,8.5vw,7.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[var(--theme-fg)]"
        >
          BEYOND THE MIC
        </DotReveal>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--theme-muted)] md:text-lg">
          From {ARTIST_PROFILE.origin} to streetwear campaigns, battle-league judging, and
          multilingual community cyphers—drag the archive cards below to explore the culture
          behind the bars.
        </p>

        {/* Draggable Inertia Cards */}
        <div
          ref={deckRef}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DECK_CARDS.map((card) => (
            <div
              key={card.id}
              data-off-card
              className={`group relative select-none overflow-hidden bg-[#f7f4ed] p-3 shadow-[0_24px_60px_-24px_rgba(7,8,12,0.22)] transition-shadow hover:shadow-[0_32px_70px_-20px_rgba(7,8,12,0.34)] ${card.offset}`}
              style={{ transform: `rotate(${card.rotate}deg)` }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="pointer-events-none object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0b0a0f]">
                    {card.title}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#2e2b33]/70">
                    {card.meta}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#6b46c1]">
                  Drag
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
