import type { Metadata } from "next";
import { OffFieldHero } from "@/components/off-field/OffFieldHero";
import { TypewriterManifesto } from "@/components/off-field/TypewriterManifesto";
import { PillarShowcase } from "@/components/off-field/PillarShowcase";
import { PressTicker } from "@/components/off-field/PressTicker";
import { FooterPortal } from "@/components/core/FooterPortal";

export const metadata: Metadata = {
  title: "Off-Field & Craft · Loud Silence",
  description:
    "Cottonpet roots, 5-language rap architecture, MAX URB_N streetwear, Wanandaf cyphers, and the 8-video visual vault.",
};

export default function OffFieldPage() {
  return (
    <div className="relative flex flex-col">
      <OffFieldHero />
      <TypewriterManifesto />
      <PillarShowcase />
      <PressTicker />
      <FooterPortal
        nextLabel="080 Movement & Support"
        nextHref="/foundation"
        headline="5 LANGUAGES ONE VOICE"
      />
    </div>
  );
}
