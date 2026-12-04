"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

export interface FooterPortalProps {
  nextLabel?: string;
  nextHref?: string;
  headline?: string;
}

export function FooterPortal({
  nextLabel = "On-Field & Discography",
  nextHref = "/on-field",
  headline = "SILENCE INTO SOUND",
}: FooterPortalProps) {
  const footerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver for --fdp darkening & data-footer-active
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const prepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.documentElement.setAttribute("data-footer-prepared", "true");
          } else {
            document.documentElement.removeAttribute("data-footer-prepared");
          }
        });
      },
      { rootMargin: "2000px" }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            document.documentElement.setAttribute("data-footer-active", "true");
            document.documentElement.style.setProperty("--fdp", "1");
          } else {
            document.documentElement.removeAttribute("data-footer-active");
            document.documentElement.style.setProperty("--fdp", "0");
          }
        });
      },
      { threshold: [0, 0.25, 0.55, 0.85] }
    );

    prepObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      prepObserver.disconnect();
      activeObserver.disconnect();
      document.documentElement.removeAttribute("data-footer-active");
      document.documentElement.removeAttribute("data-footer-prepared");
      document.documentElement.style.setProperty("--fdp", "0");
    };
  }, []);

  // Mouse-tracking headline via rAF lerp (n += (target - n) * 0.06, ±4.5% vw)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let target = 0;
    let current = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const norm = (e.clientX / window.innerWidth) * 2 - 1; // -1..1
      target = norm * (window.innerWidth * 0.045);
    };

    const tick = () => {
      current += (target - current) * 0.06;
      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(${current.toFixed(2)}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-20 mt-28 min-h-[82vh] flex flex-col justify-between overflow-hidden px-5 pt-24 pb-16 md:px-12 md:pt-32 md:pb-20 text-[var(--color-paper)]"
    >
      <div className="mx-auto w-full max-w-6xl flex flex-col items-center text-center gap-10">

        {/* Floating Tilted Journal Teaser */}
        <Link
          href="/journal"
          data-cursor="OPEN JOURNAL"
          className="jj-footer-float group relative inline-flex flex-col items-center gap-2 px-6 py-3 text-center transition-opacity hover:opacity-100"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-white/60">
            <span>080 Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--theme-accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="font-editorial text-3xl sm:text-4xl text-white tracking-tight">
            Open the Journal
          </span>
          <span className="h-px w-24 bg-[var(--theme-accent)]/75 transition-all duration-300 group-hover:w-40" />
        </Link>

        {/* Next Chapter Pill CTA */}
        <Link
          href={nextHref}
          data-cursor="NEXT"
          className="group inline-flex items-center gap-5 rounded-full bg-[var(--theme-accent)] px-10 py-5 md:px-14 md:py-6 font-display text-xl sm:text-2xl md:text-4xl font-extrabold uppercase tracking-[-0.03em] text-white transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97] shadow-[0_0_60px_rgba(176,27,36,0.3)]"
        >
          <span>{nextLabel}</span>
          <ArrowUpRight className="h-6 w-6 md:h-8 md:w-8 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
        </Link>
      </div>

      {/* Edge-to-Edge Mouse-Tracking Oversized Headline */}
      <div className="mt-16 w-full overflow-hidden text-center">
        <div
          ref={headlineRef}
          className="font-display text-[14vw] md:text-[11.5vw] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-white/95 whitespace-nowrap select-none will-change-transform"
        >
          {headline}
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
        <span suppressHydrationWarning>© 2026 Loud Silence (Shubhankar Das)</span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://open.spotify.com/artist/6hO4iOQf1M1d0Q3w0V2y7x"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--theme-accent)] transition-colors"
          >
            Spotify
          </a>
          <a
            href="https://www.youtube.com/@LoudSilenceMusic"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--theme-accent)] transition-colors"
          >
            YouTube
          </a>
          <a
            href="https://www.instagram.com/loudsilence080/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--theme-accent)] transition-colors"
          >
            Instagram
          </a>
          <span className="text-white/20 hidden sm:inline">|</span>
          <Link href="/inquiries" className="hover:text-white transition-colors">
            Inquiries
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
