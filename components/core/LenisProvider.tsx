"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchViewport, prefersReducedMotion, VEIL_LIFT_EVENT } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface LenisContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const touch = isTouchViewport();

    if (reduced || touch) {
      lenisRef.current = null;
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.1,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  // [data-tone] ScrollTrigger morphing across route changes
  useEffect(() => {
    const applyDefaultTheme = () => {
      const firstTone = document.querySelector<HTMLElement>("[data-tone]");
      if (firstTone?.dataset.tone) {
        document.body.dataset.theme = firstTone.dataset.tone;
      } else {
        document.body.dataset.theme = pathname === "/" ? "home" : "tone-dark";
      }
    };

    applyDefaultTheme();

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-tone]");
      sections.forEach((section) => {
        const tone = section.dataset.tone;
        if (!tone) return;

        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => {
            document.body.dataset.theme = tone;
          },
          onEnterBack: () => {
            document.body.dataset.theme = tone;
          },
        });
      });
    });

    const handleVeilLift = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener(VEIL_LIFT_EVENT, handleVeilLift);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.removeEventListener(VEIL_LIFT_EVENT, handleVeilLift);
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [pathname]);

  const scrollTo: LenisContextValue["scrollTo"] = (target, options) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, options);
      return;
    }
    if (typeof window === "undefined") return;
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: options?.immediate ? "auto" : "smooth" });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: options?.immediate ? "auto" : "smooth" });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: options?.immediate ? "auto" : "smooth" });
    }
  };

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
