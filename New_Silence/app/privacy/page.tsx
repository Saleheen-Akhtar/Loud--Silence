import type { Metadata } from "next";
import Link from "next/link";
import { ARTIST_PROFILE } from "@/data/loud-silence";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { DotReveal } from "@/components/core/DotReveal";
import { FooterPortal } from "@/components/core/FooterPortal";

export const metadata: Metadata = {
  title: "Privacy Policy · Loud Silence",
  description:
    "Privacy Policy for the official website of Loud Silence (Shubhankar Das), Bengaluru hip-hop artist.",
};

const SECTIONS = [
  {
    title: "Information We Collect",
    body: `When you reach out through the Inquiries or Partnerships pages, links open your own email client and your message arrives by email (${ARTIST_PROFILE.contact.email}) with your name and address. We do not store form submissions in an on-site database.`,
  },
  {
    title: "How We Use Information",
    body: "Inquiry emails are used solely to review and respond to booking, collaboration, media, or sponsorship requests. We do not sell, rent, or trade your personal information.",
  },
  {
    title: "Embedded Media & Third-Party Platforms",
    body: "This site links out to Spotify, YouTube, SoundCloud, Instagram, and UPI payment apps. When you interact with external platforms or embedded players, those services operate under their own privacy policies.",
  },
  {
    title: "Cookies & Analytics",
    body: "This website does not use invasive advertising cookies or cross-site ad trackers. Any aggregate traffic metrics are used strictly to monitor site performance.",
  },
  {
    title: "Contact & Data Requests",
    body: `You may request access to, correction of, or deletion of any correspondence by emailing ${ARTIST_PROFILE.contact.email}.`,
  },
];

export default function PrivacyPage() {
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
          Privacy Policy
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
          <Link href="/terms" className="text-[var(--theme-muted)] hover:text-[var(--theme-fg)]">
            Terms of Use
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
