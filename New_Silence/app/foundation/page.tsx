import type { Metadata } from "next";
import { FoundationClient } from "@/components/funnel/FoundationClient";

export const metadata: Metadata = {
  title: "Foundation & Movement · Loud Silence",
  description:
    "Loud Silence's 5-language hip-hop movement in Bengaluru: #BBQ1 battle league, community cyphers, 2026 sponsorship tiers, and independent album support.",
};

export default function FoundationPage() {
  return <FoundationClient />;
}
