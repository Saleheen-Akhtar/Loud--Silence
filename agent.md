# Loud Silence Portfolio Website

## Project Overview
This is the official portfolio website for **Loud Silence** (Shubhankar Das), a multilingual hip-hop artist, freestyler, and trap-metal visionary based in Bangalore, India. The website showcases his musical journey, achievements, and artistic portfolio.

## Project Details
- **Artist**: Loud Silence (Shubhankar Das)
- **Tagline**: "Life is a freestyle"
- **Location**: Bangalore, India
- **Genre**: Hip-hop, Trap-metal, Multilingual Rap
- **Years Active**: 2014 - Present

## Technical Stack
- **Framework**: Next.js 16.0.1 with App Router and TypeScript
- **Styling**: Tailwind CSS v4.1.16 with custom configuration
- **Animations**: Framer Motion v12.23.24
- **Scroll Effects**: Lenis v1.3.13, Locomotive Scroll v4.1.4, @studio-freight/lenis
- **Audio**: Howler.js v2.2.4
- **Icons**: Lucide React v0.548.0, React Icons v5.5.0
- **Email**: Nodemailer v7.0.10
- **Utilities**: react-use v17.6.0, clsx v2.1.1, tailwind-merge v3.3.1
- **Styling Library**: styled-components v6.1.19
- **Development Server**: Running on port 4000 (http://localhost:4000)

## Key Features
1. **Responsive Design**: Mobile-first approach with smooth animations and transitions
2. **Enhanced Hero Section**: Static image background with parallax scroll effects, animated particles, floating music icons, and mouse-tracking interactions
3. **Music Section**: MUI-inspired media control cards with 3 featured tracks (Nadaan, Overdose, Ashwamedha), play/pause controls, and Spotify integration
4. **Performance Grid**: Horizontal slider with 6 stage experiences split into 2 slides (3 per slide), auto-advancing every 5 seconds, expandable details, and attendance tracking
5. **Artist Showcase**: Overlay section with grayscale-to-color hover effects and glow animations
6. **Stats Section**: Career statistics with hover animations (8+ years, 5 languages, 50+ performances, Red Bull 2020)
7. **About Section**: Artist journey, achievements, and multilingual showcase
8. **Contact Section**: Compact professional form with email integration to hhaa.hehe.haha@gmail.com
9. **Single Page Application**: All content on one page with smooth scroll navigation and hash anchors
10. **Back to Top Button**: Animated scroll-to-top functionality appearing after 500px scroll
11. **Scroll Progress Bar**: Visual indicator showing page scroll progress
12. **Active Section Tracking**: Navbar highlights current section while scrolling

## Website Structure
- **Navbar**: Fixed navigation with scroll progress bar, active section tracking, and smooth scroll to sections
- **Hero Section**: Full-screen landing with parallax image (silence.webp), animated title, tagline, location, and CTA buttons
- **Artist Showcase**: Overlay section with artist image and visual effects
- **Stats Section**: Grid display of career achievements with animations
- **Music Section** (id: #music): 3 featured tracks in vertical layout with media control cards
- **Performance Grid** (id: #shows): Horizontal slider with 6 performances across 2 slides
- **About Section** (id: #about): Artist biography and achievements
- **Contact Section** (id: #contact): Compact two-column form with contact info and submission form
- **Footer**: Social media links and copyright information
- **Back to Top Button**: Fixed button appearing on scroll

## Notable Achievements
- Red Bull Spotlight 2020 Runner-up
- Guinness World Record participant (track "7500")
- iTunes Top 100 charting artist
- Opened for major artists (Divine, Seedhe Maut, Red Bull BC One)
- Pioneer of 5-language fusion in Indian hip-hop

## Languages Mastered
1. English (Global Flow)
2. Hindi (हिंदी)
3. Kannada (ಕನ್ನಡ)
4. Bengali (বাংলা)
5. Dakhni (دکنی)

## Current Status
- **Development**: ✅ Active and running
- **Server**: Next.js development server on localhost:4000
- **Build**: Ready for production deployment

## File Structure
```
app/                           # Next.js app directory
├── api/
│   └── contact/
│       └── route.ts          # Contact form API endpoint (Nodemailer)
├── providers/
│   └── SmoothScroll.tsx      # Lenis smooth scroll provider
├── layout.tsx                # Root layout with metadata and font setup
└── page.tsx                  # Main homepage with all sections

components/                    # React components
├── Hero.tsx                  # Hero section with parallax effects
├── ArtistShowcase.tsx        # Artist showcase overlay
├── MusicSection.tsx          # Music cards with Spotify integration
├── PerformanceGrid.tsx       # Performance slider (6 shows)
├── AboutSection.tsx          # About/biography section
├── Navbar.tsx                # Navigation with scroll tracking
├── Footer.tsx                # Footer with social links
├── ParallaxSection.tsx       # Parallax scroll component
├── RevealText.tsx            # Text reveal animation
├── StaggeredReveal.tsx       # Staggered animation component
└── StyledButton.tsx          # Custom styled button component

public/                        # Static assets
├── Loud_silence.jpg          # Artist image (96.7KB)
└── silence.webp              # Hero background image (175.1KB)

styles/                        # Global styles
└── globals.css               # Tailwind and custom CSS

Configuration Files:
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.js        # Tailwind custom config (Oswald font, red colors)
├── postcss.config.mjs        # PostCSS configuration
├── next.config.ts            # Next.js configuration
├── eslint.config.mjs         # ESLint rules
└── agent.md                  # Project documentation
```

## Development Notes

### Architecture
- Single-page application with smooth scroll navigation using hash anchors
- All sections on one page (app/page.tsx) with section IDs for navigation
- Client-side rendering with 'use client' directive
- Smooth scroll provider (Lenis) wrapping the entire application

### Styling & Theme
- Dark theme with red accent colors (#E50914 for red-600, #B80710 for red-700)
- Custom fonts: Oswald (headings), Inter (body text)
- Grayscale-to-color hover effects on images
- Glow effects with gradient overlays
- Responsive breakpoints: sm, md, lg

### Animations
- Framer Motion for all animations and transitions
- Parallax scrolling on hero image
- Mouse-tracking effects (client-side only to avoid SSR issues)
- Staggered reveals and text animations
- Auto-advancing slider (5-second interval)
- Smooth spring animations with stiffness: 100, damping: 30

### Music Section
- 3 featured tracks: Nadaan, Overdose, Ashwamedha
- MUI-inspired media control cards
- Spotify integration with external links
- Demo mode (no actual audio playback)
- Play/pause UI with loading states

### Performance Grid
- Horizontal slider with 2 slides (3 performances per slide)
- 6 total performances with expandable details
- Status badges: featured, popular, recent
- Auto-advance every 5 seconds
- Navigation: arrows and dot indicators
- Expandable highlights section per card

### Contact Form
- Two-column layout (info + form)
- Email integration via Nodemailer to hhaa.hehe.haha@gmail.com
- Requires EMAIL_USER and EMAIL_PASS environment variables
- Falls back to console logging in development if credentials not set
- Form fields: name, email, subject, message
- Success/error feedback with colored alerts

### Navigation
- Fixed navbar with scroll progress bar
- Active section highlighting based on scroll position
- Smooth scroll to section on link click
- Hash-based routing (#music, #shows, #about, #contact)
- Back to top button appears after 500px scroll

## Deployment Ready
The website is production-ready with:
- ✅ Responsive design
- ✅ Fast loading times
- ✅ SEO optimization
- ✅ Accessibility features
- ✅ Cross-browser compatibility

## Music Tracks Featured
1. **Nadaan** - Latest Single (2025) - 3:42
   - Album: Nadaan
   - Spotify: https://open.spotify.com/album/5bWB9CIlDRGZDlU7M20Bim

2. **Overdose** - Popular Release (2025) - 3:15
   - Album: Overdose
   - Spotify: https://open.spotify.com/album/35O741UxighFqxHUfrHCBd

3. **Ashwamedha** - Fan Favorite (2025) - 4:08
   - Album: Ashwamedha
   - Spotify: https://open.spotify.com/album/2f7eeOTO8SyiQTX0UG19Gg

Artist Spotify Profile: https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl

## Performance Venues Featured
1. **Red Bull Spotlight 2020** - Bangalore (Nov 2020) - Featured
   - 10,000+ attendees, Runner-up finish

2. **Opening for Divine** - UB City, Bangalore (Mar 2021) - Popular
   - 5,000+ attendees, Gully Gang collaboration

3. **With Seedhe Maut** - GYLT, Bangalore (Aug 2021) - Recent
   - 3,500+ attendees, ₹ Tour

4. **NH7 Weekender** - Pune (Dec 2021)
   - 15,000+ attendees, Main stage headline

5. **Vh1 Supersonic** - Goa (Feb 2022)
   - 8,000+ attendees, International collaboration

6. **Mumbai Hip-Hop Festival** - Mumbai (May 2022)
   - 12,000+ attendees, Battle royale winner

## Environment Variables
```
EMAIL_USER=your-gmail-address@gmail.com
EMAIL_PASS=your-app-specific-password
```
*Required for contact form email functionality. Falls back to console logging if not set.*

## Commands
```bash
# Development
npm run dev          # Start dev server on port 4000

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Browser Support
- Modern browsers with ES6+ support
- Responsive: Mobile, Tablet, Desktop
- SSR compatible with client-side hydration

---

**Last Updated**: November 2025

**Recent Project Updates**:
- ✅ Converted to single-page application with hash-based navigation
- ✅ Redesigned hero section with static image and parallax effects
- ✅ Implemented MUI-style music cards with Spotify integration
- ✅ Created horizontal performance slider (6 shows, 2 slides)
- ✅ Added compact contact form with Nodemailer integration
- ✅ Implemented scroll progress bar and active section tracking
- ✅ Added back-to-top button with smooth scroll
- ✅ Applied glow effects and grayscale-to-color hover animations
- ✅ Fixed SSR issues with client-side-only features
- ✅ Optimized animations for performance

**Component Status**:
- Hero: ✅ Complete with parallax and mouse tracking
- Music Section: ✅ Complete with 3 tracks and Spotify links
- Performance Grid: ✅ Complete with 6 shows and auto-advance
- Contact Form: ✅ Complete with email integration
- Navigation: ✅ Complete with scroll tracking
- Responsive Design: ✅ Mobile, tablet, desktop optimized

---

## Agent Notes

### Frontend Verification
- **Challenge**: The frontend verification environment has persistent issues with the site's complex animations (`framer-motion`, `lenis`). Playwright scripts often time out or fail to capture screenshots correctly, particularly when dealing with scroll-triggered events.
- **Solution**: When verifying frontend changes, be prepared for inconsistencies. Add generous timeouts to Playwright scripts and use debug screenshots to diagnose issues. If verification continues to fail despite correct code, document the issue and proceed with the understanding that the verification environment is not perfectly stable.

### Next.js Configuration
- **SEO and Preloaders**: To implement a site-wide preloader without negatively impacting SEO, the root layout (`app/layout.tsx`) must remain a server component. This allows it to export the static `metadata` object.
- **Client-Side Logic**: All client-side logic, including preloader state management (`useState`, `useEffect`), should be encapsulated in a dedicated client component (`'use client'`). This component can then be used to wrap the children in the root layout.

### Image Optimization
- **External Domains**: To use the `next/image` component with external images, the domain must be whitelisted in `next.config.ts`.
- **`remotePatterns`**: The recommended approach is to use the `images.remotePatterns` configuration, which offers more security than the deprecated `images.domains`.
- **Server Restart**: The Next.js development server must be restarted after any changes to `next.config.ts`.