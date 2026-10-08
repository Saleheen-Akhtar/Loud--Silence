'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Play,
  Disc,
  Radio,
  Film,
  Sparkles,
  Headphones,
  SkipBack,
  SkipForward,
  LayoutGrid,
  ListMusic,
  ChevronUp
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface TrackItem {
  id: number;
  code: string;
  catalogNo: string;
  title: string;
  artists: string;
  recordType: 'Latest Single' | 'Lead Single' | 'Collaboration' | 'Cypher Anthem';
  releaseDate: string;
  year: string;
  duration: string;
  bpm: string;
  pressing: string;
  sonicSignature: string;
  pullQuote: string;
  cover: string;
  spotifyUrl: string;
  spotifyEmbedUrl: string;
  spotifyRestricted?: boolean;
  youtubeId?: string;
  localAudioSrc?: string;
  languages: string;
  description: string;
}

interface VideoItem {
  id: string;
  code: string;
  frameCode: string;
  timecode: string;
  title: string;
  subtitle: string;
  credits: string;
  year: string;
  tag: string;
}

const tracks: TrackItem[] = [
  {
    id: 1,
    code: 'LS-REC // 01',
    catalogNo: 'CAT# 080-26A',
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    recordType: 'Latest Single',
    releaseDate: 'Aug 14, 2026',
    year: '2026',
    duration: '3:43',
    bpm: '140 BPM // ARENA CUT',
    pressing: 'FIRST PRESSING // STEREO',
    sonicSignature: 'Cinematic Trap × Anthemic Hook',
    pullQuote: 'From the basement cyphers of 080 to the global stage—no cosigns required.',
    cover: '/music/show-me-to-the-world.jpg',
    spotifyUrl: 'https://open.spotify.com/track/6JcMNOVlspXKaoOaZwqfly',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/6JcMNOVlspXKaoOaZwqfly?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'The August 2026 release with xzeus—expansive production meeting arena-ready hooks and unapologetic ambition from the 080 underground to the global stage.'
  },
  {
    id: 2,
    code: 'LS-REC // 02',
    catalogNo: 'CAT# 080-25D',
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    recordType: 'Lead Single',
    releaseDate: 'Sep 26, 2025',
    year: '2025',
    duration: '2:59',
    bpm: '124 BPM // NOCTURNAL',
    pressing: 'HEAVYWEIGHT 180G WAX',
    sonicSignature: 'Haunting Melodic Boom-Bap',
    pullQuote:
      'Confessional Hindi & Urdu penmanship dissecting vulnerability and the price of staying real.',
    cover: '/music/nadaan.jpg',
    spotifyUrl: 'https://open.spotify.com/track/3TuJFBlZHiJiLgRvXHp8Fy',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/3TuJFBlZHiJiLgRvXHp8Fy?utm_source=generator&theme=0',
    spotifyRestricted: true,
    youtubeId: 'aPBeKIlocz8',
    languages: 'Hindi / Urdu',
    description:
      'Produced by Kyzer, "Nadaan" pairs haunting melodic pockets with raw, confessional Hindi/Urdu lyricism—exploring vulnerability, betrayal, and the cost of staying real.'
  },
  {
    id: 3,
    code: 'LS-REC // 03',
    catalogNo: 'CAT# 080-25C',
    title: 'Overdose',
    artists: 'Mc Blue × Loud Silence × Vrun',
    recordType: 'Collaboration',
    releaseDate: 'May 08, 2025',
    year: '2025',
    duration: '2:48',
    bpm: '150 BPM // HIGH VOLTAGE',
    pressing: 'CLUB DUB // 45 RPM',
    sonicSignature: 'Sub-Heavy 808s × Rapid Cadence',
    pullQuote: 'Three distinct vocal textures colliding over relentless sub-bass pressure.',
    cover: '/music/overdose.jpg',
    spotifyUrl: 'https://open.spotify.com/track/69MQgftzAJr3MfBxmJcF1x',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/69MQgftzAJr3MfBxmJcF1x?utm_source=generator&theme=0',
    languages: 'Multilingual',
    description:
      'A high-adrenaline three-way linkup with Mc Blue and Vrun built on relentless 808s, rapid cadence switches, and nocturnal street energy.'
  },
  {
    id: 4,
    code: 'LS-REC // 04',
    catalogNo: 'CAT# 080-25B',
    title: 'Ashwamedha',
    artists: 'Loud Silence × Demixx Beats × Gravity',
    recordType: 'Collaboration',
    releaseDate: 'Mar 15, 2025',
    year: '2025',
    duration: '2:47',
    bpm: '146 BPM // WAR CRY',
    pressing: 'LIMITED RED SPLATTER',
    sonicSignature: 'Vedic Mythos × Aggressive Chopper',
    pullQuote:
      'Unchallenged sovereignty—Loud Silence, Gravity, and Demixx Beats on a lyrical warpath.',
    cover: '/music/ashwamedha.jpg',
    spotifyUrl: 'https://open.spotify.com/track/314THKofbpVnFr1NV7Y8mB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/314THKofbpVnFr1NV7Y8mB?utm_source=generator&theme=0',
    languages: 'Hindi / English / Sanskrit Refs',
    description:
      'Named after the ancient Vedic horse-sacrifice ritual of unchallenged sovereignty, Loud Silence links with Demixx Beats and Gravity for a ferocious lyrical war cry.'
  },
  {
    id: 5,
    code: 'LS-REC // 05',
    catalogNo: 'CAT# 080-25A',
    title: "Writer's Block",
    artists: 'Loud Silence × Demixx Beats',
    recordType: 'Lead Single',
    releaseDate: 'Feb 20, 2025',
    year: '2025',
    duration: '3:12',
    bpm: '156 BPM // 750 WPM PEAK',
    pressing: 'STUDIO MASTER EDITION',
    sonicSignature: 'Double-Time Technical Clinic',
    pullQuote:
      'Turning creative paralysis into a breathless clinic of internal rhymes and double-time pockets.',
    cover: '/music/writers-block.jpg',
    spotifyUrl: 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/0pZ7P7swRSTuaFTmscDxcN?utm_source=generator&theme=0',
    youtubeId: '3fLtcFwUZEA',
    localAudioSrc: "/Writer's-Block.mp3",
    languages: 'English / Hindi',
    description:
      'Produced by Demixx Beats, "Writer\'s Block" turns creative paralysis into a clinic of multi-syllable schemes, internal rhymes, and breathless double-time execution.'
  },
  {
    id: 6,
    code: 'LS-REC // 06',
    catalogNo: 'CAT# 080-24B',
    title: 'H O G (High On Greatness)',
    artists: 'Loud Silence',
    recordType: 'Lead Single',
    releaseDate: 'May 15, 2024',
    year: '2024',
    duration: '3:49',
    bpm: '132 BPM // ANTHEM',
    pressing: '080 SOLO PRESSING',
    sonicSignature: 'Raw Self-Assertion × Boom-Bap',
    pullQuote: 'Ten years of sweat from Cottonpet alleys to national festival stages.',
    cover: '/music/high-on-greatness.jpg',
    spotifyUrl: 'https://open.spotify.com/track/4scPbrFF0Wjrzb31iuPOP8',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4scPbrFF0Wjrzb31iuPOP8?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Nearly four minutes of unfiltered self-assertion—tracing a decade of grinding in Bengaluru from Cottonpet lanes to national touring stages.'
  },
  {
    id: 7,
    code: 'LS-REC // 07',
    catalogNo: 'CAT# 080-24A',
    title: 'Purple Papers',
    artists: 'Raathee × J.K Jeevan × Loud Silence × Yaaru',
    recordType: 'Collaboration',
    releaseDate: 'Apr 19, 2024',
    year: '2024',
    duration: '3:39',
    bpm: '94 BPM // SMOKY BOOM-BAP',
    pressing: 'SOUTH INDIA POSSE CUT',
    sonicSignature: '4-Language Underground Cypher',
    pullQuote: 'Kannada, Tamil, Hindi, and English verses rolled into one late-night session.',
    cover: '/music/purple-papers.jpg',
    spotifyUrl: 'https://open.spotify.com/track/2khGmQVj83x5gtxJyzgulZ',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/2khGmQVj83x5gtxJyzgulZ?utm_source=generator&theme=0',
    languages: 'Kannada / Tamil / English / Hindi',
    description:
      'A South Indian underground posse cut uniting Raathee, J.K Jeevan, Loud Silence, and Yaaru across regional languages and smoky boom-bap textures.'
  },
  {
    id: 8,
    code: 'LS-REC // 08',
    catalogNo: 'CAT# 080-23A',
    title: 'Hogey',
    artists: 'A Spikey × Loud Silence × Hi-Polar',
    recordType: 'Collaboration',
    releaseDate: 'Aug 07, 2023',
    year: '2023',
    duration: '2:34',
    bpm: '144 BPM // STREET BANGER',
    pressing: 'BENGALURU SLANG EDITION',
    sonicSignature: 'Kannada × Dakhni × Heavy Bass',
    pullQuote: 'Pure 080 street vernacular—when the smoke clears, it is already over.',
    cover: '/music/hogey.jpg',
    spotifyUrl: 'https://open.spotify.com/track/1dpbtaXrFGTlXL2HVxAFWz',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/1dpbtaXrFGTlXL2HVxAFWz?utm_source=generator&theme=0',
    languages: 'Kannada / Dakhni / English',
    description:
      'Rooted in classic Bengaluru street slang ("Hogey" — smoke/it\'s over), A Spikey, Loud Silence, and Hi-Polar trade razor-sharp verses over heavy bass.'
  },
  {
    id: 9,
    code: 'LS-REC // 09',
    catalogNo: 'CAT# 080-21C',
    title: 'Hashtag',
    artists: 'Loud Silence × Pasha Bhai × Akx × Demixx',
    recordType: 'Collaboration',
    releaseDate: 'Jun 18, 2021',
    year: '2021',
    duration: '3:39',
    bpm: '138 BPM // 080 LINKUP',
    pressing: 'ARCHIVE PRESSING // 2021',
    sonicSignature: 'Dakhni × Hindi × English Street Cut',
    pullQuote: 'Loud Silence, Pasha Bhai, and Akx locking in over Demixx Beats percussion.',
    cover: '/music/hashtag.jpg',
    spotifyUrl: 'https://open.spotify.com/track/070V8GFCPWYjwee7ng61sm',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/070V8GFCPWYjwee7ng61sm?utm_source=generator&theme=0',
    youtubeId: 'Wl9u4nlmcmQ',
    languages: 'Dakhni / Hindi / Kannada / English',
    description:
      'An iconic 080 underground linkup bringing together Loud Silence, Dakhni pioneer Pasha Bhai, and Akx over Demixx Beats production.'
  },
  {
    id: 10,
    code: 'LS-REC // 10',
    catalogNo: 'CAT# 080-21B',
    title: '7 Sins',
    artists: 'Loud Silence × King Sinister × Demixx × VAR!N',
    recordType: 'Collaboration',
    releaseDate: 'Mar 26, 2021',
    year: '2021',
    duration: '2:35',
    bpm: '148 BPM // DARK SURGICAL',
    pressing: 'OBSIDIAN WAX // 2021',
    sonicSignature: 'Horrorcore-Tinged Technical Rap',
    pullQuote: 'Dissecting human vices bar by bar with Bengaluru OG King Sinister.',
    cover: '/music/7-sins.jpg',
    spotifyUrl: 'https://open.spotify.com/track/7nHWZR2apIXl7smr6P17tn',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/7nHWZR2apIXl7smr6P17tn?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Dark, aggressive, and technically surgical—Loud Silence and Bengaluru OG King Sinister dissect human vices over menacing Demixx & VAR!N production.'
  },
  {
    id: 11,
    code: 'LS-REC // 11',
    catalogNo: 'CAT# 080-21A',
    title: 'Night Show',
    artists:
      'Loud Silence × Siyaahi × A-Gan × MC Headshot × The Rhyming Man × RSHN × Ankith Gupta × VAR!N',
    recordType: 'Cypher Anthem',
    releaseDate: 'Feb 05, 2021',
    year: '2021',
    duration: '5:24',
    bpm: '130 BPM // 8-MC POSSE CUT',
    pressing: 'ROLLING STONE FEATURED LP',
    sonicSignature: '5-Minute Pan-India Cypher Marathon',
    pullQuote: 'Spotlit by Rolling Stone India—eight emcees trading verses across state borders.',
    cover: '/music/night-show.jpg',
    spotifyUrl: 'https://open.spotify.com/track/4HC4VCiUBvISrqRSLPF7DI',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4HC4VCiUBvISrqRSLPF7DI?utm_source=generator&theme=0',
    languages: 'Pan-India Multilingual',
    description:
      'Featured in Rolling Stone India—a monumental 5-minute-plus pan-Indian posse cut led by Loud Silence alongside Siyaahi, MC Headshot, Ankith Gupta, and VAR!N.'
  },
  {
    id: 12,
    code: 'LS-REC // 12',
    catalogNo: 'CAT# 080-20A',
    title: 'Tower Of Babel 2.0',
    artists: 'Pasha Bhai × A.V.P × Loud Silence × Luthor × King Sinister × Agaahi',
    recordType: 'Cypher Anthem',
    releaseDate: 'Jan 28, 2020',
    year: '2020',
    duration: '5:17',
    bpm: '126 BPM // FOUNDATION STONE',
    pressing: 'FOUNDING MANIFESTO WAX',
    sonicSignature: '6 Emcees × 5 Languages × 1 Mic',
    pullQuote:
      'The founding recorded document of the Tower of Babel multilingual hip-hop movement.',
    cover: '/music/tower-of-babel-2.jpg',
    spotifyUrl: 'https://open.spotify.com/track/4JVLJU2cPIHbv41vhHKkmB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4JVLJU2cPIHbv41vhHKkmB?utm_source=generator&theme=0',
    youtubeId: 'BrJ88zdqLfM',
    languages: 'Kannada / Dakhni / Tamil / Hindi / English',
    description:
      'The recorded manifesto of Bengaluru\'s "Tower of Babel" cypher movement—six emcees spitting across languages and religions on a single 5-minute track.'
  }
];

const videoVault: VideoItem[] = [
  {
    id: 'aPBeKIlocz8',
    code: 'VID // 01',
    frameCode: 'FRAME 01A',
    timecode: '02:59',
    title: 'Nadaan (Official Music Video)',
    subtitle: 'Directed visual for Nadaan — raw emotion and nocturnal street cinematography.',
    credits: 'Loud Silence • Prod. by Kyzer',
    year: '2025',
    tag: 'OFFICIAL VIDEO'
  },
  {
    id: '3fLtcFwUZEA',
    code: 'VID // 02',
    frameCode: 'FRAME 02A',
    timecode: '03:12',
    title: "Writer's Block",
    subtitle: 'High-density lyrical performance visual dissecting creative obsession.',
    credits: 'Loud Silence • Prod. by Demixx Beats',
    year: '2025',
    tag: 'LYRICAL VISUAL'
  },
  {
    id: 'FRQ_lWCvuI8',
    code: 'VID // 03',
    frameCode: 'FRAME 03A',
    timecode: '02:44',
    title: 'Wide Awake',
    subtitle: 'Late-night introspection and rapid-fire pocket control.',
    credits: 'Loud Silence • Prod. by ARVMBEATS',
    year: '2025',
    tag: 'STUDIO VISUAL'
  },
  {
    id: 'Bg6a9lE9S-E',
    code: 'VID // 04',
    frameCode: 'FRAME 04A',
    timecode: '02:51',
    title: 'Besharam',
    subtitle: 'Unfiltered Hindi/Urdu aggression over heavy Kyzer percussion.',
    credits: 'Loud Silence • Prod. by Kyzer',
    year: '2025',
    tag: 'SINGLE VISUAL'
  },
  {
    id: 'BlyNTRUBA1s',
    code: 'VID // 05',
    frameCode: 'FRAME 05A',
    timecode: '03:05',
    title: 'Kaun?',
    subtitle: 'Hard-hitting underground statement questioning fake industry gatekeepers.',
    credits: 'Loud Silence • Prod. by Wander',
    year: '2024',
    tag: 'OFFICIAL VIDEO'
  },
  {
    id: 'B_SbbRWyR8M',
    code: 'VID // 06',
    frameCode: 'FRAME 06A',
    timecode: '03:18',
    title: 'Nagavalli ft. A-Spikey',
    subtitle: 'South Indian folklore meets trap-metal intensity in Bengaluru.',
    credits: 'Loud Silence ft. A-Spikey • Prod. by yngscorpio',
    year: '2024',
    tag: 'COLLAB VIDEO'
  },
  {
    id: 'Wl9u4nlmcmQ',
    code: 'VID // 07',
    frameCode: 'FRAME 07A',
    timecode: '03:39',
    title: '#Hashtag — Pasha Bhai × Loud Silence × Akx',
    subtitle: 'Classic 080 street collaboration uniting Dakhni, Hindi, and English flows.',
    credits: 'Pasha Bhai × Loud Silence × Akx • Prod. Demixx',
    year: '2021',
    tag: '080 CLASSIC'
  },
  {
    id: 'BrJ88zdqLfM',
    code: 'VID // 08',
    frameCode: 'FRAME 08A',
    timecode: '05:17',
    title: 'Tower of Babel 2.0 | Bangalore Rap Cypher',
    subtitle: 'The landmark multilingual cypher that united Bengaluru hip-hop.',
    credits: 'Pasha Bhai, A.V.P, Loud Silence, Luthor, King Sinister, Agaahi',
    year: '2020',
    tag: 'CYPHER ARCHIVE'
  }
];

type CatalogFilter = 'ALL' | 'SOLO' | 'COLLAB' | 'CYPHER';
type CrateViewMode = 'CRATE' | 'LOGBOOK';

export default function MusicSection() {
  // Default to #01 Show me to the world (Aug 2026 Latest Single) so top Spotify console & bottom Nadaan video cinema don't duplicate
  const [activeTrackId, setActiveTrackId] = useState<number>(1);
  const [hoveredPadTrack, setHoveredPadTrack] = useState<TrackItem | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem>(videoVault[0]);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('ALL');
  const [viewMode, setViewMode] = useState<CrateViewMode>('CRATE');

  // Turntable physical platter controls
  const [isPlatterSpinning, setIsPlatterSpinning] = useState<boolean>(true);
  const [rpmSpeed, setRpmSpeed] = useState<'33' | '45'>('33');
  const [showMiniDeck, setShowMiniDeck] = useState<boolean>(false);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const cinemaRef = useRef<HTMLDivElement | null>(null);

  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];
  const isVinylRotating = isPlatterSpinning;

  // Show floating bottom mini-deck only while inside Section 02 (The Vinyl Crate), hiding before Visual Cinema / Footer
  useEffect(() => {
    const handleScroll = () => {
      if (!deckRef.current) return;
      const deckRect = deckRef.current.getBoundingClientRect();
      const cinemaTop = cinemaRef.current
        ? cinemaRef.current.getBoundingClientRect().top
        : Infinity;
      setShowMiniDeck(deckRect.bottom < 100 && cinemaTop > window.innerHeight - 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredTracks = tracks.filter((t) => {
    if (catalogFilter === 'ALL') return true;
    if (catalogFilter === 'SOLO') {
      return t.recordType === 'Latest Single' || t.recordType === 'Lead Single';
    }
    if (catalogFilter === 'COLLAB') return t.recordType === 'Collaboration';
    if (catalogFilter === 'CYPHER') return t.recordType === 'Cypher Anthem';
    return true;
  });

  const handleSelectTrack = (track: TrackItem, shouldScrollToDeck = false) => {
    setActiveTrackId(track.id);
    setIsPlatterSpinning(true);
    if (track.youtubeId) {
      const matchingVid = videoVault.find((v) => v.id === track.youtubeId);
      if (matchingVid) {
        setActiveVideo(matchingVid);
      }
    }
    if (shouldScrollToDeck && deckRef.current) {
      deckRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepCrateRecord = (direction: -1 | 1) => {
    const currentIndex = tracks.findIndex((t) => t.id === activeTrack.id);
    const nextIndex = (currentIndex + direction + tracks.length) % tracks.length;
    handleSelectTrack(tracks[nextIndex], false);
  };

  const scrollToConsole = () => {
    if (deckRef.current) {
      deckRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Subtle deterministic crate tilts for physical record shop feel
  const crateTilts = [
    'md:-rotate-[0.9deg]',
    'md:rotate-[0.8deg]',
    'md:-rotate-[0.5deg]',
    'md:rotate-[1.0deg]',
    'md:-rotate-[0.7deg]',
    'md:rotate-[0.6deg]'
  ];

  const padReadoutTrack = hoveredPadTrack || activeTrack;

  return (
    <section className="relative bg-black text-white pt-10 pb-36 overflow-hidden" id="music">
      {/* Ambient Studio Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />

      {/* Giant Hollow Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-20 -left-6 font-oswald text-[18vw] font-bold uppercase leading-none whitespace-nowrap opacity-15"
        style={{
          WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)',
          color: 'transparent'
        }}
      >
        VINYL VAULT {'//'} 080 WAX
      </div>

      {/* UPGRADE 1: Single-Row 3-Cell Architectural Telemetry Bar (No awkward 2-line wrap) */}
      <div className="relative z-10 border-y border-neutral-800/90 bg-neutral-950/95 mb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800/80 font-mono text-[11px] uppercase tracking-[0.2em]">
          <div className="py-3 pr-4 flex items-center gap-2.5 text-red-500">
            <span className="h-2 w-2 rounded-full bg-red-600 animate-ping shrink-0" />
            <span className="truncate">080 RECORD SHOP &amp; MASTER CONSOLE</span>
          </div>
          <div className="py-3 md:px-6 hidden md:flex items-center justify-center text-neutral-400 truncate">
            <span>EN • HI • KN • BN • DAKHNI</span>
          </div>
          <div className="py-3 md:pl-6 flex items-center md:justify-end text-white">
            <span>12 WAX PRESSINGS {'//'} 8 35MM REELS</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Deconstructed Record Shop Hero with Generous Negative Space */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-24">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-red-600/40 bg-red-600/10 text-red-500 font-mono text-[11px] uppercase tracking-[0.22em] mb-6">
              <Sparkles size={13} />
              <span>Tactile Vinyl Crate {'//'} Studio Master Console {'//'} 750 WPM</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-oswald text-6xl sm:text-8xl md:text-[8.5rem] font-bold uppercase tracking-tighter leading-[0.84]"
            >
              THE{' '}
              <span
                style={{
                  WebkitTextStroke: '2px #dc2626',
                  color: 'transparent'
                }}
              >
                CRATE
              </span>
              <span className="text-red-600"> &amp; </span>
              <br className="hidden sm:block" />
              <span className="text-white">CONSOLE</span>
              <span className="text-red-600">.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-6 border-l-2 lg:border-l-0 lg:border-r-2 border-red-600 pl-5 lg:pl-0 lg:pr-5">
            <p className="font-mono text-xs md:text-sm text-neutral-400 leading-relaxed lg:text-right max-w-sm">
              Every official single, posse cut, and multilingual cypher from 2020 to 2026—pressed into an interactive 12&Prime; turntable stage and record shop crate.
            </p>
            <a
              href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-red-600 text-white font-oswald uppercase px-7 py-3.5 text-base font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300"
            >
              <span>Follow Artist on Spotify</span>
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* =====================================================================
            SECTION 01: THE TURNTABLE STAGE & HARDWARE MASTER CONSOLE
           ===================================================================== */}
        <div ref={deckRef} className="mb-36 scroll-mt-24">
          {/* Editorial Section Index Header */}
          <div className="flex items-end justify-between border-b border-neutral-800 pb-4 mb-6">
            <div className="flex items-baseline gap-4">
              <span
                className="font-oswald text-4xl sm:text-5xl font-bold leading-none select-none"
                style={{ WebkitTextStroke: '1px #dc2626', color: 'transparent' }}
              >
                01
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-500 block">
                  {'//'} INTERACTIVE 12-INCH TURNTABLE &amp; MASTERING BAY
                </span>
                <h2 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                  MASTER LISTENING CONSOLE
                </h2>
              </div>
            </div>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              CLICK PLATTER OR PADS TO CUE WAX
            </span>
          </div>

          <div className="border-2 border-neutral-800 bg-neutral-950 relative overflow-hidden shadow-[0_35px_100px_rgba(0,0,0,0.95)]">
            {/* Top Brushed Hardware Rack Bar */}
            <div className="bg-red-600 text-black px-4 md:px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] flex flex-wrap items-center justify-between gap-4 border-b-2 border-black">
              <span className="flex items-center gap-2">
                <Disc
                  size={15}
                  className={isVinylRotating ? 'animate-spin' : ''}
                  style={{ animationDuration: rpmSpeed === '45' ? '2.5s' : '4.5s' }}
                />
                <span>
                  DECK A {'//'} {activeTrack.code} ({activeTrack.catalogNo})
                </span>
              </span>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline bg-black text-red-500 px-2.5 py-0.5 text-[10px]">
                  {activeTrack.pressing}
                </span>
                <span>
                  PLATTER: {isVinylRotating ? `${rpmSpeed} RPM LOCKED` : 'STYLUS PARKED'}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800"
              >
                {/* LEFT 6 COLS: PHYSICAL RECORD SLEEVE + SPINNING 12" VINYL + PIVOTING TONEARM */}
                <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-[radial-gradient(circle_at_center,rgba(42,42,42,0.4)_0%,rgba(5,5,5,0.98)_75%)] relative">
                  {/* Top Plinth Status Bar */}
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-6 border-b border-neutral-900 pb-3">
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isVinylRotating
                            ? 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                            : 'bg-neutral-600'
                        }`}
                      />
                      {isVinylRotating ? 'STYLUS IN GROOVE // TRACKING' : 'TONEARM PARKED'}
                    </span>
                    <span className="text-red-500 font-bold">{activeTrack.bpm}</span>
                  </div>

                  {/* UPGRADE 2A: Tactile Sleeve Jacket + Spinning 12" Vinyl + Pivoting Metallic Tonearm */}
                  <div className="relative my-auto py-4 flex items-center justify-center">
                    <div className="relative w-full max-w-[480px] mx-auto flex items-center pr-6 sm:pr-10">
                      {/* 1. THE 12-INCH BLACK VINYL RECORD (Protruding right) */}
                      <div
                        onClick={() => setIsPlatterSpinning((prev) => !prev)}
                        title="Click vinyl platter to start/stop spin"
                        className="absolute right-4 sm:right-7 w-[60%] aspect-square rounded-full cursor-pointer select-none z-10 shadow-[0_20px_60px_rgba(0,0,0,0.95)]"
                      >
                        {/* Outer Strobe-Dot Platter Rim */}
                        <div className="absolute -inset-1.5 rounded-full border border-dashed border-neutral-700/60 pointer-events-none" />

                        <div
                          className={`w-full h-full rounded-full relative overflow-hidden border-2 border-neutral-800 ${
                            isVinylRotating ? 'animate-spin' : ''
                          }`}
                          style={{
                            animationDuration: rpmSpeed === '45' ? '3.2s' : '6s',
                            background:
                              'repeating-radial-gradient(circle at center, #0a0a0a 0px, #0a0a0a 2px, #1d1d1d 3px, #090909 4px)'
                          }}
                        >
                          {/* Metallic Light Reflection Sheen Across Grooves */}
                          <div
                            className="absolute inset-0 opacity-40 pointer-events-none"
                            style={{
                              background:
                                'conic-gradient(from 35deg, transparent 0deg, rgba(255,255,255,0.24) 25deg, transparent 55deg, transparent 180deg, rgba(220,38,38,0.2) 205deg, transparent 240deg)'
                            }}
                          />

                          {/* Concentric Track Separation Grooves */}
                          <div className="absolute inset-3 rounded-full border border-white/10 pointer-events-none" />
                          <div className="absolute inset-8 rounded-full border border-white/5 pointer-events-none" />
                          <div className="absolute inset-14 rounded-full border border-white/10 pointer-events-none" />

                          {/* Center Red & Black Record Label */}
                          <div className="absolute inset-[31%] rounded-full bg-red-600 border-4 border-black flex flex-col items-center justify-between p-2 text-center shadow-inner overflow-hidden">
                            <div className="absolute inset-0 opacity-25 mix-blend-multiply">
                              <Image
                                src={activeTrack.cover}
                                alt=""
                                fill
                                sizes="140px"
                                className="object-cover"
                              />
                            </div>
                            <span className="relative z-10 font-mono text-[7px] sm:text-[8px] font-bold uppercase tracking-widest text-black bg-white/90 px-1.5 rounded-sm">
                              {activeTrack.code}
                            </span>
                            <div className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-black border-2 border-neutral-400 shadow-inner" />
                            <span className="relative z-10 font-oswald text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-white truncate max-w-[90%]">
                              {activeTrack.year} • {rpmSpeed} RPM
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 2. PIVOTING METALLIC TONEARM ASSEMBLY (Top-Right of Platter) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 -right-1 sm:right-0 z-30 flex flex-col items-center"
                      >
                        {/* Tonearm Gimbal Base */}
                        <div className="h-9 w-9 rounded-full bg-neutral-900 border-2 border-neutral-600 shadow-lg flex items-center justify-center">
                          <div className="h-4 w-4 rounded-full bg-neutral-400 border border-black" />
                        </div>
                        {/* Pivoting Arm + Red Ortofon-Style Headshell */}
                        <div
                          className={`origin-top transition-transform duration-700 ease-in-out -mt-3.5 ${
                            isVinylRotating ? 'rotate-[11deg]' : '-rotate-[2deg]'
                          }`}
                        >
                          {/* Metallic Rod */}
                          <div className="w-1.5 h-32 sm:h-36 bg-gradient-to-b from-neutral-300 via-neutral-500 to-neutral-300 rounded-full mx-auto shadow-md" />
                          {/* Red Cartridge Headshell */}
                          <div className="w-3.5 h-6 bg-red-600 border border-black -mt-1 mx-auto rotate-12 shadow-md flex items-end justify-center pb-0.5">
                            <span className="w-1.5 h-1 bg-white block" />
                          </div>
                        </div>
                      </div>

                      {/* 3. PHYSICAL CARDBOARD SLEEVE JACKET (Left side, overlapping vinyl) */}
                      <div className="relative z-20 w-[63%] aspect-square bg-neutral-900 border-2 border-neutral-700 shadow-[20px_0_45px_rgba(0,0,0,0.95)] overflow-hidden group">
                        <Image
                          src={activeTrack.cover}
                          alt={`${activeTrack.title} official vinyl sleeve art`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 65vw, 320px"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* White Paper Inner-Sleeve Edge Peeking on Right */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 bottom-2 right-0 w-1.5 bg-neutral-200/80 shadow-inner"
                        />

                        {/* Subtle Circular Vinyl Ring-Wear Impression */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 rounded-full border border-white/10 shadow-[inset_0_0_25px_rgba(0,0,0,0.6)]"
                        />

                        {/* Spine Left Strip */}
                        <div className="absolute left-0 top-0 bottom-0 w-5 bg-black/85 border-r border-white/15 flex items-center justify-center">
                          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-neutral-300 -rotate-90 whitespace-nowrap">
                            {activeTrack.catalogNo}
                          </span>
                        </div>

                        {/* Top-Right Record Store Hype Sticker */}
                        <div className="absolute top-3 right-3 bg-red-600 text-black px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest shadow-md rotate-2">
                          {activeTrack.recordType}
                        </div>

                        {/* Bottom Sleeve Strip */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/85 to-transparent p-3.5 pl-7">
                          <span className="font-mono text-[9px] uppercase tracking-widest text-red-400 block">
                            {activeTrack.languages}
                          </span>
                          <h3 className="font-oswald text-xl sm:text-2xl font-bold uppercase leading-tight text-white truncate">
                            {activeTrack.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* UPGRADE 2B: Hardware Controls + Clean 12-Pad Cover-Art Matrix (Replaces messy text pill cloud) */}
                  <div className="mt-6 pt-5 border-t border-neutral-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {/* Needle Drop / Stop Button */}
                      <button
                        type="button"
                        onClick={() => setIsPlatterSpinning((prev) => !prev)}
                        className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest border transition-all cursor-pointer flex items-center gap-2 ${
                          isVinylRotating
                            ? 'border-red-600 bg-red-600 text-black font-bold'
                            : 'border-neutral-700 bg-black text-neutral-300 hover:border-white'
                        }`}
                      >
                        <Disc size={13} className={isVinylRotating ? 'animate-spin' : ''} />
                        <span>{isVinylRotating ? 'Lift Needle' : 'Drop Needle'}</span>
                      </button>

                      {/* 33 / 45 RPM Speed Toggle */}
                      <div className="inline-flex border border-neutral-800 bg-black p-0.5 font-mono text-[10px]">
                        <button
                          type="button"
                          onClick={() => setRpmSpeed('33')}
                          className={`px-2.5 py-1 uppercase cursor-pointer transition-colors ${
                            rpmSpeed === '33'
                              ? 'bg-white text-black font-bold'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          33 ⅓
                        </button>
                        <button
                          type="button"
                          onClick={() => setRpmSpeed('45')}
                          className={`px-2.5 py-1 uppercase cursor-pointer transition-colors ${
                            rpmSpeed === '45'
                              ? 'bg-red-600 text-black font-bold'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          45 RPM
                        </button>
                      </div>

                      {/* Crate Prev / Next Flippers */}
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => stepCrateRecord(-1)}
                          aria-label="Previous record in crate"
                          className="px-2.5 py-2 border border-neutral-800 bg-black hover:border-red-600 text-neutral-300 hover:text-white font-mono text-[10px] uppercase flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <SkipBack size={12} />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepCrateRecord(1)}
                          aria-label="Next record in crate"
                          className="px-2.5 py-2 border border-neutral-800 bg-black hover:border-red-600 text-neutral-300 hover:text-white font-mono text-[10px] uppercase flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <span>Next</span>
                          <SkipForward size={12} />
                        </button>
                      </div>
                    </div>

                    {/* 12-Pad MPC / Sleeve Selector Dock with Live Digital Readout */}
                    <div className="bg-black border border-neutral-800 p-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest mb-2.5">
                        <span className="text-neutral-500">QUICK-CUE PAD BANK (01–12)</span>
                        <span className="text-red-500 font-bold truncate max-w-[60%]">
                          {padReadoutTrack.code}: {padReadoutTrack.title}
                        </span>
                      </div>
                      <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                        {tracks.map((t, i) => {
                          const isSelected = activeTrack.id === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onMouseEnter={() => setHoveredPadTrack(t)}
                              onMouseLeave={() => setHoveredPadTrack(null)}
                              onClick={() => handleSelectTrack(t, false)}
                              title={`#${String(i + 1).padStart(2, '0')} — ${t.title}`}
                              className={`group/pad relative aspect-square overflow-hidden border transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-red-500 ring-1 ring-red-500 scale-105 z-10'
                                  : 'border-neutral-800 opacity-65 hover:opacity-100 hover:border-neutral-500'
                              }`}
                            >
                              <Image
                                src={t.cover}
                                alt={t.title}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-black/45 group-hover/pad:bg-black/15 transition-colors" />
                              <span
                                className={`absolute bottom-0.5 inset-x-0 text-center font-mono text-[8px] font-bold leading-none ${
                                  isSelected ? 'text-red-400' : 'text-white/90'
                                }`}
                              >
                                {String(i + 1).padStart(2, '0')}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT 6 COLS: ANALOG HARDWARE MASTER CONSOLE & EMBEDDED DECK */}
                <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6 bg-neutral-950">
                  {/* 16-Segment Stereo LED VU Meter Rack */}
                  <div className="border border-neutral-800 bg-black p-3.5 space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                      <span>STEREO MASTER BUS VU // L+R</span>
                      <span className="text-red-500">PEAK +0.0 dBFS // {activeTrack.duration}</span>
                    </div>
                    <div className="grid grid-cols-16 gap-1 h-2.5">
                      {Array.from({ length: 16 }).map((_, segIdx) => {
                        const isRedZone = segIdx >= 13;
                        const isAmberZone = segIdx >= 10 && segIdx < 13;
                        const baseColor = isRedZone
                          ? 'bg-red-600'
                          : isAmberZone
                          ? 'bg-amber-500'
                          : 'bg-emerald-500';
                        const isLit = isVinylRotating ? segIdx < 14 : segIdx < 4;
                        return (
                          <div
                            key={segIdx}
                            className={`h-full transition-opacity duration-300 ${baseColor} ${
                              isLit ? 'opacity-90' : 'opacity-15'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Record Telemetry Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-neutral-800 pb-4 font-mono text-xs">
                    <div>
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        RELEASE DATE
                      </span>
                      <strong className="text-white uppercase">{activeTrack.releaseDate}</strong>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        SONIC PROFILE
                      </span>
                      <strong className="text-red-500 uppercase truncate block">
                        {activeTrack.sonicSignature}
                      </strong>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        LANGUAGES
                      </span>
                      <strong className="text-white uppercase">{activeTrack.languages}</strong>
                    </div>
                  </div>

                  {/* Monumental Track Title, Credits & Sleeve Liner Notes */}
                  <div className="space-y-3.5">
                    <div className="font-mono text-xs uppercase tracking-widest text-red-500">
                      {activeTrack.artists}
                    </div>
                    <h3 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-none">
                      {activeTrack.title}
                    </h3>
                    <p className="font-mono text-xs text-neutral-300 bg-neutral-900/90 border-l-4 border-red-600 p-3.5 italic">
                      &ldquo;{activeTrack.pullQuote}&rdquo;
                    </p>
                    <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
                      {activeTrack.description}
                    </p>
                  </div>

                  {/* Recessed Hardware Master Unit (Auto-switches to YouTube Master Stream if Spotify preview is restricted) */}
                  <div className="space-y-3 pt-2">
                    <div className="border-2 border-neutral-800 bg-black p-2.5 shadow-inner">
                      {activeTrack.spotifyRestricted && activeTrack.youtubeId ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between px-2 py-1 bg-neutral-950 border border-neutral-800 font-mono text-[10px] uppercase tracking-widest">
                            <span className="text-red-500 font-bold">
                              {'//'} OFFICIAL YOUTUBE MASTER STREAM (FULL TRACK PLAYBACK)
                            </span>
                            <span className="text-neutral-400">24-BIT VISUAL REEL</span>
                          </div>
                          <div className="relative w-full aspect-video max-h-[220px] bg-black overflow-hidden">
                            <iframe
                              key={`yt-console-${activeTrack.youtubeId}`}
                              src={`https://www.youtube.com/embed/${activeTrack.youtubeId}?rel=0`}
                              title={`Official Master Stream for ${activeTrack.title} by ${activeTrack.artists}`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              className="w-full h-full border-0"
                            />
                          </div>
                        </div>
                      ) : (
                        <iframe
                          key={activeTrack.spotifyEmbedUrl}
                          src={activeTrack.spotifyEmbedUrl}
                          title={`Spotify player for ${activeTrack.title} by ${activeTrack.artists}`}
                          width="100%"
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="w-full border-0"
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <a
                        href={activeTrack.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-oswald text-base uppercase tracking-wider text-white hover:text-red-500 transition-colors"
                      >
                        <span>Open &ldquo;{activeTrack.title}&rdquo; on Spotify</span>
                        <ArrowUpRight size={17} className="text-red-600" />
                      </a>

                      {activeTrack.youtubeId && (
                        <a
                          href="#visuals-cinema"
                          onClick={() => {
                            const vid = videoVault.find((v) => v.id === activeTrack.youtubeId);
                            if (vid) setActiveVideo(vid);
                          }}
                          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-red-500 hover:text-white border border-red-600/40 px-3 py-1.5 transition-colors"
                        >
                          <Film size={13} />
                          <span>Screen 35mm Video Below ↓</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* =====================================================================
            SECTION 02: INTERACTIVE VINYL CRATE SLEEVE RACK (12 RELEASES)
           ===================================================================== */}
        <div className="mb-36">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-neutral-800 pb-6 mb-14">
            <div className="flex items-baseline gap-4">
              <span
                className="font-oswald text-5xl sm:text-6xl font-bold leading-none select-none"
                style={{ WebkitTextStroke: '1.5px #dc2626', color: 'transparent' }}
              >
                02
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 block mb-1">
                  {'//'} THUMB THROUGH THE 080 RECORD BINS (2026 → 2020)
                </span>
                <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none">
                  THE VINYL <span className="text-red-600">CRATE</span>
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap xl:flex-nowrap items-center gap-2">
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap xl:flex-nowrap gap-1.5">
                {(
                  [
                    { key: 'ALL', label: `All Wax (${tracks.length})` },
                    { key: 'SOLO', label: 'Solo' },
                    { key: 'COLLAB', label: 'Collabs' },
                    { key: 'CYPHER', label: 'Cyphers' }
                  ] as { key: CatalogFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCatalogFilter(tab.key)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest border transition-colors cursor-pointer whitespace-nowrap ${
                      catalogFilter === tab.key
                        ? 'border-red-600 bg-red-600 text-black font-bold'
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Crate vs Logbook View Toggle */}
              <div className="inline-flex border border-neutral-800 bg-neutral-950 p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('CRATE')}
                  aria-label="Vinyl Crate Sleeve View"
                  className={`px-3 py-1 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors ${
                    viewMode === 'CRATE'
                      ? 'bg-white text-black font-bold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid size={12} />
                  <span>Crate</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('LOGBOOK')}
                  aria-label="Studio Logbook List View"
                  className={`px-3 py-1 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors ${
                    viewMode === 'LOGBOOK'
                      ? 'bg-white text-black font-bold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <ListMusic size={12} />
                  <span>Logbook</span>
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'CRATE' ? (
            /* UPGRADE 4: Streamlined High-Fashion Vinyl Crate Cards with Generous Negative Space */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 pt-2">
              {filteredTracks.map((track, idx) => {
                const isPlayingInDeck = activeTrack.id === track.id;
                const slotNum = String(idx + 1).padStart(2, '0');
                const tiltClass = crateTilts[idx % crateTilts.length];

                return (
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(idx * 0.04, 0.25) }}
                    onClick={() => handleSelectTrack(track, false)}
                    className={`group relative cursor-pointer transition-transform duration-500 ${tiltClass} hover:rotate-0 hover:-translate-y-2.5`}
                  >
                    {/* Top Metal Crate Divider Tab */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] border border-b-0 transition-colors ${
                          isPlayingInDeck
                            ? 'bg-red-600 text-black border-red-600 font-bold'
                            : 'bg-neutral-950 text-neutral-400 border-neutral-800 group-hover:border-red-600 group-hover:text-white'
                        }`}
                      >
                        SLOT #{slotNum} {'//'} {track.code}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                        {track.releaseDate}
                      </span>
                    </div>

                    {/* Main Crate Bin Slot */}
                    <div
                      className={`relative border-2 p-5 bg-neutral-950 transition-all duration-300 ${
                        isPlayingInDeck
                          ? 'border-red-600 shadow-[0_24px_60px_rgba(220,38,38,0.18)]'
                          : 'border-neutral-800 group-hover:border-neutral-500'
                      }`}
                    >
                      {/* Sleeve + Peeking Vinyl Record Wrapper */}
                      <div className="relative aspect-square w-full mb-5 pt-2 pr-8">
                        {/* Peeking 12" Vinyl Disc Behind Jacket (Pulled out further so red label & grooves show!) */}
                        <div
                          className={`absolute top-2 right-0 w-[86%] aspect-square rounded-full border border-neutral-700 shadow-2xl transition-all duration-500 flex items-center justify-center ${
                            isPlayingInDeck
                              ? 'translate-x-3 -translate-y-2 rotate-45'
                              : 'translate-x-1 translate-y-1 group-hover:translate-x-3.5 group-hover:-translate-y-2 group-hover:rotate-45'
                          }`}
                          style={{
                            background:
                              'repeating-radial-gradient(circle at center, #090909 0px, #090909 2px, #202020 3px, #090909 4px)'
                          }}
                        >
                          {/* Center Red Wax Label */}
                          <div
                            className={`w-[34%] h-[34%] rounded-full bg-red-600 border-2 border-black flex items-center justify-center ${
                              isPlayingInDeck && isVinylRotating ? 'animate-spin' : ''
                            }`}
                            style={{ animationDuration: '4s' }}
                          >
                            <div className="h-2.5 w-2.5 rounded-full bg-black border border-neutral-300" />
                          </div>
                        </div>

                        {/* Front Cardboard Record Jacket */}
                        <div className="relative z-10 w-[90%] h-[96%] border border-neutral-700 bg-neutral-900 overflow-hidden shadow-[12px_12px_30px_rgba(0,0,0,0.9)]">
                          <Image
                            src={track.cover}
                            alt={track.title}
                            fill
                            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 340px"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />

                          {/* White Paper Inner Sleeve Edge on Right */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2 bottom-2 right-0 w-1 bg-neutral-200/75"
                          />

                          {/* Corner Record Store Hype Sticker */}
                          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                            <span className="px-2 py-0.5 bg-black/90 border border-neutral-700 font-mono text-[9px] uppercase tracking-widest text-white">
                              {track.recordType}
                            </span>
                            <span className="px-2 py-0.5 bg-red-600 text-black font-mono text-[9px] font-bold uppercase tracking-widest">
                              {track.duration}
                            </span>
                          </div>

                          {/* ON TURNTABLE Stamp when Active */}
                          {isPlayingInDeck && (
                            <div className="absolute bottom-3 right-3 bg-red-600 text-black px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                              <Disc size={11} className="animate-spin" />
                              <span>ON PLATTER</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Razor-Sharp 2-Line Hardware Spec Footer (No bloated description paragraphs) */}
                      <div className="border-t-2 border-neutral-800 pt-4 space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                          <span className="text-red-500 truncate">{track.sonicSignature}</span>
                          <span className="text-neutral-400 shrink-0">{track.languages}</span>
                        </div>

                        <div>
                          <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors truncate">
                            {track.title}
                          </h3>
                          <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                            {track.artists}
                          </p>
                        </div>

                        <div className="pt-2.5 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectTrack(track, true);
                            }}
                            aria-label={`Load ${track.title} onto turntable`}
                            className={`flex-1 py-2.5 px-3 border font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                              isPlayingInDeck
                                ? 'border-red-600 bg-red-600 text-black font-bold'
                                : 'border-neutral-800 bg-black text-neutral-300 group-hover:border-red-600 group-hover:text-white'
                            }`}
                          >
                            <Headphones size={12} />
                            <span>
                              {isPlayingInDeck ? 'Spinning on Console ↑' : 'Play in Console ↑'}
                            </span>
                          </button>

                          <a
                            href={track.spotifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${track.title} on Spotify in new tab`}
                            title="Open on Spotify"
                            className="h-9 w-9 border border-neutral-800 hover:border-red-600 hover:bg-red-600 text-neutral-400 hover:text-black flex items-center justify-center transition-colors shrink-0"
                          >
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* STUDIO LOGBOOK LIST VIEW (COMPACT ALTERNATE) */
            <div className="divide-y divide-neutral-900 border-t border-b border-neutral-800">
              {filteredTracks.map((track, idx) => {
                const isPlayingInDeck = activeTrack.id === track.id;
                const numStr = String(idx + 1).padStart(2, '0');

                return (
                  <div
                    key={track.id}
                    onClick={() => handleSelectTrack(track, true)}
                    className={`group relative p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors cursor-pointer ${
                      isPlayingInDeck ? 'bg-neutral-950' : 'bg-black hover:bg-neutral-950/70'
                    }`}
                  >
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 transition-colors ${
                        isPlayingInDeck
                          ? 'bg-red-600'
                          : 'bg-transparent group-hover:bg-red-600/50'
                      }`}
                    />

                    <div className="flex items-start sm:items-center gap-4 sm:gap-6 lg:w-6/12">
                      <span
                        className="font-oswald text-3xl sm:text-4xl font-bold leading-none select-none shrink-0 w-10"
                        style={
                          isPlayingInDeck
                            ? { color: '#dc2626' }
                            : {
                                WebkitTextStroke: '1px rgba(255,255,255,0.28)',
                                color: 'transparent'
                              }
                        }
                      >
                        {numStr}
                      </span>

                      <div className="relative h-16 w-16 shrink-0 border border-neutral-800 bg-neutral-900 overflow-hidden">
                        <Image
                          src={track.cover}
                          alt={track.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest mb-1">
                          <span className="text-red-500 font-bold">{track.releaseDate}</span>
                          <span className="text-neutral-700">{'//'}</span>
                          <span className="text-neutral-400">{track.recordType}</span>
                          <span className="text-neutral-600">• {track.duration}</span>
                        </div>
                        <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase text-white group-hover:text-red-500 transition-colors truncate">
                          {track.title}
                        </h3>
                        <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                          {track.artists}
                        </p>
                      </div>
                    </div>

                    <div className="lg:w-4/12 text-xs sm:text-sm text-neutral-400 line-clamp-2 font-light">
                      {track.description}
                    </div>

                    <div className="lg:w-2/12 flex items-center justify-end gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectTrack(track, true);
                        }}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-xs uppercase tracking-widest transition-all cursor-pointer ${
                          isPlayingInDeck
                            ? 'border-red-600 bg-red-600 text-black font-bold'
                            : 'border-neutral-800 bg-black text-neutral-300 group-hover:border-red-600 group-hover:text-white'
                        }`}
                      >
                        <Headphones size={14} />
                        <span>{isPlayingInDeck ? 'On Deck' : 'Spin Record'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* =====================================================================
            SECTION 03: 35MM CONTACT-SHEET VISUAL CINEMA (8 OFFICIAL VIDEOS)
           ===================================================================== */}
        <div id="visuals-cinema" ref={cinemaRef} className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-neutral-800 pb-6 mb-12">
            <div className="flex items-baseline gap-4">
              <span
                className="font-oswald text-5xl sm:text-6xl font-bold leading-none select-none"
                style={{ WebkitTextStroke: '1.5px #dc2626', color: 'transparent' }}
              >
                03
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 flex items-center gap-2 mb-1">
                  <Radio size={14} />
                  <span>35MM CONTACT SHEET &amp; DIRECTOR&apos;S MONITOR (@LOUDSILENCEBANGALORE)</span>
                </span>
                <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none">
                  VISUAL <span className="text-red-600">CINEMA</span>
                </h2>
              </div>
            </div>

            <a
              href="https://www.youtube.com/@loudsilencebangalore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-red-500 transition-colors"
            >
              <span>Subscribe on YouTube (@loudsilencebangalore)</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* 35mm Film Strip Perforation Frame */}
          <div className="border-2 border-neutral-800 bg-neutral-950 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.95)]">
            {/* Top 35mm Film Sprocket Holes Bar */}
            <div className="bg-black border-b border-neutral-800 px-4 py-2.5 flex items-center justify-between gap-4 overflow-hidden">
              <div className="flex items-center gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-4 rounded-[1px] border border-neutral-700 bg-neutral-900 inline-block"
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-500/90 truncate">
                EASTMAN 5219 SAFETY FILM {'//'} 080 ARCHIVE {'//'} {activeVideo.frameCode} (DUR {activeVideo.timecode})
              </span>
              <div className="hidden sm:flex items-center gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-4 rounded-[1px] border border-neutral-700 bg-neutral-900 inline-block"
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
              {/* Left 7 Cols: Active Director's Broadcast Monitor */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-black">
                <div>
                  <div className="bg-red-600 text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-black animate-ping" />
                      MONITOR A {'//'} {activeVideo.frameCode}
                    </span>
                    <span>{activeVideo.tag} • {activeVideo.timecode}</span>
                  </div>

                  <div className="relative w-full aspect-video bg-black">
                    <iframe
                      key={activeVideo.id}
                      src={`https://www.youtube.com/embed/${activeVideo.id}?rel=0`}
                      title={`Loud Silence — ${activeVideo.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </div>
                </div>

                {/* Director's Slate Metadata Footer */}
                <div className="p-6 md:p-8 bg-neutral-950 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-red-500 mb-1.5">
                      <span>{activeVideo.code}</span>
                      <span>•</span>
                      <span>{activeVideo.tag}</span>
                      <span>•</span>
                      <span>{activeVideo.year}</span>
                    </div>
                    <h3 className="font-oswald text-2xl md:text-4xl font-bold uppercase text-white">
                      {activeVideo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-1.5">
                      {activeVideo.subtitle} ({activeVideo.credits})
                    </p>
                  </div>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-neutral-700 hover:border-red-600 hover:bg-red-600 text-white hover:text-black font-mono text-xs uppercase tracking-widest transition-colors shrink-0 self-start sm:self-center"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* UPGRADE 5: Right 5 Cols — Full 2×4 35mm Proof Contact Sheet (No clipped captions or ugly OS scrollbar!) */}
              <div className="lg:col-span-5 bg-neutral-950 p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="text-neutral-300">35MM PROOF CONTACT SHEET</span>
                  <span className="text-red-500">8 REELS VERIFIED</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {videoVault.map((vid) => {
                    const isSelected = activeVideo.id === vid.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideo(vid)}
                        className={`group text-left border-2 transition-all cursor-pointer overflow-hidden block w-full ${
                          isSelected
                            ? 'border-red-600 bg-red-600/10 shadow-[0_0_20px_rgba(220,38,38,0.22)]'
                            : 'border-neutral-800 bg-black hover:border-neutral-600'
                        }`}
                      >
                        {/* Contact Sheet Frame Header */}
                        <div className="px-2.5 py-1 bg-black border-b border-neutral-900 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest">
                          <span
                            className={
                              isSelected ? 'text-red-500 font-bold' : 'text-amber-500/80'
                            }
                          >
                            {vid.frameCode}
                          </span>
                          <span className="text-neutral-400">{vid.timecode}</span>
                        </div>

                        {/* Compact 16:9 Thumbnail Frame */}
                        <div className="relative h-24 sm:h-28 w-full bg-neutral-900 overflow-hidden">
                          <Image
                            src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                            alt={vid.title}
                            fill
                            sizes="(max-width: 1024px) 45vw, 220px"
                            className={`object-cover transition-all duration-500 ${
                              isSelected
                                ? 'grayscale-0 scale-105'
                                : 'grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100'
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                          <span
                            className={`absolute bottom-1.5 right-1.5 h-6 w-6 flex items-center justify-center border ${
                              isSelected
                                ? 'bg-red-600 border-red-600 text-black'
                                : 'bg-black/80 border-neutral-700 text-white group-hover:border-red-600'
                            }`}
                          >
                            <Play size={11} fill="currentColor" />
                          </span>
                        </div>

                        {/* Unclipped Frame Title Footer */}
                        <div className="px-2.5 py-2 bg-black/95 border-t border-neutral-900">
                          <h4 className="font-oswald text-xs sm:text-sm font-bold uppercase text-white group-hover:text-red-500 transition-colors truncate">
                            {vid.title}
                          </h4>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 block truncate">
                            {vid.tag} • {vid.year}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================================
            SECTION 04: STREAMING ECOSYSTEM & BOOKING DISPATCH MATRIX
           ===================================================================== */}
        <div className="mt-28 border-2 border-neutral-800 bg-neutral-950 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-800">
          <a
            href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 md:p-7 flex flex-col justify-between gap-4 hover:bg-neutral-900/70 transition-colors"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              <span>PLATFORM // 01</span>
              <ArrowUpRight
                size={15}
                className="text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
            <div>
              <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors">
                SPOTIFY CATALOG
              </h3>
              <p className="font-mono text-xs text-neutral-400 mt-1">
                Stream all 12 verified singles &amp; posse cuts
              </p>
            </div>
          </a>

          <a
            href="https://www.youtube.com/@loudsilencebangalore"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 md:p-7 flex flex-col justify-between gap-4 hover:bg-neutral-900/70 transition-colors"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              <span>PLATFORM // 02</span>
              <ArrowUpRight
                size={15}
                className="text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
            <div>
              <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors">
                YOUTUBE VAULT
              </h3>
              <p className="font-mono text-xs text-neutral-400 mt-1">
                @loudsilencebangalore • Official 4K visuals
              </p>
            </div>
          </a>

          <a
            href="https://www.instagram.com/loudsilence_/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 md:p-7 flex flex-col justify-between gap-4 hover:bg-neutral-900/70 transition-colors"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              <span>PLATFORM // 03</span>
              <ArrowUpRight
                size={15}
                className="text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
            <div>
              <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-red-500 transition-colors">
                INSTAGRAM REELS
              </h3>
              <p className="font-mono text-xs text-neutral-400 mt-1">
                @loudsilence_ • Studio clips &amp; live freestyles
              </p>
            </div>
          </a>

          <Link
            href="/contact"
            className="group p-6 md:p-7 flex flex-col justify-between gap-4 bg-red-600/10 hover:bg-red-600 transition-colors"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-red-400 group-hover:text-black">
              <span>DIRECT DISPATCH // 04</span>
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
            <div>
              <h3 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-black transition-colors">
                BOOK SHOWS &amp; VERSES
              </h3>
              <p className="font-mono text-xs text-neutral-300 group-hover:text-black/80 mt-1">
                Festivals, headline sets &amp; collaborations →
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* UPGRADE 6: Floating Bottom Hardware Mini-Deck Bar when scrolling the Crate */}
      <AnimatePresence>
        {showMiniDeck && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-4 left-4 right-4 md:left-8 md:right-8 z-40 max-w-5xl mx-auto border-2 border-red-600/80 bg-neutral-950/95 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.95)] px-4 py-2.5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative h-10 w-10 shrink-0 border border-neutral-700 overflow-hidden bg-black">
                <Image
                  src={activeTrack.cover}
                  alt={activeTrack.title}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-red-500">
                  <Disc size={11} className={isVinylRotating ? 'animate-spin' : ''} />
                  <span>ON TURNTABLE {'//'} {activeTrack.code}</span>
                </div>
                <p className="font-oswald text-sm sm:text-base font-bold uppercase text-white truncate">
                  {activeTrack.title}{' '}
                  <span className="font-mono text-[10px] font-normal text-neutral-400">
                    — {activeTrack.artists}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => stepCrateRecord(-1)}
                aria-label="Previous record"
                className="h-8 w-8 border border-neutral-800 bg-black hover:border-red-600 text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <SkipBack size={13} />
              </button>
              <button
                type="button"
                onClick={() => stepCrateRecord(1)}
                aria-label="Next record"
                className="h-8 w-8 border border-neutral-800 bg-black hover:border-red-600 text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <SkipForward size={13} />
              </button>
              <button
                type="button"
                onClick={scrollToConsole}
                className="px-3 py-1.5 bg-red-600 hover:bg-white text-black font-mono text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Open Console</span>
                <ChevronUp size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
