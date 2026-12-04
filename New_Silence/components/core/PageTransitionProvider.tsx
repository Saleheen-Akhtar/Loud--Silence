"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { BrandMark } from "./BrandMark";
import {
  dispatchVeilLift,
  isTouchViewport,
  prefersReducedMotion,
  resetVeilLift,
} from "@/lib/motion";

interface PageTransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [active, setActive] = useState(false);
  const [mode, setMode] = useState<"desktop" | "mobile" | "fade">("desktop");
  const [mobilePhase, setMobilePhase] = useState<"in" | "covered" | "out">("in");

  const curtainRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const pendingResolveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

  const navigate = useCallback(
    async (href: string) => {
      if (isTransitioningRef.current) return;

      const targetUrl = new URL(href, window.location.origin);
      const currentFull = window.location.pathname + window.location.search;
      const targetFull = targetUrl.pathname + targetUrl.search;

      if (targetFull === currentFull) {
        if (targetUrl.hash) {
          document.querySelector(targetUrl.hash)?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      isTransitioningRef.current = true;
      resetVeilLift();

      if (prefersReducedMotion()) {
        setMode("fade");
        setActive(true);
        await new Promise((r) => setTimeout(r, 180));
        router.push(targetFull);
        await new Promise((r) => setTimeout(r, 180));
        dispatchVeilLift();
        setActive(false);
        isTransitioningRef.current = false;
        return;
      }

      if (isTouchViewport()) {
        setMode("mobile");
        setMobilePhase("in");
        setActive(true);

        requestAnimationFrame(() => {
          setMobilePhase("covered");
        });

        await new Promise((r) => setTimeout(r, 340));

        const navPromise = new Promise<void>((resolve) => {
          pendingResolveRef.current = resolve;
          window.setTimeout(resolve, 600);
        });
        router.push(targetFull);
        await navPromise;

        setMobilePhase("out");
        await new Promise((r) => setTimeout(r, 420));
        dispatchVeilLift();
        setActive(false);
        isTransitioningRef.current = false;
        return;
      }

      // Desktop: Fast 0.34s cover -> router.push -> 0.45s reveal (no counter, no forced hold)
      setMode("desktop");
      setActive(true);

      await new Promise<void>((r) => requestAnimationFrame(() => r()));
      const curtain = curtainRef.current;
      if (!curtain) {
        router.push(targetFull);
        setActive(false);
        isTransitioningRef.current = false;
        return;
      }

      const coverObj = { t: 0 };
      await new Promise<void>((resolve) => {
        gsap.to(coverObj, {
          t: 118,
          duration: 0.34,
          ease: "power2.inOut",
          onUpdate: () => {
            const t = coverObj.t;
            curtain.style.clipPath = `polygon(0 0, ${t}% 0, ${t - 18}% 100%, 0 100%)`;
          },
          onComplete: resolve,
        });
      });

      const routeWait = new Promise<void>((resolve) => {
        pendingResolveRef.current = resolve;
        window.setTimeout(resolve, 600);
      });

      router.push(targetFull);
      await routeWait;

      const revealObj = { t: 0 };
      await new Promise<void>((resolve) => {
        gsap.to(revealObj, {
          t: 118,
          duration: 0.45,
          ease: "power2.inOut",
          onUpdate: () => {
            const t = revealObj.t;
            curtain.style.clipPath = `polygon(${t}% 0, 100% 0, 100% 100%, ${t - 18}% 100%)`;
          },
          onComplete: resolve,
        });
      });

      curtain.style.clipPath = "";
      dispatchVeilLift();
      setActive(false);
      isTransitioningRef.current = false;
    },
    [router]
  );

  // Capture-phase <a> click interception
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      if (anchor.hasAttribute("download") || anchor.hasAttribute("data-no-transition")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(rawHref, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname.startsWith("/studio")) return;

      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) {
        return;
      }

      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [navigate]);

  return (
    <PageTransitionContext.Provider value={{ navigate, isTransitioning: active }}>
      {children}

      {active && (
        <div
          data-page-veil=""
          className="fixed inset-0 z-[9999] pointer-events-auto select-none"
          aria-hidden="true"
        >
          {mode === "desktop" && (
            <div
              ref={curtainRef}
              className="fixed inset-0 bg-[var(--color-ink-deep)] flex items-center justify-center"
              style={{ clipPath: "polygon(0 0, 0% 0, -18% 100%, 0 100%)" }}
            >
              <BrandMark className="h-20 w-auto md:h-24 text-[var(--color-silver)] opacity-85" />
            </div>
          )}

          {mode === "mobile" && (
            <div ref={curtainRef} className="fixed inset-0">
              <div
                className={`jj-wipe-panel ${
                  mobilePhase === "in"
                    ? "jj-wipe-panel--in"
                    : mobilePhase === "covered"
                    ? "jj-wipe-panel--covered"
                    : "jj-wipe-panel--out"
                }`}
              />
              <div
                className={`fixed inset-0 flex items-center justify-center transition-opacity duration-200 ${
                  mobilePhase === "covered" ? "opacity-90" : "opacity-0"
                }`}
              >
                <BrandMark className="h-20 w-auto text-[var(--color-silver)]" />
              </div>
            </div>
          )}

          {mode === "fade" && (
            <div className="fixed inset-0 bg-[var(--color-ink-deep)] transition-opacity duration-200 opacity-100" />
          )}
        </div>
      )}
    </PageTransitionContext.Provider>
  );
}
