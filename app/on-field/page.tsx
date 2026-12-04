import type { Metadata } from "next";
import { OnFieldHero } from "@/components/on-field/OnFieldHero";
import { CareerStatsAndCatalog } from "@/components/on-field/CareerStatsAndCatalog";
import { RecordsMarquee } from "@/components/on-field/RecordsMarquee";
import { InfluenceAndReels } from "@/components/on-field/InfluenceAndReels";
import { FooterPortal } from "@/components/core/FooterPortal";

export const metadata: Metadata = {
  title: "On-Field & Discography · Loud Silence",
  description:
    "12 Spotify releases, 19 live show dossiers, 5-language lyricism, and flagship performance films from Shubhankar Das (Loud Silence).",
};

export default function OnFieldPage() {
  return (
    <div className="relative flex flex-col">
      <OnFieldHero />
      <CareerStatsAndCatalog />
      <RecordsMarquee />
      <InfluenceAndReels />
      <FooterPortal
        nextLabel="Off-Field & Craft"
        nextHref="/off-field"
        headline="BENGALURU TO THE WORLD"
      />
    </div>
  );
}
