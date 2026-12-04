"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { ArrowUpRight, Check, Copy, Pause, Play, Sparkles } from "lucide-react";
import { ARTIST_PROFILE, COLLABORATORS } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { RevealGroup } from "@/components/core/RevealGroup";
import { FooterPortal } from "@/components/core/FooterPortal";
import { isTouchViewport, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, Draggable);

const IMPACT_COUNTERS = [
  { label: "Years Active", target: 10, suffix: "+" },
  { label: "Languages Fused", target: 5, suffix: "" },
  { label: "National Tour Crowd", target: 20, suffix: "K+" },
  { label: "Major Live Showcases", target: 19, suffix: "+" },
];

const POLAROID_CARDS = [
  {
    id: "p1",
    title: "The Humming Tree Finale",
    caption: "Indiranagar · LURU #5",
    image: "/images/shows/luru-humming-tree.jpg",
    rotate: -7,
    offsetClass: "md:translate-y-4",
  },
  {
    id: "p2",
    title: "#BBQ1 Battle League",
    caption: "Kesari Studio · Koramangala",
    image: "/images/shows/bbq1-newstrail.jpg",
    rotate: 5,
    offsetClass: "md:-translate-y-6 md:-ml-4",
  },
  {
    id: "p3",
    title: "MAX URB_N Rap Hunt",
    caption: "Concept01 · Judging Panel",
    image: "/images/shows/max-urban-rap-hunt.webp",
    rotate: -4,
    offsetClass: "md:translate-y-8 md:-ml-4",
  },
  {
    id: "p4",
    title: "Meter Down Vol. 1",
    caption: "Indiranagar Social · Wanandaf",
    image: "/images/shows/meter-down-vol1.jpg",
    rotate: 8,
    offsetClass: "md:-translate-y-3 md:-ml-4",
  },
];

const CAROUSEL_SLIDES = [
  {
    src: "/images/shows/luru-humming-tree.jpg",
    title: "The Humming Tree Return",
    meta: "LURU Magazine Issue #5 · 7-Venue Launch Finale",
  },
  {
    src: "/images/shows/bbq1-newstrail.jpg",
    title: "#BBQ1 Battle League",
    meta: "Karnataka's First Contact-Free Acapella Battle League",
  },
  {
    src: "/images/shows/max-urban-rap-hunt.webp",
    title: "UN-MUTE: The Rap Hunt",
    meta: "MAX URB_N × Wanandaf × Clan Bokka Phod",
  },
  {
    src: "/images/shows/meter-down-vol1.jpg",
    title: "Meter Down Vol. One",
    meta: "Indiranagar Social · Bengaluru Underground Milestone",
  },
];

export function FoundationClient() {
  const countersRef = useRef<HTMLDivElement>(null);
  const polaroidBoardRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const vaultSectionRef = useRef<HTMLElement>(null);

  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselVisible, setCarouselVisible] = useState(true);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [selectedUpiAmount, setSelectedUpiAmount] = useState<number>(
    COLLABORATORS.albumSupport.presetAmounts[2] ?? 500
  );
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", "foundation");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  // ScrollTrigger Impact Counters + SVG Signature Path Draw + tone-dark Vault transition
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const counterEls = countersRef.current?.querySelectorAll<HTMLElement>("[data-counter-target]");
      counterEls?.forEach((el) => {
        const target = Number(el.dataset.counterTarget || 0);
        const suffix = el.dataset.counterSuffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
          },
        });
      });

      const pathEl = svgPathRef.current;
      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: pathEl,
            start: "top 85%",
            once: true,
          },
        });
      }

      if (vaultSectionRef.current) {
        ScrollTrigger.create({
          trigger: vaultSectionRef.current,
          start: "top 60%",
          end: "bottom 20%",
          onEnter: () => document.body.setAttribute("data-theme", "tone-dark"),
          onLeaveBack: () => document.body.setAttribute("data-theme", "foundation"),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Draggable Polaroids with rotation inertia & off-screen snap-back
  useEffect(() => {
    if (prefersReducedMotion() || isTouchViewport()) return;
    const board = polaroidBoardRef.current;
    if (!board) return;

    const cards = Array.from(board.querySelectorAll<HTMLElement>("[data-polaroid]"));
    const instances = Draggable.create(cards, {
      type: "x,y",
      bounds: board,
      edgeResistance: 0.75,
      onPress() {
        gsap.to(this.target, { scale: 1.05, zIndex: 30, duration: 0.2, ease: "power2.out" });
      },
      onDrag() {
        const vx = Math.max(-16, Math.min(16, this.deltaX * 0.45));
        gsap.to(this.target, { rotation: vx, duration: 0.15, overwrite: "auto" });
      },
      onRelease() {
        const baseRot = Number((this.target as HTMLElement).dataset.baseRotate || 0);
        const rect = this.target.getBoundingClientRect();
        const offScreen =
          rect.right < 20 ||
          rect.left > window.innerWidth - 20 ||
          rect.bottom < 20 ||
          rect.top > window.innerHeight - 20;

        if (offScreen) {
          gsap.to(this.target, {
            x: 0,
            y: 0,
            rotation: baseRot,
            scale: 1,
            zIndex: 1,
            duration: 0.65,
            ease: "elastic.out(1, 0.75)",
          });
        } else {
          gsap.to(this.target, {
            rotation: baseRot,
            scale: 1,
            zIndex: 1,
            duration: 0.45,
            ease: "power3.out",
          });
        }
      },
    });

    return () => {
      instances.forEach((inst) => inst.kill());
    };
  }, []);

  // 3.6s Visibility-Aware Photo Carousel
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setCarouselVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    const onVis = () => {
      setCarouselVisible(document.visibilityState !== "hidden");
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (!carouselVisible || carouselPaused) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [carouselVisible, carouselPaused]);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(COLLABORATORS.albumSupport.upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <SubpageVeil />

      {/* Editorial Hero */}
      <header className="mx-auto max-w-7xl px-5 pt-32 pb-12 md:px-10 md:pt-44 md:pb-20">
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] opacity-70">
          Movement &amp; Community · 080 Bengaluru
        </span>
        <DotReveal
          as="h1"
          waitForVeil
          className="mt-4 font-[var(--font-display)] text-[clamp(44px,10.5vw,148px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
        >
          FOUNDATION
        </DotReveal>
        <p className="mt-8 max-w-2xl text-base leading-relaxed opacity-85 md:text-lg">
          {ARTIST_PROFILE.shortBio} Through 5-language cyphers, Karnataka’s first battle rap
          league (#BBQ1), and youth mentorship at rap hunts, Loud Silence builds platforms where
          the unheard can step up to the mic.
        </p>

        {/* Animated Signature / Soundwave SVG */}
        <div className="mt-10 max-w-md">
          <svg viewBox="0 0 420 56" fill="none" className="h-12 w-full" aria-hidden="true">
            <path
              ref={svgPathRef}
              d="M4 38 C 28 8, 48 50, 74 28 C 98 8, 118 48, 146 26 C 174 4, 198 52, 228 24 C 258 0, 282 50, 314 26 C 344 6, 376 42, 416 18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </header>

      {/* Impact Counters */}
      <section ref={countersRef} className="mx-auto max-w-7xl px-5 py-8 md:px-10">
        <div className="grid grid-cols-2 gap-8 border-y border-[var(--theme-border)] py-12 md:grid-cols-4">
          {IMPACT_COUNTERS.map((c) => (
            <div key={c.label}>
              <div
                data-counter-target={c.target}
                data-counter-suffix={c.suffix}
                className="font-[var(--font-display)] text-[clamp(36px,5vw,64px)] font-extrabold leading-none tracking-[-0.04em]"
              >
                {c.target}
                {c.suffix}
              </div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] opacity-65">
                {c.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Language Fusion Hairline Grid */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] opacity-65">
          Multilingual Craft · 5 Languages
        </span>
        <RevealGroup className="mt-8 grid grid-cols-1 border-t border-[var(--theme-border)] sm:grid-cols-2 lg:grid-cols-5">
          {ARTIST_PROFILE.languages.map((lang) => (
            <div
              key={lang.name}
              className="border-b border-[var(--theme-border)] py-6 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest opacity-55">
                {lang.script}
              </div>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl font-extrabold tracking-tight">
                {lang.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed opacity-75">{lang.note}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* Overlapping Scattered Draggable Polaroid Board */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] opacity-65">
              Interactive Archive · Drag Polaroids
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(30px,4.5vw,56px)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
              On The Ground In 080
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest opacity-55">
            Desktop: Drag &amp; Toss Photos
          </span>
        </div>

        <div
          ref={polaroidBoardRef}
          className="relative grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4 md:py-14"
        >
          {POLAROID_CARDS.map((card) => (
            <div
              key={card.id}
              data-polaroid
              data-base-rotate={card.rotate}
              data-cursor="DRAG"
              style={{ transform: `rotate(${card.rotate}deg)` }}
              className={`cursor-grab active:cursor-grabbing bg-[#f7f4ed] p-3 pb-6 text-[#0b0a0f] shadow-xl transition-shadow hover:shadow-2xl ${card.offsetClass}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-black/10">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover pointer-events-none"
                />
              </div>
              <div className="mt-3 font-[var(--font-display)] text-base font-bold leading-snug">
                {card.title}
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-black/60">
                {card.caption}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Bleed 3.6s Visibility-Aware Community Carousel */}
      <section ref={carouselRef} className="w-full py-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0a0f] text-[#f3efe7] md:aspect-[21/9]">
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === slideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.title}
                className="h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="mx-auto max-w-7xl px-5 md:px-10">
                <div className="absolute bottom-8 left-5 right-5 mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:left-10 md:right-10">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--theme-accent)]">
                      Highlight 0{idx + 1} / 0{CAROUSEL_SLIDES.length}
                    </span>
                    <h3 className="mt-1 font-[var(--font-display)] text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-white/75 sm:text-sm">{slide.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCarouselPaused((p) => !p)}
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-sm hover:border-[var(--theme-accent)]"
                  >
                    {carouselPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    {carouselPaused ? "Resume" : "Auto 3.6s"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ways to Partner — Hairline Sponsorship Tiers */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] opacity-65">
          2026 Sponsorship &amp; Patronage
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-[clamp(32px,5vw,68px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
          WAYS YOU CAN HELP &amp; PARTNER
        </h2>

        <div className="mt-12 grid grid-cols-1 border-y border-[var(--theme-border)] md:grid-cols-2 lg:grid-cols-4">
          {COLLABORATORS.sponsorshipTiers.map((tier, idx) => {
            const subject = encodeURIComponent(
              `[Loud Silence] ${tier.name} (${tier.budget}) Sponsorship Inquiry`
            );
            return (
              <a
                key={tier.id}
                href={`mailto:${ARTIST_PROFILE.contact.email}?subject=${subject}`}
                data-cursor="SPONSOR"
                className="group flex flex-col justify-between border-b border-[var(--theme-border)] py-8 transition-colors hover:bg-[#0b0a0f] hover:text-[#f3efe7] md:border-b-0 md:border-r md:px-6 md:last:border-r-0"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest opacity-60">
                    <span>Tier 0{idx + 1}</span>
                    <span>{tier.alignment}</span>
                  </div>
                  <h3 className="mt-5 font-[var(--font-display)] text-2xl font-extrabold uppercase tracking-tight">
                    {tier.name}
                  </h3>
                  <div className="mt-2 font-mono text-lg font-bold text-[#4a25aa] group-hover:text-[var(--theme-accent)]">
                    {tier.budget}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed opacity-80">{tier.note}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-current/15 pt-4 text-xs opacity-75">
                    {tier.deliverables.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                  <span>Inquire Tier</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Direct Album Vault (UPI Support) — morphs body to tone-dark */}
      <section ref={vaultSectionRef} className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div className="border-t border-b border-[var(--theme-border)] py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--theme-accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                Direct Fan Support · Album Vault
              </span>
              <h3 className="mt-3 font-[var(--font-display)] text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-4xl">
                Back The Independent 2026 Album
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--theme-muted)]">
                100% independent, zero-label-cut support via UPI. Every contributor unlocks mystery
                vault perks—unreleased cuts, Bengaluru guestlist access, and studio stems.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {COLLABORATORS.albumSupport.presetAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedUpiAmount(amt)}
                    className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                      selectedUpiAmount === amt
                        ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-[#0b0a0f] font-bold"
                        : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)]/50"
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyUpi}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] px-4 py-2 font-mono text-xs hover:border-[var(--theme-accent)]"
                >
                  {copiedUpi ? (
                    <Check className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedUpi ? "Copied UPI ID" : COLLABORATORS.albumSupport.upiId}
                </button>
                <a
                  href={`upi://pay?pa=${COLLABORATORS.albumSupport.upiId}&pn=${encodeURIComponent(
                    COLLABORATORS.albumSupport.upiName
                  )}&am=${selectedUpiAmount}&cu=INR`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent)] px-6 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0b0a0f] hover:opacity-90"
                >
                  Pay ₹{selectedUpiAmount} via UPI
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--theme-border)] pt-8 md:grid-cols-3">
            {COLLABORATORS.albumSupport.mysteryPerks.map((perk) => (
              <div key={perk.id}>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--theme-accent)]">
                  Perk {perk.id} · {perk.tags[0]}
                </div>
                <div className="mt-1.5 font-[var(--font-display)] text-xl font-bold">
                  {perk.title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--theme-muted)]">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterPortal
        headline="BEYOND THE MIC"
        nextLabel="Off-Field & Origins"
        nextHref="/off-field"
      />
    </div>
  );
}
