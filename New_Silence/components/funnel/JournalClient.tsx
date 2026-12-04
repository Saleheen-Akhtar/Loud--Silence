"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { JOURNAL_ITEMS, JournalItem } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { FooterPortal } from "@/components/core/FooterPortal";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(Draggable);

const CATEGORIES: Array<"All" | JournalItem["category"]> = [
  "All",
  "Live",
  "Press",
  "Visual",
  "Music",
  "Cypher",
];

// Deterministic spatial coordinates for the 2D free-roam canvas
const SPATIAL_OFFSETS = [
  { x: 60, y: 40, rot: -3.2 },
  { x: 430, y: 95, rot: 2.6 },
  { x: 820, y: 30, rot: -1.8 },
  { x: 1190, y: 120, rot: 4.1 },
  { x: 180, y: 410, rot: 2.1 },
  { x: 580, y: 365, rot: -4.0 },
  { x: 960, y: 430, rot: 1.9 },
  { x: 1320, y: 390, rot: -2.7 },
];

export function JournalClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeSlug = searchParams.get("item");

  const [category, setCategory] = useState<"All" | JournalItem["category"]>("All");
  const [wavePath, setWavePath] = useState("M 0 18 Q 150 4 300 18 T 600 18");

  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const waveContainerRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<Draggable[] | null>(null);

  useEffect(() => {
    document.body.setAttribute("data-theme", "tone-dark");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (category === "All") return JOURNAL_ITEMS;
    return JOURNAL_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const activeItem = useMemo(
    () => JOURNAL_ITEMS.find((i) => i.slug === activeSlug) ?? null,
    [activeSlug]
  );

  // ResizeObserver SVG wave morph
  useEffect(() => {
    const el = waveContainerRef.current;
    if (!el) return;

    const updateWave = (width: number) => {
      const w = Math.max(240, Math.round(width));
      const seg = w / 4;
      setWavePath(
        `M 0 18 Q ${seg * 0.5} 4, ${seg} 18 T ${seg * 2} 18 T ${seg * 3} 18 T ${w} 18`
      );
    };

    updateWave(el.clientWidth);
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) updateWave(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 2D Draggable free-roam canvas
  useEffect(() => {
    const vp = viewportRef.current;
    const canvas = canvasRef.current;
    if (!vp || !canvas) return;

    draggableRef.current?.forEach((d) => d.kill());
    draggableRef.current = Draggable.create(canvas, {
      type: "x,y",
      bounds: vp,
      edgeResistance: 0.65,
      allowEventDefault: true,
      dragClickables: false,
    });

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 2 || e.shiftKey) {
        e.preventDefault();
        const currentX = Number(gsap.getProperty(canvas, "x")) || 0;
        const minX = vp.clientWidth - canvas.offsetWidth;
        const nextX = Math.max(Math.min(0, minX), Math.min(0, currentX - (e.deltaX || e.deltaY)));
        gsap.set(canvas, { x: nextX });
        draggableRef.current?.[0]?.update();
      }
    };

    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      vp.removeEventListener("wheel", onWheel);
      draggableRef.current?.forEach((d) => d.kill());
    };
  }, [filteredItems.length]);

  const resetCanvas = () => {
    if (!canvasRef.current) return;
    gsap.to(canvasRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      onComplete: () => draggableRef.current?.[0]?.update(),
    });
  };

  const openItem = useCallback(
    (slug: string) => {
      router.push(`/journal?item=${encodeURIComponent(slug)}`, { scroll: false });
    },
    [router]
  );

  const closeModal = useCallback(() => {
    router.push("/journal", { scroll: false });
  }, [router]);

  // Modal body lock + GSAP blur-stagger (0.055s) + Escape key
  useEffect(() => {
    if (!activeItem) {
      document.body.classList.remove("journal-detail-open");
      return;
    }

    document.body.classList.add("journal-detail-open");

    if (!prefersReducedMotion() && modalContentRef.current) {
      const els = modalContentRef.current.querySelectorAll("[data-modal-stagger]");
      gsap.fromTo(
        els,
        { opacity: 0, y: 18, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "filter",
        }
      );
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("journal-detail-open");
    };
  }, [activeItem, closeModal]);

  const activeIdx = activeItem
    ? JOURNAL_ITEMS.findIndex((i) => i.slug === activeItem.slug)
    : -1;

  const stepItem = (dir: -1 | 1) => {
    if (activeIdx === -1) return;
    const next = JOURNAL_ITEMS[(activeIdx + dir + JOURNAL_ITEMS.length) % JOURNAL_ITEMS.length];
    if (next) openItem(next.slug);
  };

  return (
    <div className="relative min-h-screen">
      <SubpageVeil />

      {/* Header HUD */}
      <header className="mx-auto max-w-7xl px-5 pt-28 pb-6 md:px-10 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--theme-accent)]">
              080 Spatial Archive · Drag · Scroll · Click
            </span>
            <DotReveal
              as="h1"
              waitForVeil
              className="mt-3 font-[var(--font-display)] text-[clamp(44px,9.5vw,132px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
            >
              JOURNAL
            </DotReveal>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  category === cat
                    ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-[#0b0a0f] font-bold"
                    : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)]/45 hover:text-[var(--theme-fg)]"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              type="button"
              onClick={resetCanvas}
              title="Reset canvas position"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-border)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--theme-muted)] hover:border-[var(--theme-accent)] hover:text-[var(--theme-fg)]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* ResizeObserver SVG Wave Morph */}
        <div ref={waveContainerRef} className="mt-6 w-full overflow-hidden opacity-45">
          <svg
            viewBox={`0 0 ${waveContainerRef.current?.clientWidth || 600} 36`}
            className="h-6 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={wavePath}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-[var(--theme-accent)] transition-all duration-500"
            />
          </svg>
        </div>
      </header>

      {/* 2D Free-Roam Spatial Canvas — Full-Bleed */}
      <section className="w-full pb-12">
        <div
          ref={viewportRef}
          data-cursor="DRAG CANVAS"
          className="relative h-[74vh] min-h-[540px] w-full overflow-hidden border-y border-[var(--theme-border)] bg-[radial-gradient(circle_at_center,rgba(232,255,0,0.05),transparent_65%)] bg-black/40"
        >
          <div
            ref={canvasRef}
            className="relative h-[860px] w-[1720px] cursor-grab active:cursor-grabbing"
          >
            {filteredItems.map((item, idx) => {
              const pos = SPATIAL_OFFSETS[idx % SPATIAL_OFFSETS.length];
              return (
                <article
                  key={item.slug}
                  style={{
                    left: `${pos.x}px`,
                    top: `${pos.y}px`,
                    transform: `rotate(${pos.rot}deg)`,
                  }}
                  className="group absolute w-[300px] sm:w-[320px] bg-[#14121b] p-2.5 pb-4 shadow-2xl transition-all duration-300 hover:z-30 hover:scale-[1.04]"
                >
                  <button
                    type="button"
                    onClick={() => openItem(item.slug)}
                    data-cursor="READ"
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--theme-accent)]">
                        {item.category}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
                      <span>{item.code}</span>
                      <span>{item.year}</span>
                    </div>
                    <h2 className="mt-1 font-[var(--font-display)] text-lg font-bold leading-snug text-white group-hover:text-[var(--theme-accent)]">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/65">
                      {item.excerpt}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>

          <div className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/75 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 backdrop-blur-md md:left-10">
            Drag anywhere to explore · Click any artifact to inspect
          </div>
        </div>
      </section>

      {/* Deep-Link ?item=<slug> Detail Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl md:p-8"
          onClick={closeModal}
        >
          <div
            ref={modalContentRef}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#0b0a0f] p-6 text-[#f3efe7] shadow-2xl md:p-10"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div
                data-modal-stagger
                className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--theme-accent)]"
              >
                <span>{activeItem.code}</span>
                <span>·</span>
                <span>{activeItem.category}</span>
                <span>·</span>
                <span>{activeItem.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepItem(-1)}
                  aria-label="Previous journal item"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:border-[var(--theme-accent)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepItem(1)}
                  aria-label="Next journal item"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:border-[var(--theme-accent)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close journal modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:border-[var(--theme-accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div data-modal-stagger className="md:col-span-5">
                <div className="overflow-hidden bg-black/50 aspect-[4/3]">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Location: {activeItem.location}
                </div>
              </div>

              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <h2
                    data-modal-stagger
                    className="font-[var(--font-display)] text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-4xl"
                  >
                    {activeItem.title}
                  </h2>
                  <p
                    data-modal-stagger
                    className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base"
                  >
                    {activeItem.body}
                  </p>

                  <div data-modal-stagger className="mt-6 flex flex-wrap gap-2">
                    {activeItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {activeItem.externalUrl && (
                  <a
                    data-modal-stagger
                    href={activeItem.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--theme-accent)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0b0a0f] hover:opacity-90"
                  >
                    Open Source / Media
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <FooterPortal
        headline="WRITE THE NEXT CHAPTER"
        nextLabel="Inquiries & Bookings"
        nextHref="/inquiries"
      />
    </div>
  );
}
