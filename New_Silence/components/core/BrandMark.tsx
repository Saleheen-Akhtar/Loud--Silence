import React from "react";

interface BrandMarkProps {
  className?: string;
  clipId?: string;
  fillProgress?: number; // 0..1 when used with clipId
}

/**
 * Geometric Loud Silence ("LS") monogram mark.
 * Designed on a 38x44 viewBox so it can be used both as a crisp nav mark
 * and with a vertical clipPath fill inside the HomeLoader and SubpageVeil.
 */
export function BrandMark({ className = "w-8 h-9", clipId, fillProgress }: BrandMarkProps) {
  const shapes = (
    <>
      {/* Architectural L-pillar */}
      <path d="M4 3H12.5V31.5H23.5V39H4V3Z" />
      {/* Interlocking S-bolt / soundwave blade */}
      <path d="M17.5 3H34V10.5H24.8L34 21.5V39H15.5V31.5H26.2L17.5 20.8V3Z" />
      {/* 080 Accent Node */}
      <rect x="27.5" y="13.5" width="6.5" height="4.5" />
    </>
  );

  if (clipId) {
    const progress = Math.max(0, Math.min(1, fillProgress ?? 0));
    const rectHeight = 44 * progress;
    const rectY = 44 * (1 - progress);

    return (
      <svg
        viewBox="0 0 38 44"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect
              data-clip-rect
              x="0"
              y={rectY}
              width="38"
              height={rectHeight}
            />
          </clipPath>
        </defs>
        {/* Background track */}
        <g opacity="0.18">{shapes}</g>
        {/* Animated fill */}
        <g clipPath={`url(#${clipId})`}>{shapes}</g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 38 44"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {shapes}
    </svg>
  );
}
