"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { dispatchVeilLift, isVeilLifted, prefersReducedMotion } from "@/lib/motion";

export function SubpageVeil() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [wipingOut, setWipingOut] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (pathname === "/" || completedRef.current || isVeilLifted()) {
      return;
    }

    if (prefersReducedMotion()) {
      completedRef.current = true;
      dispatchVeilLift();
      return;
    }

    setMounted(true);

    let outTimer: number | undefined;
    const readyTimer = window.setTimeout(() => {
      setWipingOut(true);
      outTimer = window.setTimeout(() => {
        completedRef.current = true;
        dispatchVeilLift();
        setMounted(false);
      }, 360);
    }, 80);

    return () => {
      window.clearTimeout(readyTimer);
      if (outTimer !== undefined) window.clearTimeout(outTimer);
    };
  }, [pathname]);

  if (!mounted) return null;

  return (
    <div
      data-page-veil=""
      className="fixed inset-0 z-[150] pointer-events-auto select-none"
      role="status"
      aria-label="Loading page"
    >
      <div
        className={`jj-wipe-panel transition-transform duration-[350ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] ${
          wipingOut ? "jj-wipe-panel--out" : "jj-wipe-panel--covered"
        }`}
      />
      <div
        className={`fixed inset-0 flex items-center justify-center transition-opacity duration-250 ${
          wipingOut ? "opacity-0" : "opacity-90"
        }`}
      >
        <BrandMark className="h-20 w-auto md:h-24 text-[var(--color-silver)]" />
      </div>
    </div>
  );
}
