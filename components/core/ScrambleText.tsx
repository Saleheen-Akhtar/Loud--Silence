"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  scrambleOnMount?: boolean;
}

export function ScrambleText({
  text,
  className = "",
  triggerOnHover = true,
  scrambleOnMount = false,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const startScramble = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) window.clearInterval(timerRef.current);

    let iteration = 0;
    const total = text.length;

    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.45;
      if (iteration >= total) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 33); // ~30fps stepped reveal
  }, [text]);

  useEffect(() => {
    setDisplay(text);
    if (scrambleOnMount) {
      startScramble();
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text, scrambleOnMount, startScramble]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
      onFocus={triggerOnHover ? startScramble : undefined}
    >
      {display}
    </span>
  );
}
