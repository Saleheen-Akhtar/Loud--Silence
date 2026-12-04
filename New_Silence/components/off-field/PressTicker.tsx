"use client";

import React from "react";

const OUTLETS = [
  "Red Bull India",
  "Rolling Stone India",
  "LURU Magazine",
  "Deccan Chronicle",
  "Guinness World Records",
  "MAX URB_N",
  "NewsTrail India",
  "Wanandaf Cyphers",
  "Project DEFY",
  "Royal Stag",
];

export function PressTicker() {
  return (
    <section
      data-tone="light"
      data-section="off-field-ticker"
      aria-label="Featured press and cultural partners"
      className="relative overflow-hidden border-y border-[var(--theme-border)] py-12"
    >
      <style>{`
        @keyframes jj-brand-ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .jj-brand-ticker { animation: none !important; }
        }
      `}</style>

      <div
        className="jj-brand-ticker flex w-max select-none items-center"
        style={{ animation: "jj-brand-ticker 70s linear infinite" }}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-12 px-6"
          >
            {OUTLETS.map((outlet) => (
              <span
                key={`${dup}-${outlet}`}
                className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--theme-fg)] opacity-80 md:text-4xl"
              >
                {outlet}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
