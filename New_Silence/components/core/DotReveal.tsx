"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchViewport, isVeilLifted, prefersReducedMotion, VEIL_LIFT_EVENT } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface DotRevealProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";
  className?: string;
  style?: React.CSSProperties;
  waitForVeil?: boolean;
  perLine?: boolean;
  delay?: number;
}

interface DotParticle {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  threshold: number;
}

export function DotReveal({
  children,
  as: Tag = "h2",
  className = "",
  style,
  waitForVeil = false,
  perLine = true,
  delay = 0,
}: DotRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    if (prefersReducedMotion()) {
      textEl.style.clipPath = "none";
      textEl.style.opacity = "1";
      return;
    }

    let triggered = false;
    let st: ScrollTrigger | null = null;
    let rafId = 0;

    const runReveal = () => {
      if (triggered) return;
      triggered = true;

      const computed = window.getComputedStyle(textEl);
      const fontSize = parseFloat(computed.fontSize) || 48;
      const isLargeDesktop = fontSize >= 48 && !isTouchViewport();
      const baseDuration = fontSize >= 48 ? 1.15 : 0.85;

      // Optional Canvas Halftone Particle Layer for >= 64px desktop headings
      const canvas = canvasRef.current;
      if (isLargeDesktop && canvas) {
        const rect = textEl.getBoundingClientRect();
        const width = Math.max(1, Math.floor(rect.width));
        const height = Math.max(1, Math.floor(rect.height));

        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const offCtx = offscreen.getContext("2d");

        if (offCtx) {
          offCtx.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
          offCtx.fillStyle = computed.color || "#f3efe7";
          offCtx.textBaseline = "top";
          const lineHeight = parseFloat(computed.lineHeight) || fontSize * 1.05;
          const lines = (textEl.innerText || "").split("\n");
          lines.forEach((line, idx) => {
            offCtx.fillText(line.trim(), 0, idx * lineHeight);
          });

          const imgData = offCtx.getImageData(0, 0, width, height).data;
          const step = Math.max(2.4, fontSize / 44);
          const dots: DotParticle[] = [];

          for (let y = 0; y < height; y += step) {
            for (let x = 0; x < width; x += step) {
              const px = Math.floor(x);
              const py = Math.floor(y);
              const idx = (py * width + px) * 4;
              if (imgData[idx + 3] > 128) {
                const slantOffset = 0.18 * width * (y / height);
                const threshold = (x + slantOffset) / (width * 1.18) + 0.1 * Math.random();
                dots.push({
                  x,
                  y,
                  r: imgData[idx],
                  g: imgData[idx + 1],
                  b: imgData[idx + 2],
                  threshold,
                });
              }
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx && dots.length > 0) {
            const startTime = performance.now() + delay * 1000;
            const totalMs = baseDuration * 1000;

            const renderDots = (now: number) => {
              const elapsed = now - startTime;
              if (elapsed < 0) {
                rafId = requestAnimationFrame(renderDots);
                return;
              }
              const p = Math.min(1, elapsed / totalMs);
              ctx.clearRect(0, 0, width, height);

              for (let i = 0; i < dots.length; i++) {
                const d = dots[i];
                const localP = Math.max(0, Math.min(1, (p * 1.25 - d.threshold) * 3.5));
                if (localP <= 0 || localP >= 1) continue;

                const radius = (0.086 + (0.179 - 0.086) * localP) * step;
                const cr = Math.round(46 + (d.r - 46) * localP);
                const cg = Math.round(43 + (d.g - 43) * localP);
                const cb = Math.round(51 + (d.b - 51) * localP);

                ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
                ctx.beginPath();
                ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
                ctx.fill();
              }

              if (p < 1) {
                rafId = requestAnimationFrame(renderDots);
              } else {
                ctx.clearRect(0, 0, width, height);
              }
            };

            rafId = requestAnimationFrame(renderDots);
          }
        }
      }

      // Diagonal Clip-Path Text Wipe
      const lines = textEl.querySelectorAll<HTMLElement>("[data-dot-line]");
      const targets = perLine && lines.length > 0 ? Array.from(lines) : [textEl];

      targets.forEach((el, idx) => {
        const obj = { t: 0 };
        gsap.to(obj, {
          t: 118,
          duration: baseDuration,
          delay: delay + idx * 0.16,
          ease: "power1.inOut",
          onUpdate: () => {
            const t = obj.t;
            el.style.clipPath = `polygon(0 0, ${t}% 0, ${t - 18}% 100%, 0 100%)`;
          },
          onComplete: () => {
            el.style.clipPath = "none";
          },
        });
      });
    };

    // Set initial clipped state
    const lines = textEl.querySelectorAll<HTMLElement>("[data-dot-line]");
    if (perLine && lines.length > 0) {
      lines.forEach((l) => {
        l.style.clipPath = "polygon(0 0, 0% 0, -18% 100%, 0 100%)";
      });
    } else {
      textEl.style.clipPath = "polygon(0 0, 0% 0, -18% 100%, 0 100%)";
    }

    const setupTrigger = () => {
      st = ScrollTrigger.create({
        trigger: container,
        start: "top 85%",
        once: true,
        onEnter: runReveal,
      });
      // If already in view on mount
      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        runReveal();
      }
    };

    const onVeilLift = () => {
      setupTrigger();
    };

    if (waitForVeil && !isVeilLifted()) {
      window.addEventListener(VEIL_LIFT_EVENT, onVeilLift, { once: true });
    } else {
      setupTrigger();
    }

    return () => {
      window.removeEventListener(VEIL_LIFT_EVENT, onVeilLift);
      st?.kill();
      cancelAnimationFrame(rafId);
    };
  }, [waitForVeil, perLine, delay]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <Tag ref={textRef as React.RefObject<never>} className={className} style={style}>
        {children}
      </Tag>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
