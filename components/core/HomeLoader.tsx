"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { dispatchVeilLift, HERO_READY_EVENT, prefersReducedMotion } from "@/lib/motion";

const LOUD_CHARS = "LOUD".split("");
const SILENCE_CHARS = "SILENCE".split("");
const TOTAL_CHARS = LOUD_CHARS.length + SILENCE_CHARS.length;

export function HomeLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(true);
  const [phase, setPhase] = useState<"loading" | "wiping" | "done">("loading");
  const [percent, setPercent] = useState(0);
  const [stalled, setStalled] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const counterRef = useRef<HTMLDivElement>(null);
  const progressObj = useRef({ value: 0 });
  const completedRef = useRef(false);

  useEffect(() => {
    // Only run HomeLoader on initial landing on "/"
    if (pathname !== "/") {
      setMounted(false);
      return;
    }
    if (completedRef.current) {
      return;
    }

    if (prefersReducedMotion()) {
      completedRef.current = true;
      dispatchVeilLift();
      setPhase("done");
      setMounted(false);
      return;
    }

    let cancelled = false;
    let fontsReady = false;
    let heroReady = false;
    let holdTimer: number | undefined;
    let flyTl: gsap.core.Timeline | undefined;

    progressObj.current.value = 0;

    // Hide navbar wordmark while loader wordmark is active/flying
    const navBrand = document.querySelector<HTMLElement>("[data-nav-brand]");
    if (navBrand) {
      gsap.set(navBrand, { opacity: 0 });
    }

    // Letter-by-letter initial rise-in
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (letters.length > 0) {
      gsap.set(letters, { yPercent: 115, opacity: 0 });
      gsap.to(letters, {
        yPercent: 0,
        opacity: 0.22,
        stagger: 0.04,
        duration: 0.55,
        ease: "power3.out",
      });
    }

    const updateProgress = (val: number) => {
      if (cancelled) return;
      const p = Math.max(0, Math.min(100, val));
      setPercent(Math.round(p));

      // Illuminate letters sequentially as progress climbs 0 -> 100
      const activeFloat = (p / 100) * TOTAL_CHARS;
      letters.forEach((el, idx) => {
        const diff = activeFloat - idx;
        const letterOpacity = diff >= 1 ? 1 : diff > 0 ? 0.22 + diff * 0.78 : 0.22;
        el.style.opacity = String(letterOpacity);
      });
    };

    const runFlyToNavbar = () => {
      if (cancelled) return;
      setPhase("wiping");
      completedRef.current = true;

      const wordmarkEl = wordmarkRef.current;
      const backdropEl = backdropRef.current;
      const counterEl = counterRef.current;
      const targetEl = document.querySelector<HTMLElement>("[data-nav-brand]");

      // Trigger hero line-by-line reveal slightly after wordmark starts rising up
      let veilDispatched = false;
      const triggerHero = () => {
        if (!veilDispatched) {
          veilDispatched = true;
          dispatchVeilLift();
        }
      };

      flyTl = gsap.timeline({
        onComplete: () => {
          if (cancelled) return;
          triggerHero();
          if (targetEl) {
            gsap.set(targetEl, { opacity: 1 });
          }
          setPhase("done");
          setMounted(false);
        },
      });

      if (counterEl) {
        flyTl.to(counterEl, { opacity: 0, y: 10, duration: 0.28, ease: "power2.out" }, 0);
      }

      if (backdropEl) {
        flyTl.to(backdropEl, { opacity: 0, duration: 0.95, ease: "power2.inOut" }, 0.12);
      }

      if (wordmarkEl && targetEl) {
        const fromRect = wordmarkEl.getBoundingClientRect();
        const toRect = targetEl.getBoundingClientRect();
        const targetScale = toRect.width / Math.max(1, fromRect.width);
        const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
        const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

        flyTl.to(
          wordmarkEl,
          {
            x: dx,
            y: dy,
            scale: targetScale,
            duration: 1.0,
            ease: "power3.inOut",
            transformOrigin: "center center",
          },
          0.05
        );
      } else if (wordmarkEl) {
        flyTl.to(wordmarkEl, { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.1);
      }

      // Start slow hero text line-by-line reveal while the wordmark ascends
      flyTl.call(triggerHero, undefined, 0.42);
    };

    const finishLoad = () => {
      if (cancelled) return;
      gsap.to(progressObj.current, {
        value: 100,
        duration: 0.72,
        ease: "power2.inOut",
        onUpdate: () => updateProgress(progressObj.current.value),
        onComplete: () => {
          if (cancelled) return;
          holdTimer = window.setTimeout(runFlyToNavbar, 180);
        },
      });
    };

    const checkReady = () => {
      if (fontsReady && heroReady) {
        finishLoad();
      } else if (fontsReady || heroReady) {
        gsap.to(progressObj.current, {
          value: 68,
          duration: 0.5,
          ease: "power2.out",
          onUpdate: () => updateProgress(progressObj.current.value),
        });
      }
    };

    // Initial ramp
    gsap.to(progressObj.current, {
      value: 34,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => updateProgress(progressObj.current.value),
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        checkReady();
      });
    } else {
      fontsReady = true;
    }

    const onHeroReady = () => {
      heroReady = true;
      checkReady();
    };
    window.addEventListener(HERO_READY_EVENT, onHeroReady, { once: true });

    // Fallback readiness if page has no async 3D hero emitting HERO_READY_EVENT
    const fallbackTimer = window.setTimeout(() => {
      heroReady = true;
      checkReady();
    }, 950);

    // 20s stall safeguard
    const stallTimer = window.setTimeout(() => {
      if (!cancelled) setStalled(true);
    }, 20000);

    return () => {
      cancelled = true;
      gsap.killTweensOf(progressObj.current);
      gsap.killTweensOf(letters);
      flyTl?.kill();
      window.removeEventListener(HERO_READY_EVENT, onHeroReady);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(stallTimer);
      if (holdTimer !== undefined) window.clearTimeout(holdTimer);
      const nb = document.querySelector<HTMLElement>("[data-nav-brand]");
      if (nb) gsap.set(nb, { opacity: 1 });
    };
  }, [pathname]);

  if (!mounted || phase === "done") return null;

  return (
    <div
      ref={rootRef}
      data-home-loader=""
      data-loader-phase={phase}
      data-loader-retry={stalled ? "true" : undefined}
      className={`fixed inset-0 z-[100] select-none text-[var(--color-paper)] ${
        phase === "wiping" ? "pointer-events-none" : "pointer-events-auto"
      }`}
      aria-label="Loading Loud Silence"
      role="status"
    >
      {/* Dark backdrop that fades out as hero reveals */}
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-[#0b0a0f] will-change-[opacity]"
      />

      {/* Centered content */}
      <div className="fixed inset-0 flex flex-col items-center justify-center gap-6 px-4">
        {/* Letter-by-letter wordmark that flies to [data-nav-brand] */}
        <div
          ref={wordmarkRef}
          data-loader-wordmark=""
          className="relative inline-flex items-baseline gap-2.5 sm:gap-3.5 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-none whitespace-nowrap will-change-transform"
        >
          <span className="inline-flex overflow-hidden">
            {LOUD_CHARS.map((ch, i) => (
              <span
                key={`loud-${i}`}
                ref={(el) => {
                  letterRefs.current[i] = el;
                }}
                className="inline-block will-change-transform"
              >
                {ch}
              </span>
            ))}
          </span>

          <span className="inline-flex overflow-hidden text-[var(--theme-accent)]">
            {SILENCE_CHARS.map((ch, i) => (
              <span
                key={`silence-${i}`}
                ref={(el) => {
                  letterRefs.current[LOUD_CHARS.length + i] = el;
                }}
                className="inline-block will-change-transform"
              >
                {ch}
              </span>
            ))}
          </span>
        </div>

        <div ref={counterRef} className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs tracking-[0.22em] tabular-nums text-[var(--color-paper)]/75">
            {String(percent).padStart(2, "0")}%
          </span>
          {stalled && (
            <button
              type="button"
              onClick={() => {
                const nb = document.querySelector<HTMLElement>("[data-nav-brand]");
                if (nb) gsap.set(nb, { opacity: 1 });
                dispatchVeilLift();
                setPhase("done");
                setMounted(false);
              }}
              className="mt-2 rounded-full border border-white/25 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white/80 hover:bg-white hover:text-black transition-colors"
            >
              Enter Site
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
