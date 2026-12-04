import type { Metadata } from "next";
import { Suspense } from "react";
import { JournalClient } from "@/components/funnel/JournalClient";

export const metadata: Metadata = {
  title: "Journal · Loud Silence",
  description:
    "Spatial archive of Loud Silence's live milestones, #BBQ1 battle league, LURU Magazine Issue #5, music videos, and Bengaluru 080 cyphers.",
};

export default function JournalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-[0.25em] opacity-60">
          Loading 080 Archive...
        </div>
      }
    >
      <JournalClient />
    </Suspense>
  );
}
