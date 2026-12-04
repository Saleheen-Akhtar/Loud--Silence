import type { Metadata } from "next";
import Link from "next/link";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { FooterPortal } from "@/components/core/FooterPortal";

export const metadata: Metadata = {
  title: "Terms of Use · Loud Silence",
  description:
    "Terms of Use governing the official website of Loud Silence (Shubhankar Das).",
};

const SECTIONS = [
  {
    title: "About This Site",
    body: `This is the official personal website and portfolio of ${ARTIST_PROFILE.name} (${ARTIST_PROFILE.realName}), based in ${ARTIST_PROFILE.origin}. Third-party festival, brand, and media marks displayed in case studies belong to their respective owners.`,
  },
  {
    title: "Intellectual Property",
    body: "All original audio previews, photography, lyrics, show dossiers, and design assets on this site are owned by or licensed to Loud Silence. Personal, non-commercial viewing is welcome; commercial reproduction or redistribution requires written permission.",
  },
  {
    title: "Inquiries & Bookings",
    body: "Messages sent via email links on the Inquiries, Partnerships, or Foundation pages do not create a binding contract, booking confirmation, or endorsement obligation until confirmed in writing by management.",
  },
  {
    title: "Disclaimers & Updates",
    body: "This site is provided on an 'as is' basis. Show dates, release metadata, and partnership details may be updated without prior notice.",
  },
];

export default function TermsPage() {
  return (
    <div className="relative min-h-screen">
      <SubpageVeil />

      <main className="mx-auto max-w-3xl px-5 pt-32 pb-16 md:px-10 md:pt-44">
        <span className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--theme-accent)]">
          Legal · Loud Silence (Shubhankar Das)
        </span>
        <DotReveal
          as="h1"
          waitForVeil
          className="mt-3 font-[var(--font-display)] text-4xl font-extrabold uppercase tracking-tight sm:text-6xl"
        >
          Terms of Use
        </DotReveal>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[var(--theme-muted)]">
          Last updated 2026 · {ARTIST_PROFILE.origin}
        </p>

        <div className="mt-12 space-y-10 border-t border-[var(--theme-border)] pt-10">
          {SECTIONS.map((sec) => (
            <section key={sec.title} className="space-y-2.5">
              <h2 className="font-[var(--font-display)] text-xl font-bold">{sec.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--theme-muted)] sm:text-base">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex gap-6 font-mono text-xs uppercase tracking-widest">
          <Link href="/inquiries" className="text-[var(--theme-accent)] hover:underline">
            Go to Inquiries
          </Link>
          <Link href="/privacy" className="text-[var(--theme-muted)] hover:text-[var(--theme-fg)]">
            Privacy Policy
          </Link>
        </div>
      </main>

      <FooterPortal
        headline="SILENCE INTO SOUND"
        nextLabel="Home Overview"
        nextHref="/"
      />
    </div>
  );
}
