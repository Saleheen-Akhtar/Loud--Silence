"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, MapPin, Mail } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { FooterPortal } from "@/components/core/FooterPortal";
import { InquiryRoutingGrid } from "./InquiryRoutingGrid";

export function InquiriesClient() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", "tone-dark");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <SubpageVeil />

      <header className="mx-auto max-w-7xl px-5 pt-32 pb-6 md:px-10 md:pt-44">
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--theme-accent)]">
          Management &amp; Direct Line · 080
        </span>
        <DotReveal
          as="h1"
          waitForVeil
          className="mt-4 font-[var(--font-display)] text-[clamp(44px,10.5vw,148px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
        >
          INQUIRIES
        </DotReveal>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--theme-muted)] md:text-lg">
          {ARTIST_PROFILE.contact.location} Whether you’re booking a festival stage, pitching a
          brand campaign, or sending a beat pack, route your message directly below.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] px-4 py-2 font-mono text-xs hover:border-[var(--theme-accent)]"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            ) : (
              <Mail className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            )}
            <span>{copiedEmail ? "Email Copied" : ARTIST_PROFILE.contact.email}</span>
            <Copy className="h-3 w-3 opacity-60" />
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] px-4 py-2 font-mono text-xs text-[var(--theme-muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            {ARTIST_PROFILE.origin}
          </span>
        </div>
      </header>

      <InquiryRoutingGrid
        heading="SELECT YOUR LANE"
        subheading="Hover any card to focus, pick your inquiry topic, and launch a pre-addressed email to Loud Silence management."
      />

      <FooterPortal
        headline="BACK TO THE ROOTS"
        nextLabel="Movement & Foundation"
        nextHref="/foundation"
      />
    </div>
  );
}
