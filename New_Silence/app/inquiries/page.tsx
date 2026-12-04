import type { Metadata } from "next";
import { InquiriesClient } from "@/components/funnel/InquiriesClient";

export const metadata: Metadata = {
  title: "Inquiries · Loud Silence",
  description:
    "Book Loud Silence (Shubhankar Das) for live shows, submit beats/demos, or inquire about 2026 brand partnerships and sponsorships.",
};

export default function InquiriesPage() {
  return <InquiriesClient />;
}
