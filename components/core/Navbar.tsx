"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

const PRIMARY_LINKS = [
  { label: "Home", href: "/", tag: "00" },
  { label: "On-Field", href: "/on-field", tag: "01" },
  { label: "Off-Field", href: "/off-field", tag: "02" },
  { label: "Partnerships", href: "/partnerships", tag: "03" },
  { label: "Foundation", href: "/foundation", tag: "04" },
  { label: "Journal", href: "/journal", tag: "05" },
  { label: "Inquiries", href: "/inquiries", tag: "06" },
];

const SOCIAL_LINKS = [
  { label: "Spotify", href: "https://open.spotify.com/artist/6hO4iOQf1M1d0Q3w0V2y7x" },
  { label: "YouTube", href: "https://www.youtube.com/@LoudSilenceMusic" },
  { label: "Instagram", href: "https://www.instagram.com/loudsilence080/" },
  { label: "X / Twitter", href: "https://x.com/loudsilence080" },
];

type Pt = [number, number];

// Closed bars: two horizontal 2px-tall bars in viewBox="0 0 30 13"
const TOP_CLOSED: Pt[] = [
  [0, 2],
  [30, 2],
  [30, 4],
  [0, 4],
];
const BOT_CLOSED: Pt[] = [
  [0, 9],
  [30, 9],
  [30, 11],
  [0, 11],
];

// Open X: rotated diagonal bars meeting at center (15, 6.5)
const TOP_OPEN: Pt[] = [
  [5, 0.5],
  [26.5, 11],
  [25, 12.5],
  [3.5, 2],
];
const BOT_OPEN: Pt[] = [
  [3.5, 11],
  [25, 0.5],
  [26.5, 2],
  [5, 12.5],
];

function ptsToPath(pts: Pt[]): string {
  return `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")} Z`;
}

function interpolatePolygonPolar(from: Pt[], to: Pt[], t: number): Pt[] {
  const centroid = (pts: Pt[]): Pt => {
    const sx = pts.reduce((acc, p) => acc + p[0], 0) / pts.length;
    const sy = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
    return [sx, sy];
  };
  const cFrom = centroid(from);
  const cTo = centroid(to);

  return from.map((p, i) => {
    const q = to[i];
    const dx1 = p[0] - cFrom[0];
    const dy1 = p[1] - cFrom[1];
    const dx2 = q[0] - cTo[0];
    const dy2 = q[1] - cTo[1];

    const r1 = Math.hypot(dx1, dy1);
    const r2 = Math.hypot(dx2, dy2);
    const a1 = Math.atan2(dy1, dx1);
    let a2 = Math.atan2(dy2, dx2);

    while (a2 - a1 > Math.PI) a2 -= Math.PI * 2;
    while (a2 - a1 < -Math.PI) a2 += Math.PI * 2;

    const r = r1 + (r2 - r1) * t;
    const a = a1 + (a2 - a1) * t;
    const cx = cFrom[0] + (cTo[0] - cFrom[0]) * t;
    const cy = cFrom[1] + (cTo[1] - cFrom[1]) * t;

    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
}

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const topBarRef = useRef<SVGPathElement>(null);
  const botBarRef = useRef<SVGPathElement>(null);
  const morphObj = useRef({ t: 0 });

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll & morph hamburger SVG via GSAP
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    const targetT = menuOpen ? 1 : 0;
    const applyPaths = (t: number) => {
      if (topBarRef.current) {
        topBarRef.current.setAttribute("d", ptsToPath(interpolatePolygonPolar(TOP_CLOSED, TOP_OPEN, t)));
      }
      if (botBarRef.current) {
        botBarRef.current.setAttribute("d", ptsToPath(interpolatePolygonPolar(BOT_CLOSED, BOT_OPEN, t)));
      }
    };

    if (prefersReducedMotion()) {
      morphObj.current.t = targetT;
      applyPaths(targetT);
      return;
    }

    const tween = gsap.to(morphObj.current, {
      t: targetT,
      duration: 0.45,
      ease: "power3.inOut",
      onUpdate: () => applyPaths(morphObj.current.t),
    });

    return () => {
      tween.kill();
    };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        data-nav=""
        className="fixed top-0 left-0 right-0 z-[90] flex items-center justify-between px-5 py-5 md:px-10 md:py-7 pointer-events-none"
      >
        <Link
          href="/"
          aria-label="Loud Silence — Home"
          className="jj-nav-logo pointer-events-auto inline-flex items-center text-[var(--theme-fg)] hover:scale-105 active:scale-95"
          data-cursor="HOME"
        >
          <span
            data-nav-brand=""
            className="inline-flex items-baseline gap-1.5 font-display text-base sm:text-lg md:text-xl font-extrabold uppercase tracking-[-0.03em] leading-none whitespace-nowrap"
          >
            <span>LOUD</span>
            <span className="text-[var(--theme-accent)]">SILENCE</span>
          </span>
        </Link>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          data-menu-open={menuOpen ? "true" : "false"}
          data-cursor={menuOpen ? "CLOSE" : "MENU"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="jj-nav-trigger pointer-events-auto relative z-[95] flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] backdrop-blur-md text-[var(--theme-fg)] transition-colors duration-300 hover:border-[var(--theme-fg)]/40"
        >
          <svg
            viewBox="0 0 30 13"
            className="h-3.5 w-6 overflow-visible fill-current"
            aria-hidden="true"
          >
            <path
              ref={topBarRef}
              className="hamburger-bar hamburger-bar--top"
              d={ptsToPath(TOP_CLOSED)}
            />
            <path
              ref={botBarRef}
              className="hamburger-bar hamburger-bar--bot"
              d={ptsToPath(BOT_CLOSED)}
            />
          </svg>
        </button>
      </header>

      {/* Fullscreen #site-navigation Overlay */}
      <nav
        id="site-navigation"
        aria-label="Primary Navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[85] flex flex-col justify-between bg-[var(--color-ink-deep)] px-6 pt-24 pb-8 md:px-14 md:pt-28 md:pb-12 text-[var(--color-paper)] transition-[opacity,visibility] duration-500 ${
          menuOpen ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 my-auto">
          <ul className="md:col-span-8 flex flex-col gap-1 md:gap-2">
            {PRIMARY_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="menu-link group relative inline-flex items-baseline gap-4 py-1"
                    data-cursor="OPEN"
                  >
                    <span className="font-mono text-xs tracking-[0.2em] text-white/40 group-hover:text-[var(--color-accent)] transition-colors">
                      {item.tag}
                    </span>
                    <span className="menu-link-lift relative font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.96]">
                      {/* Base outline / muted layer */}
                      <span className={isActive ? "text-[var(--color-accent)]" : "text-white/25"}>
                        {item.label}
                      </span>
                      {/* Diagonal clip-path fill layer */}
                      <span
                        aria-hidden="true"
                        className="menu-link-fill absolute inset-0 text-[var(--color-paper)]"
                      >
                        {item.label}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="md:col-span-4 flex flex-col justify-end gap-8 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:pl-10 md:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45 mb-3">
                Origin &amp; Mantra
              </p>
              <p className="text-sm leading-relaxed text-white/75 max-w-xs">
                Shubhankar Das — Bengaluru (080) multilingual lyricist, emcee &amp; battle rap
                pioneer. Turning pain into poetry and silence into sound.
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45 mb-3">
                Channels
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-wider text-white/80 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {social.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
          <span>Loud Silence · Cottonpet 080</span>
          <div className="flex items-center gap-6">
            <Link href="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
