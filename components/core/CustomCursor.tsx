"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) return;

    setEnabled(true);
    const el = cursorRef.current;
    if (!el) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.88 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });

    let isVisible = false;

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      if (!isVisible) {
        isVisible = true;
        gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "power3.out" });
      }

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = target?.dataset.cursor || "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => {
      isVisible = false;
      gsap.to(el, { scale: 0.88, autoAlpha: 0, duration: 0.18, ease: "power2.out" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[9990] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
        label
          ? "h-12 min-w-12 px-3 bg-[var(--theme-accent)] border-[var(--theme-accent)] text-white shadow-lg"
          : "h-4 w-4 border-[var(--theme-fg)]/60 bg-[var(--theme-fg)]/10 backdrop-blur-[1px]"
      }`}
    >
      {label && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}
