import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { DotReveal } from "@/components/core/DotReveal";

export default function NotFound() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden flex flex-col items-center justify-center px-6 py-24 text-center bg-[#0b0a0f] text-[#f3efe7]">
      {/* Atmospheric Background Visual */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Image
          src="/images/silence.webp"
          alt="Loud Silence 404 Stage Atmosphere"
          fill
          sizes="100vw"
          className="object-cover grayscale"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(11,10,15,0.4) 0%, rgba(11,10,15,0.95) 80%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--theme-accent)] block">
          SIGNAL LOST · 404
        </span>
        <DotReveal
          as="h1"
          className="font-display text-6xl sm:text-8xl md:text-9xl font-extrabold uppercase tracking-tight leading-none"
        >
          Dead Mic
        </DotReveal>
        <p className="text-base sm:text-lg text-[#f3efe7]/75 max-w-md mx-auto font-light leading-relaxed">
          This frequency doesn&apos;t exist in the 080 archive. Return to the main stage or explore the catalog.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            data-cursor="interactive"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent)] text-[#0b0a0f] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return Home</span>
          </Link>
          <Link
            href="/on-field"
            data-cursor="interactive"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-[var(--theme-accent)] transition-colors"
          >
            <span>Explore Catalog</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
