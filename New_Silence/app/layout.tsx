import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import { BackgroundLayers } from "@/components/core/BackgroundLayers";
import { LenisProvider } from "@/components/core/LenisProvider";
import { PageTransitionProvider } from "@/components/core/PageTransitionProvider";
import { HomeLoader } from "@/components/core/HomeLoader";
import { SubpageVeil } from "@/components/core/SubpageVeil";
import { Navbar } from "@/components/core/Navbar";
import { CustomCursor } from "@/components/core/CustomCursor";
import { SoundToggle } from "@/components/core/SoundToggle";
import { ScrollProgressPill } from "@/components/core/ScrollProgressPill";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Loud Silence — Shubhankar Das | 080 Bengaluru Hip-Hop",
  description:
    "Bangalore-based multilingual rapper turning pain into poetry and silence into sound. Official digital flagship for Loud Silence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body data-theme="home" className="min-h-full flex flex-col">
        <BackgroundLayers />
        <LenisProvider>
          <PageTransitionProvider>
            <HomeLoader />
            <SubpageVeil />
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <SoundToggle />
            <ScrollProgressPill />
            <CustomCursor />
          </PageTransitionProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
