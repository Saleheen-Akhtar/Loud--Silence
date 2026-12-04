"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgressPill() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-label={`Scroll progress ${progress}%`}
      className="fixed bottom-5 right-5 z-[80] md:bottom-7 md:right-10 inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3.5 py-2 backdrop-blur-md text-[var(--theme-fg)] pointer-events-none select-none"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
      <span className="font-mono text-[10px] tabular-nums tracking-[0.2em]">
        {String(progress).padStart(2, "0")}%
      </span>
    </div>
  );
}
