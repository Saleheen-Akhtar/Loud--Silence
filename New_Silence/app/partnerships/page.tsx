import type { Metadata } from "next";
import { PartnershipsClient } from "@/components/funnel/PartnershipsClient";

export const metadata: Metadata = {
  title: "Partnerships · Loud Silence",
  description:
    "Brand collaborations, national tours, and collective partnerships with Loud Silence (Shubhankar Das) — MAX URB_N, Royal Stag, Red Bull, LURU Magazine, and Wanandaf.",
};

export default function PartnershipsPage() {
  return <PartnershipsClient />;
}
