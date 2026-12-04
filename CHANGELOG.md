# Changelog

All notable changes to the **Loud Silence** web platform (`New_Silence` Next.js 16 + Turbopack + Tailwind CSS v4 + GSAP + Lenis) are documented in this file.

## [Unreleased] - 2026-12-04

### Added
- **New `New_Silence` Application Architecture (`New_Silence/`):**
  - Full multi-route Next.js 16 (App Router) experience covering `/`, `/on-field`, `/off-field`, `/partnerships`, `/foundation`, `/journal`, `/inquiries`, `/privacy`, and `/terms`.
  - **Preloader-to-Navbar Wordmark Animation (`HomeLoader.tsx` & `Navbar.tsx`):**
    - Replaced the `LS` monogram preloader with a letter-by-letter **`LOUD SILENCE`** wordmark that rises in and illuminates sequentially (`00%` to `100%`).
    - Added a smooth GSAP FLIP-style glide-and-scale transition that moves **`LOUD SILENCE`** from the center preloader directly into the top-left navbar slot while simultaneously triggering the hero entrance.
  - **Editorial Hero Stage (`HeroStage.tsx`):**
    - 4-line editorial serif headline (`WHERE / silence / BECOMES / SOUND`) with a slow, deliberate line-by-line reveal (`stagger: 0.24`, `duration: 0.95`, `power4.out`) and subtle blur-to-sharp ease.
    - 7 layered hero photography/artwork tiles positioned over the typography with gentle cursor parallax and a natural scroll-scrubbed sequential shrink-and-disappear animation.
  - **Home & Funnel Sections:**
    - `SignatureMoments`, `QuotePullSection`, `CollaborationsRail`, `WorldMosaic`, `LegacyManifesto`, `FooterPortal`, `LenisProvider`, `PageTransitionProvider`, `SoundToggle`, `ScrollProgressPill`, and `CustomCursor`.
- **Sponsor & Admin Flows:**
  - Added `/sponsor`, `/admin`, `SponsorFlow.tsx`, and `AdminDashboardClient.tsx`.
- **Tailwind CSS v4 + pnpm Workspace Configuration:**
  - Configured `turbopack.root` in `New_Silence/next.config.ts`.
  - Added `New_Silence/postcss.config.mjs` with `@tailwindcss/postcss` and switched package management to `pnpm` (`pnpm-lock.yaml`).

### Changed
- **Brand Accent Color (`app/globals.css` & components):**
  - Replaced bright yellow (`#f2e500` / `#e8ff00`) accents across the entire site with dark crimson red (`#b01b24` / `--theme-accent`).
- **Collaborations Rail (`CollaborationsRail.tsx` & `data/loud-silence.ts`):**
  - Resized the right-hand preview card to a balanced `aspect-[16/10] lg:h-[380px]` frame.
  - Replaced logo graphics (`wanandaf-logo.webp`, `max-urban-rap-hunt.webp`) with live cypher photography (`wanandaf-cypher-3.webp`, `wanandaf-cypher-1.webp`).
- **Scrolling & Typography Cleanup:**
  - Removed `pin: true` / `pinSpacing: true` from `HeroStage.tsx` and tuned `LenisProvider.tsx` (`wheelMultiplier: 1.0`, `lerp: 0.1`) to eliminate scroll trapping.
  - Removed the `( 01 )` vertical scroll waypoint stem from `HeroStage.tsx`.
  - Removed all `//` eyebrow prefixes across components, pages, and `data/loud-silence.ts`.

### Removed
- Removed the temporary Three.js CD section (`DiscographyCdStage.tsx` and `Disc3DCanvas.tsx`) and its import from `New_Silence/app/page.tsx`.
