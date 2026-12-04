# Changelog

All notable changes to the **Loud Silence** web platform (`New_Silence` — Next.js 16 + Turbopack + Tailwind CSS v4 + GSAP + Lenis) are documented in this file.

## [Unreleased] - 2026-12-04

### Added
- **Multi-Route Next.js 16 App Router Architecture:**
  - Routes for `/`, `/on-field`, `/off-field`, `/partnerships`, `/foundation`, `/journal`, `/inquiries`, `/privacy`, and `/terms`.
- **Preloader-to-Navbar Wordmark Animation (`HomeLoader.tsx` & `Navbar.tsx`):**
  - Replaced the `LS` monogram preloader with a letter-by-letter **`LOUD SILENCE`** wordmark that rises in and illuminates sequentially (`00%` to `100%`).
  - Added a GSAP FLIP-style glide-and-scale transition that moves **`LOUD SILENCE`** from the center preloader directly into the top-left navbar slot while triggering the hero entrance.
- **Editorial Hero Stage (`HeroStage.tsx`):**
  - 4-line editorial serif headline (`WHERE / silence / BECOMES / SOUND`) with a slow line-by-line reveal (`stagger: 0.24`, `duration: 0.95`, `power4.out`) and subtle blur-to-sharp ease.
  - 7 layered hero photography/artwork tiles positioned over the typography with gentle cursor parallax and a natural scroll-scrubbed sequential shrink-and-disappear animation.
- **Tailwind CSS v4 + pnpm Configuration:**
  - Configured `turbopack.root` in `next.config.ts`.
  - Added `postcss.config.mjs` with `@tailwindcss/postcss` and `pnpm-lock.yaml`.

### Changed
- **Brand Accent Color (`app/globals.css` & components):**
  - Replaced bright yellow (`#f2e500` / `#e8ff00`) accents with dark crimson red (`#b01b24` / `--theme-accent`).
- **Collaborations Rail (`CollaborationsRail.tsx` & `data/loud-silence.ts`):**
  - Resized the right-hand preview card to `aspect-[16/10] lg:h-[380px]`.
  - Replaced logo graphics (`wanandaf-logo.webp`, `max-urban-rap-hunt.webp`) with live cypher photography (`wanandaf-cypher-3.webp`, `wanandaf-cypher-1.webp`).
- **Scrolling & Typography Cleanup:**
  - Removed `pin: true` / `pinSpacing: true` from `HeroStage.tsx` and tuned `LenisProvider.tsx` (`wheelMultiplier: 1.0`, `lerp: 0.1`) to eliminate scroll trapping.
  - Removed the `( 01 )` vertical scroll waypoint stem from `HeroStage.tsx`.
  - Removed all `//` eyebrow prefixes across components, pages, and `data/loud-silence.ts`.
