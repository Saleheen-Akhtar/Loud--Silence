import type { Metadata } from "next";
import { HeroStage } from "@/components/home/HeroStage";
import { SignatureMoments } from "@/components/home/SignatureMoments";
import { QuotePullSection } from "@/components/home/QuotePullSection";
import { CollaborationsRail } from "@/components/home/CollaborationsRail";
import { WorldMosaic } from "@/components/home/WorldMosaic";
import { LegacyManifesto } from "@/components/home/LegacyManifesto";

export const metadata: Metadata = {
  title: "Loud Silence — Shubhankar Das | 080 Bengaluru Hip-Hop",
  description:
    "Bangalore-based multilingual rapper, freestyler, and battle rap pioneer turning pain into poetry and silence into sound.",
};

export default function HomePage() {
  return (
    <div className="relative w-full">
      <HeroStage />
      <SignatureMoments />
      <QuotePullSection />
      <CollaborationsRail />
      <WorldMosaic />
      <LegacyManifesto />
    </div>
  );
}
