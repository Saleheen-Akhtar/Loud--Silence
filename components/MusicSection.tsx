'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  Layers,
  ListMusic,
  Film,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useState, useRef, useEffect, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from 'react';
import Image from 'next/image';
import ConstellationBackground from './ConstellationBackground';
import FilmGrainOverlay from './FilmGrainOverlay';

interface TrackItem {
  id: number;
  title: string;
  artists: string;
  recordType: 'Latest Single' | 'Lead Single' | 'Collaboration' | 'Cypher Anthem';
  releaseDate: string;
  year: string;
  duration: string;
  cover: string;
  spineBg: string;
  spineText: string;
  spineAccent: string;
  spotifyUrl: string;
  spotifyEmbedUrl: string;
  spotifyRestricted?: boolean;
  youtubeId?: string;
  languages: string;
  description: string;
}

interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  credits: string;
  year: string;
  tag: string;
}

const tracks: TrackItem[] = [
  {
    id: 1,
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    recordType: 'Latest Single',
    releaseDate: 'Aug 14, 2026',
    year: '2026',
    duration: '3:43',
    cover: '/music/show-me-to-the-world.jpg',
    spineBg: '#1D2129',
    spineText: '#F4EAD2',
    spineAccent: '#E50914',
    spotifyUrl: 'https://open.spotify.com/track/6JcMNOVlspXKaoOaZwqfly',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/6JcMNOVlspXKaoOaZwqfly?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Expansive production meeting arena-ready hooks and unapologetic ambition from the 080 underground to the global stage.',
  },
  {
    id: 2,
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    recordType: 'Lead Single',
    releaseDate: 'Sep 26, 2025',
    year: '2025',
    duration: '2:59',
    cover: '/music/nadaan.jpg',
    spineBg: '#D5CEC0',
    spineText: '#1A1A1A',
    spineAccent: '#8C4A32',
    spotifyUrl: 'https://open.spotify.com/track/3TuJFBlZHiJiLgRvXHp8Fy',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/3TuJFBlZHiJiLgRvXHp8Fy?utm_source=generator&theme=0',
    spotifyRestricted: true,
    youtubeId: 'aPBeKIlocz8',
    languages: 'Hindi / Urdu',
    description:
      'Haunting melodic pockets paired with raw, confessional Hindi/Urdu lyricism exploring vulnerability and the cost of staying real.',
  },
  {
    id: 3,
    title: 'Overdose',
    artists: 'Mc Blue × Loud Silence × Vrun',
    recordType: 'Collaboration',
    releaseDate: 'May 08, 2025',
    year: '2025',
    duration: '2:48',
    cover: '/music/overdose.jpg',
    spineBg: '#6F7A5B',
    spineText: '#F6F5EE',
    spineAccent: '#1F2618',
    spotifyUrl: 'https://open.spotify.com/track/69MQgftzAJr3MfBxmJcF1x',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/69MQgftzAJr3MfBxmJcF1x?utm_source=generator&theme=0',
    languages: 'Multilingual',
    description:
      'A high-adrenaline three-way linkup built on relentless 808s, rapid cadence switches, and nocturnal street energy.',
  },
  {
    id: 4,
    title: 'Ashwamedha',
    artists: 'Loud Silence × Demixx Beats × Gravity',
    recordType: 'Collaboration',
    releaseDate: 'Mar 15, 2025',
    year: '2025',
    duration: '2:47',
    cover: '/music/ashwamedha.jpg',
    spineBg: '#4A8E96',
    spineText: '#F4FBFC',
    spineAccent: '#D49B35',
    spotifyUrl: 'https://open.spotify.com/track/314THKofbpVnFr1NV7Y8mB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/314THKofbpVnFr1NV7Y8mB?utm_source=generator&theme=0',
    languages: 'Hindi / English',
    description:
      'Named after the ancient Vedic ritual of unchallenged sovereignty—Loud Silence links with Demixx Beats and Gravity for a ferocious war cry.',
  },
  {
    id: 5,
    title: "Writer's Block",
    artists: 'Loud Silence × Demixx Beats',
    recordType: 'Lead Single',
    releaseDate: 'Feb 20, 2025',
    year: '2025',
    duration: '3:12',
    cover: '/music/writers-block.jpg',
    spineBg: '#A61B21',
    spineText: '#FAF7F2',
    spineAccent: '#111111',
    spotifyUrl: 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/0pZ7P7swRSTuaFTmscDxcN?utm_source=generator&theme=0',
    youtubeId: '3fLtcFwUZEA',
    languages: 'English / Hindi',
    description:
      'Turning creative paralysis into a breathless clinic of multi-syllable schemes, internal rhymes, and double-time execution.',
  },
  {
    id: 6,
    title: 'H O G (High On Greatness)',
    artists: 'Loud Silence',
    recordType: 'Lead Single',
    releaseDate: 'May 15, 2024',
    year: '2024',
    duration: '3:49',
    cover: '/music/high-on-greatness.jpg',
    spineBg: '#8E939E',
    spineText: '#111317',
    spineAccent: '#E50914',
    spotifyUrl: 'https://open.spotify.com/track/4scPbrFF0Wjrzb31iuPOP8',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4scPbrFF0Wjrzb31iuPOP8?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Unfiltered self-assertion tracing a decade of grinding in Bengaluru from Cottonpet lanes to national touring stages.',
  },
  {
    id: 7,
    title: 'Purple Papers',
    artists: 'Raathee × J.K Jeevan × Loud Silence × Yaaru',
    recordType: 'Collaboration',
    releaseDate: 'Apr 19, 2024',
    year: '2024',
    duration: '3:39',
    cover: '/music/purple-papers.jpg',
    spineBg: '#5A3E85',
    spineText: '#F5EEFF',
    spineAccent: '#C4B5FD',
    spotifyUrl: 'https://open.spotify.com/track/2khGmQVj83x5gtxJyzgulZ',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/2khGmQVj83x5gtxJyzgulZ?utm_source=generator&theme=0',
    languages: 'Kannada / Tamil / English / Hindi',
    description:
      'A South Indian underground posse cut uniting four emcees across regional languages and smoky boom-bap textures.',
  },
  {
    id: 8,
    title: 'Hogey',
    artists: 'A Spikey × Loud Silence × Hi-Polar',
    recordType: 'Collaboration',
    releaseDate: 'Aug 07, 2023',
    year: '2023',
    duration: '2:34',
    cover: '/music/hogey.jpg',
    spineBg: '#2D2021',
    spineText: '#EDE2E2',
    spineAccent: '#DC2626',
    spotifyUrl: 'https://open.spotify.com/track/1dpbtaXrFGTlXL2HVxAFWz',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/1dpbtaXrFGTlXL2HVxAFWz?utm_source=generator&theme=0',
    languages: 'Kannada / Dakhni / English',
    description:
      'Rooted in classic Bengaluru street slang, A Spikey, Loud Silence, and Hi-Polar trade razor-sharp verses over heavy bass.',
  },
  {
    id: 9,
    title: 'Hashtag',
    artists: 'Loud Silence × Pasha Bhai × Akx × Demixx',
    recordType: 'Collaboration',
    releaseDate: 'Jun 18, 2021',
    year: '2021',
    duration: '3:39',
    cover: '/music/hashtag.jpg',
    spineBg: '#996237',
    spineText: '#FDF6EC',
    spineAccent: '#2E1B0E',
    spotifyUrl: 'https://open.spotify.com/track/070V8GFCPWYjwee7ng61sm',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/070V8GFCPWYjwee7ng61sm?utm_source=generator&theme=0',
    youtubeId: 'Wl9u4nlmcmQ',
    languages: 'Dakhni / Hindi / Kannada / English',
    description:
      'An iconic 080 underground linkup bringing together Loud Silence, Dakhni pioneer Pasha Bhai, and Akx over Demixx Beats.',
  },
  {
    id: 10,
    title: '7 Sins',
    artists: 'Loud Silence × King Sinister × Demixx × VAR!N',
    recordType: 'Collaboration',
    releaseDate: 'Mar 26, 2021',
    year: '2021',
    duration: '2:35',
    cover: '/music/7-sins.jpg',
    spineBg: '#7F1D1D',
    spineText: '#FEF2F2',
    spineAccent: '#FCA5A5',
    spotifyUrl: 'https://open.spotify.com/track/7nHWZR2apIXl7smr6P17tn',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/7nHWZR2apIXl7smr6P17tn?utm_source=generator&theme=0',
    languages: 'English / Hindi',
    description:
      'Dark, aggressive, and technically surgical—Loud Silence and King Sinister dissect human vices bar by bar.',
  },
  {
    id: 11,
    title: 'Night Show',
    artists:
      'Loud Silence × Siyaahi × A-Gan × MC Headshot × The Rhyming Man × RSHN × Ankith Gupta × VAR!N',
    recordType: 'Cypher Anthem',
    releaseDate: 'Feb 05, 2021',
    year: '2021',
    duration: '5:24',
    cover: '/music/night-show.jpg',
    spineBg: '#365F85',
    spineText: '#F0F7FF',
    spineAccent: '#93C5FD',
    spotifyUrl: 'https://open.spotify.com/track/4HC4VCiUBvISrqRSLPF7DI',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4HC4VCiUBvISrqRSLPF7DI?utm_source=generator&theme=0',
    languages: 'Pan-India Multilingual',
    description:
      'Featured in Rolling Stone India—a monumental 5-minute pan-Indian posse cut uniting eight emcees across state lines.',
  },
  {
    id: 12,
    title: 'Tower Of Babel 2.0',
    artists: 'Pasha Bhai × A.V.P × Loud Silence × Luthor × King Sinister × Agaahi',
    recordType: 'Cypher Anthem',
    releaseDate: 'Jan 28, 2020',
    year: '2020',
    duration: '5:17',
    cover: '/music/tower-of-babel-2.jpg',
    spineBg: '#E3DDD1',
    spineText: '#1E1B16',
    spineAccent: '#A16207',
    spotifyUrl: 'https://open.spotify.com/track/4JVLJU2cPIHbv41vhHKkmB',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4JVLJU2cPIHbv41vhHKkmB?utm_source=generator&theme=0',
    youtubeId: 'BrJ88zdqLfM',
    languages: 'Kannada / Dakhni / Tamil / Hindi / English',
    description:
      "The founding manifesto of Bengaluru's Tower of Babel cypher movement—six emcees across five languages on one mic.",
  },
];

const videoVault: VideoItem[] = [
  {
    id: 'aPBeKIlocz8',
    title: 'Nadaan (Official Music Video)',
    subtitle: 'Raw emotion and nocturnal street cinematography.',
    credits: 'Loud Silence • Prod. Kyzer',
    year: '2025',
    tag: 'Official Video',
  },
  {
    id: '3fLtcFwUZEA',
    title: "Writer's Block",
    subtitle: 'High-density lyrical performance dissecting creative obsession.',
    credits: 'Loud Silence • Prod. Demixx Beats',
    year: '2025',
    tag: 'Lyrical Visual',
  },
  {
    id: 'FRQ_lWCvuI8',
    title: 'Wide Awake',
    subtitle: 'Late-night introspection and rapid-fire pocket control.',
    credits: 'Loud Silence • Prod. ARVMBEATS',
    year: '2025',
    tag: 'Studio Visual',
  },
  {
    id: 'Bg6a9lE9S-E',
    title: 'Besharam',
    subtitle: 'Unfiltered Hindi/Urdu aggression over heavy percussion.',
    credits: 'Loud Silence • Prod. Kyzer',
    year: '2025',
    tag: 'Single Visual',
  },
  {
    id: 'BlyNTRUBA1s',
    title: 'Kaun?',
    subtitle: 'Underground statement questioning industry gatekeepers.',
    credits: 'Loud Silence • Prod. Wander',
    year: '2024',
    tag: 'Official Video',
  },
  {
    id: 'B_SbbRWyR8M',
    title: 'Nagavalli ft. A-Spikey',
    subtitle: 'South Indian folklore meets trap-metal intensity.',
    credits: 'Loud Silence ft. A-Spikey',
    year: '2024',
    tag: 'Collab Video',
  },
  {
    id: 'Wl9u4nlmcmQ',
    title: '#Hashtag — Pasha Bhai × Loud Silence × Akx',
    subtitle: 'Classic 080 street linkup across Dakhni, Hindi, and English.',
    credits: 'Prod. Demixx Beats',
    year: '2021',
    tag: '080 Classic',
  },
  {
    id: 'BrJ88zdqLfM',
    title: 'Tower of Babel 2.0 | Bangalore Cypher',
    subtitle: 'The landmark multilingual cypher that united Bengaluru hip-hop.',
    credits: '6 Emcees • 5 Languages',
    year: '2020',
    tag: 'Cypher Archive',
  },
];

type CatalogFilter = 'ALL' | 'SOLO' | 'COLLAB' | 'CYPHER';
type ViewMode = 'SHELF' | 'LIST';

const filterTracksBy = (filter: CatalogFilter) =>
  tracks.filter((t) => {
    if (filter === 'ALL') return true;
    if (filter === 'SOLO') {
      return t.recordType === 'Latest Single' || t.recordType === 'Lead Single';
    }
    if (filter === 'COLLAB') return t.recordType === 'Collaboration';
    if (filter === 'CYPHER') return t.recordType === 'Cypher Anthem';
    return true;
  });

const modIndex = (n: number, len: number) => (len === 0 ? 0 : ((n % len) + len) % len);

export default function MusicSection() {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(videoVault[0]);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('SHELF');
  const [shelfStep, setShelfStep] = useState<number>(0);
  const [dragFrac, setDragFrac] = useState<number>(0);
  const [pulledTrackId, setPulledTrackId] = useState<number | null>(null);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [isCompact, setIsCompact] = useState<boolean>(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [expandedListId, setExpandedListId] = useState<number | null>(null);

  const visualsRef = useRef<HTMLElement | null>(null);
  const currentStepRef = useRef<number>(0);
  const dragStartXRef = useRef<number | null>(null);
  const dragFracRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelStepAtRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncCompact = () => setIsCompact(mq.matches);
    const timer = setTimeout(syncCompact, 0);
    mq.addEventListener('change', syncCompact);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener('change', syncCompact);
    };
  }, []);

  const filteredTracks = filterTracksBy(catalogFilter);
  const len = filteredTracks.length;
  const isBeltMode = len >= 7;

  const safeShelfIndex =
    len === 0
      ? 0
      : isBeltMode
        ? modIndex(shelfStep, len)
        : Math.max(0, Math.min(shelfStep, len - 1));
  const focusedShelfTrack = filteredTracks[safeShelfIndex] || filteredTracks[0] || tracks[0];
  const pulledTrack =
    pulledTrackId !== null
      ? filteredTracks.find((t) => t.id === pulledTrackId) || null
      : null;

  const hoveredTrackIdx =
    hoveredSlot !== null && pulledTrackId === null && len > 0
      ? isBeltMode
        ? modIndex(hoveredSlot, len)
        : hoveredSlot
      : null;
  const hoveredTrack =
    hoveredTrackIdx !== null ? filteredTracks[hoveredTrackIdx] || null : null;

  const readoutTrack = pulledTrack || hoveredTrack || focusedShelfTrack;
  const readoutIndex = readoutTrack
    ? Math.max(
        0,
        filteredTracks.findIndex((t) => t.id === readoutTrack.id)
      )
    : safeShelfIndex;
  const isPulled = pulledTrack !== null && pulledTrack.id === focusedShelfTrack?.id;

  const getRelativeOffset = (idx: number, centerIdx: number, count: number) => {
    const raw = idx - centerIdx;
    if (count < 7) return raw;
    const half = count / 2;
    if (raw > half) return raw - count;
    if (raw < -half) return raw + count;
    return raw;
  };

  const handleSelectTrack = (track: TrackItem) => {
    if (track.youtubeId) {
      const matchingVid = videoVault.find((v) => v.id === track.youtubeId);
      if (matchingVid) {
        setActiveVideo(matchingVid);
      }
    }
  };

  const renderTrackEmbed = (track: TrackItem) =>
    track.spotifyRestricted && track.youtubeId ? (
      <div className="h-[152px] w-full rounded-xl overflow-hidden bg-black">
        <iframe
          key={`yt-${track.youtubeId}`}
          src={`https://www.youtube.com/embed/${track.youtubeId}?rel=0`}
          title={`${track.title} official video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    ) : (
      <div className="rounded-xl overflow-hidden bg-black/60">
        <iframe
          key={track.spotifyEmbedUrl}
          src={track.spotifyEmbedUrl}
          title={`Spotify player for ${track.title}`}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="w-full border-0"
        />
      </div>
    );

  const jumpToVisual = (youtubeId: string) => {
    const matchingVid = videoVault.find((v) => v.id === youtubeId);
    if (matchingVid) {
      setActiveVideo(matchingVid);
    }
    visualsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterChange = (nextFilter: CatalogFilter) => {
    const nextList = filterTracksBy(nextFilter);
    const initialStep =
      nextList.length < 7 ? Math.floor((nextList.length - 1) / 2) : 0;
    currentStepRef.current = initialStep;
    setCatalogFilter(nextFilter);
    setShelfStep(initialStep);
    setDragFrac(0);
    dragFracRef.current = 0;
    setPulledTrackId(null);
    setHoveredSlot(null);
    setExpandedListId(null);
  };

  const stepShelf = (direction: number) => {
    if (len === 0) return;
    const prev = currentStepRef.current;
    const nextStep = isBeltMode
      ? prev + direction
      : modIndex(Math.max(0, Math.min(prev, len - 1)) + direction, len);
    currentStepRef.current = nextStep;
    setShelfStep(nextStep);
    const nextIdx = isBeltMode ? modIndex(nextStep, len) : nextStep;
    const nextTrack = filteredTracks[nextIdx];
    if (nextTrack) {
      if (pulledTrackId !== null) {
        setPulledTrackId(nextTrack.id);
      }
      handleSelectTrack(nextTrack);
    }
  };

  const focusTrackByIndex = (targetIdx: number) => {
    if (len === 0) return;
    const prev = currentStepRef.current;
    const currentIdx = isBeltMode
      ? modIndex(prev, len)
      : Math.max(0, Math.min(prev, len - 1));
    const nextStep = isBeltMode
      ? prev + getRelativeOffset(targetIdx, currentIdx, len)
      : targetIdx;
    currentStepRef.current = nextStep;
    setShelfStep(nextStep);
    const targetTrack = filteredTracks[targetIdx];
    if (targetTrack) {
      if (pulledTrackId !== null) setPulledTrackId(targetTrack.id);
      handleSelectTrack(targetTrack);
    }
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || pulledTrack !== null) return;
    dragStartXRef.current = e.clientX;
    dragFracRef.current = 0;
    didDragRef.current = false;
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null || pulledTrack !== null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      didDragRef.current = true;
    }
    const stepPx = isCompact ? 60 : 82;
    let frac = -deltaX / stepPx;
    if (!isBeltMode) {
      const minFrac = -safeShelfIndex - 0.35;
      const maxFrac = len - 1 - safeShelfIndex + 0.35;
      frac = Math.max(minFrac, Math.min(maxFrac, frac));
    }
    dragFracRef.current = frac;
    setDragFrac(frac);
  };

  const commitDragSnap = () => {
    if (dragStartXRef.current === null) return;
    const snapSteps = Math.round(dragFracRef.current);
    dragStartXRef.current = null;
    dragFracRef.current = 0;
    setDragFrac(0);
    if (snapSteps !== 0) {
      if (isBeltMode) {
        stepShelf(snapSteps);
      } else {
        const clampedTarget = Math.max(0, Math.min(len - 1, safeShelfIndex + snapSteps));
        focusTrackByIndex(clampedTarget);
      }
    }
    setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  };

  const handleStagePointerLeave = () => {
    setHoveredSlot(null);
    commitDragSnap();
  };

  const handleStageWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    const horizontalIntent = absX > absY && absX > 3;
    const shiftWheelIntent = e.shiftKey && absY > 3;
    if (!horizontalIntent && !shiftWheelIntent) return;

    e.preventDefault();
    const delta = horizontalIntent ? e.deltaX : e.deltaY;
    wheelAccumRef.current += delta;

    const now = e.timeStamp;
    if (Math.abs(wheelAccumRef.current) >= 44 && now - lastWheelStepAtRef.current > 80) {
      stepShelf(wheelAccumRef.current > 0 ? 1 : -1);
      wheelAccumRef.current = 0;
      lastWheelStepAtRef.current = now;
    }
  };

  return (
    <div id="music" className="relative bg-neutral-950 text-white">
      {/* Unified Scroll-Over Canvas Background (Constellations + Film Grain) */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 h-screen -mb-[100vh] z-0 overflow-hidden"
      >
        <ConstellationBackground />
        <FilmGrainOverlay />
      </div>

      {/* =====================================================================
          SECTION 1: EDITORIAL HERO HEADER (Flows Directly Into 3D Shelf)
         ===================================================================== */}
      <section className="relative z-10 pt-20 pb-8 md:pt-24 md:pb-10 px-4 md:px-8 overflow-x-clip">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h1 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tighter leading-none mb-5">
            Sound &amp; <span className="text-red-600">Catalog</span>
          </h1>

          {/* Subtle Marquee */}
          <div className="w-full max-w-4xl overflow-hidden mb-7 opacity-50">
            <motion.div
              className="flex whitespace-nowrap font-oswald text-lg tracking-[0.2em] uppercase text-neutral-500"
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, ease: 'linear', duration: 22 }}
            >
              {Array(8)
                .fill("Show Me To The World • Nadaan • Writer's Block • Night Show • Tower Of Babel • ")
                .map((text, i) => (
                  <span key={i} className="mr-4">
                    {text}
                  </span>
                ))}
            </motion.div>
          </div>

          <a
            href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full bg-neutral-900 hover:bg-white text-neutral-200 hover:text-black text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <span>Follow on Spotify</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: COMPLETE DISCOGRAPHY (Glides over shared canvas)
         ===================================================================== */}
      <section className="relative z-10 pt-10 pb-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="font-oswald text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                Full <span className="text-neutral-800">Discography</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Sliding layoutId Filter Pills */}
              <div className="inline-flex flex-wrap gap-1 bg-neutral-900 p-1.5 rounded-full">
                {(
                  [
                    { key: 'ALL', label: `All (${tracks.length})` },
                    { key: 'SOLO', label: 'Solo' },
                    { key: 'COLLAB', label: 'Collabs' },
                    { key: 'CYPHER', label: 'Cyphers' },
                  ] as { key: CatalogFilter; label: string }[]
                ).map((tab) => {
                  const isActive = catalogFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => handleFilterChange(tab.key)}
                      className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="music-filter-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-red-600 shadow-lg"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Clean 3D Shelf / List View Toggle */}
              <div className="inline-flex bg-neutral-900 p-1.5 rounded-full">
                <button
                  type="button"
                  onClick={() => setViewMode('SHELF')}
                  aria-label="3D Shelf view"
                  title="3D Record Shelf"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'SHELF'
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Layers size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('LIST')}
                  aria-label="List view"
                  title="Tracklist View"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'LIST'
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <ListMusic size={14} />
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'SHELF' ? (
            /* 3D PLASTIC VINYL SHELF MODE (Continuous Belt + Stationary Hit Rail + Magnetic Wave) */
            <div className="bg-[#08080b] rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
              {/* Interactive Architectural Shelf Stage Wrapper (2D Vignettes outside 3D perspective) */}
              <div
                tabIndex={0}
                onPointerDown={handleStagePointerDown}
                onPointerMove={handleStagePointerMove}
                onPointerUp={commitDragSnap}
                onPointerCancel={commitDragSnap}
                onPointerLeave={handleStagePointerLeave}
                onWheel={handleStageWheel}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') stepShelf(-1);
                  if (e.key === 'ArrowRight') stepShelf(1);
                  if (e.key === 'Escape') setPulledTrackId(null);
                }}
                aria-label="3D Vinyl Record Shelf — drag, scroll horizontally, use arrow keys, or click a spine"
                className="relative h-[320px] sm:h-[430px] w-full outline-none select-none overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
                style={{
                  background:
                    'radial-gradient(ellipse 74% 64% at 50% 36%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 52%, #070709 88%)',
                }}
              >
                {/* Physical Satin Acrylic Shelf Deck & Flush Horizon Line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[82px] sm:h-[104px] border-t border-white/10 z-10"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, rgba(15,15,18,0.95) 35%, #050506 100%)',
                  }}
                />

                {/* 3D Perspective Rack Container (Visual Only — Hit Rail Above Handles Interactions & Accessibility) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    perspective: '1400px',
                    perspectiveOrigin: '50% 48%',
                  }}
                >
                  {(() => {
                    const maxVisible = isCompact ? 3 : 5;
                    const slotRange: number[] = [];
                    if (isBeltMode) {
                      for (
                        let v = shelfStep - (maxVisible + 1);
                        v <= shelfStep + (maxVisible + 1);
                        v++
                      ) {
                        slotRange.push(v);
                      }
                    } else {
                      for (let i = 0; i < len; i++) {
                        slotRange.push(i);
                      }
                    }

                    const sleeveSize = isCompact ? 176 : 244;
                    const spineThickness = isCompact ? 14 : 18;
                    const halfW = sleeveSize / 2;
                    const halfT = spineThickness / 2;
                    const hasAnyPulled = pulledTrack !== null;
                    const isDragging = dragFrac !== 0;

                    const desktopCurve = [
                      { f: 0, x: 0, angle: 90, z: 22 },
                      { f: 1, x: 86, angle: 80, z: -10 },
                      { f: 2, x: 178, angle: 71, z: -22 },
                      { f: 3, x: 290, angle: 61, z: -34 },
                      { f: 4, x: 422, angle: 51, z: -46 },
                      { f: 5, x: 568, angle: 41, z: -58 },
                      { f: 6, x: 712, angle: 34, z: -78 },
                    ];
                    const mobileCurve = [
                      { f: 0, x: 0, angle: 90, z: 18 },
                      { f: 1, x: 64, angle: 79, z: -8 },
                      { f: 2, x: 136, angle: 68, z: -20 },
                      { f: 3, x: 220, angle: 56, z: -32 },
                      { f: 4, x: 315, angle: 44, z: -48 },
                    ];
                    const curve = isCompact ? mobileCurve : desktopCurve;

                    const samplePose = (rawF: number) => {
                      const s = Math.sign(rawF);
                      const a = Math.min(Math.abs(rawF), curve.length - 1);
                      const lo = Math.floor(a);
                      const hi = Math.min(curve.length - 1, lo + 1);
                      const t = a - lo;
                      const p0 = curve[lo];
                      const p1 = curve[hi];
                      const xVal = s * (p0.x + (p1.x - p0.x) * t);
                      const zVal = p0.z + (p1.z - p0.z) * t;
                      const angleMag = p0.angle + (p1.angle - p0.angle) * t;
                      return { xVal, zVal, angleMag };
                    };

                    return slotRange.map((v) => {
                      const trackIdx = isBeltMode ? modIndex(v, len) : v;
                      const track = filteredTracks[trackIdx];
                      if (!track) return null;

                      const f = v - (shelfStep + dragFrac);
                      const absF = Math.abs(f);
                      const signF = Math.sign(f);
                      const isBeyondEdge = absF > maxVisible + 0.35;

                      const { xVal, zVal, angleMag } = samplePose(f);
                      const smallAngleBoost = !isBeltMode && len <= 4 ? -14 : 0;

                      const isHoveredItem =
                        hoveredSlot === v && !hasAnyPulled && !isDragging;
                      const hoverDelta =
                        hoveredSlot !== null && !hasAnyPulled && !isDragging
                          ? v - hoveredSlot
                          : 99;
                      const hoverAbs = Math.abs(hoverDelta);
                      const hoverSign = Math.sign(hoverDelta);

                      const magneticPush =
                        hoveredSlot !== null &&
                        !hasAnyPulled &&
                        !isDragging &&
                        hoverAbs > 0 &&
                        hoverAbs <= 2
                          ? hoverSign *
                            (hoverAbs === 1
                              ? isCompact
                                ? 12
                                : 26
                              : isCompact
                                ? 4
                                : 10)
                          : 0;

                      const partShift =
                        hasAnyPulled
                          ? signF === 0
                            ? 0
                            : signF * (isCompact ? 44 : 100)
                          : 0;

                      const baseRotate =
                        Math.abs(f) < 0.01
                          ? -90
                          : signF * Math.max(22, angleMag + smallAngleBoost);
                      const hoverRotate =
                        Math.abs(f) < 0.01
                          ? -44
                          : signF * Math.max(28, angleMag + smallAngleBoost - 24);

                      const rotateY = isHoveredItem
                        ? hoverRotate
                        : hoveredSlot !== null &&
                            !hasAnyPulled &&
                            !isDragging &&
                            hoverAbs === 1
                          ? baseRotate + hoverSign * 4
                          : baseRotate;

                      const x = xVal + magneticPush + partShift;
                      const z = hasAnyPulled
                        ? -85
                        : isHoveredItem
                          ? 68
                          : hoverAbs === 1 && !isDragging
                            ? zVal + 20
                            : zVal;
                      const y = hasAnyPulled
                        ? 0
                        : isHoveredItem
                          ? -12
                          : hoverAbs === 1 && !isDragging
                            ? -4
                            : 0;
                      const scale = hasAnyPulled ? 0.94 : isHoveredItem ? 1.03 : 1;
                      const opacity = isBeyondEdge
                        ? 0
                        : hasAnyPulled
                          ? isCompact
                            ? 0.08
                            : 0.14
                          : absF > maxVisible - 0.5
                            ? Math.max(0.25, 1 - (absF - (maxVisible - 0.5)) * 0.8)
                            : 1;

                      const isFocused = Math.abs(f) < 0.5 && !isDragging;
                      const catalogNum = String(trackIdx + 1).padStart(2, '0');
                      const shortSpineTitle = track.title.toUpperCase();

                      return (
                        <motion.div
                          key={isBeltMode ? `slot-${v}` : `item-${track.id}`}
                          animate={{ x, y, z, rotateY, scale, opacity }}
                          transition={
                            isDragging
                              ? { duration: 0.05, ease: 'linear' }
                              : {
                                  type: 'spring',
                                  stiffness: 205,
                                  damping: 25,
                                  mass: 0.85,
                                }
                          }
                          style={{
                            width: sleeveSize,
                            height: sleeveSize,
                            marginLeft: -halfW,
                            bottom: isCompact ? 82 : 104,
                            zIndex: isHoveredItem ? 50 : 30 - Math.round(absF),
                            transformStyle: 'preserve-3d',
                            transformOrigin: 'bottom center',
                          }}
                          className="absolute left-1/2"
                        >
                          {/* 1. FRONT COVER FACE (+Z) */}
                          <div
                            className="absolute inset-0 rounded-[2px] overflow-hidden bg-neutral-900 shadow-[0_14px_30px_rgba(0,0,0,0.85)]"
                            style={{
                              transform: `translateZ(${halfT}px)`,
                              backfaceVisibility: 'hidden',
                            }}
                          >
                            <Image
                              src={track.cover}
                              alt={track.title}
                              fill
                              sizes="(max-width: 768px) 176px, 244px"
                              className="object-cover brightness-100"
                              draggable={false}
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.02) 32%, rgba(0,0,0,0.18) 100%)',
                              }}
                            />
                          </div>

                          {/* 2. BACK JACKET FACE (-Z) */}
                          <div
                            className="absolute inset-0 rounded-[2px] border border-white/10"
                            style={{
                              backgroundColor: '#121215',
                              transform: `rotateY(180deg) translateZ(${halfT}px)`,
                              backfaceVisibility: 'hidden',
                            }}
                          />

                          {/* 3. RIGHT PHYSICAL 3D SPINE (+X) */}
                          <div
                            className="absolute top-0 bottom-0 flex flex-col items-center justify-between py-2.5 px-0.5 rounded-[1px]"
                            style={{
                              width: spineThickness,
                              left: halfW - halfT,
                              backgroundColor: track.spineBg,
                              color: track.spineText,
                              transform: `rotateY(90deg) translateZ(${halfW}px)`,
                              backfaceVisibility: 'hidden',
                              boxShadow:
                                'inset 1px 0 0 rgba(255,255,255,0.22), inset -1px 0 0 rgba(0,0,0,0.35)',
                            }}
                          >
                            <span
                              className="h-2.5 w-1.5 rounded-[1px] shrink-0 relative"
                              style={{ backgroundColor: track.spineAccent }}
                            >
                              {track.youtubeId && (
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-red-500" />
                              )}
                            </span>
                            <span
                              className="font-mono text-[8px] sm:text-[9px] font-bold tracking-[0.14em] uppercase truncate max-h-[140px] sm:max-h-[185px] leading-none"
                              style={{ writingMode: 'vertical-rl' }}
                            >
                              {catalogNum} — {shortSpineTitle}
                            </span>
                            <span className="font-mono text-[7px] opacity-75 tracking-tighter shrink-0">
                              {track.year.slice(2)}
                            </span>
                          </div>

                          {/* 4. LEFT PHYSICAL 3D SPINE (-X) */}
                          <div
                            className="absolute top-0 bottom-0 flex flex-col items-center justify-between py-2.5 px-0.5 rounded-[1px]"
                            style={{
                              width: spineThickness,
                              left: halfW - halfT,
                              backgroundColor: track.spineBg,
                              color: track.spineText,
                              transform: `rotateY(-90deg) translateZ(${halfW}px)`,
                              backfaceVisibility: 'hidden',
                              boxShadow:
                                'inset 1px 0 0 rgba(255,255,255,0.22), inset -1px 0 0 rgba(0,0,0,0.35)',
                            }}
                          >
                            <span
                              className="h-2.5 w-1.5 rounded-[1px] shrink-0 relative"
                              style={{ backgroundColor: track.spineAccent }}
                            >
                              {track.youtubeId && (
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-red-500" />
                              )}
                            </span>
                            <span
                              className="font-mono text-[8px] sm:text-[9px] font-bold tracking-[0.14em] uppercase truncate max-h-[140px] sm:max-h-[185px] leading-none"
                              style={{ writingMode: 'vertical-rl' }}
                            >
                              {catalogNum} — {shortSpineTitle}
                            </span>
                            <span className="font-mono text-[7px] opacity-75 tracking-tighter shrink-0">
                              {track.year.slice(2)}
                            </span>
                          </div>

                          {/* 5. LIGHTWEIGHT CSS FLOOR SHADOW & ACRYLIC REFLECTION SHEEN */}
                          <div className="absolute -bottom-2.5 inset-x-0 h-3 rounded-full bg-black/90 blur-sm" />
                          <div
                            className="absolute left-0 right-0 -bottom-[38px] h-[36px] opacity-30"
                            style={{
                              transform: `translateZ(${halfT}px)`,
                              background: `linear-gradient(to bottom, ${track.spineBg}66 0%, transparent 90%)`,
                            }}
                          />

                          {/* Red Active Pip Under Centered Spine */}
                          {isFocused && !hasAnyPulled && (
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2 h-1 rounded-full bg-red-600 shadow-[0_0_8px_#E50914]" />
                          )}
                        </motion.div>
                      );
                    });
                  })()}
                </div>

                {/* Edge Vignettes In Clean 2D Overlay Space (No 3D Plane Slicing) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-30 bg-gradient-to-r from-[#070709] via-[#070709]/65 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-30 bg-gradient-to-l from-[#070709] via-[#070709]/65 to-transparent"
                />

                {/* Stationary 2D Hit-Rail (Eliminates Rotating Hitbox Flicker 100%) */}
                {pulledTrack === null && (
                  <div className="absolute inset-0 z-40">
                    {(() => {
                      const maxVisible = isCompact ? 3 : 5;
                      const hitSlots: number[] = [];
                      if (isBeltMode) {
                        for (let v = shelfStep - maxVisible; v <= shelfStep + maxVisible; v++) {
                          hitSlots.push(v);
                        }
                      } else {
                        for (let i = 0; i < len; i++) {
                          hitSlots.push(i);
                        }
                      }
                      const desktopX = [0, 86, 178, 290, 422, 568];
                      const mobileX = [0, 64, 136, 220];
                      const desktopWidths = [56, 72, 92, 114, 132, 136];
                      const mobileWidths = [46, 58, 70, 82];

                      return hitSlots.map((v) => {
                        const rel = v - shelfStep;
                        const abs = Math.abs(rel);
                        const s = Math.sign(rel);
                        const xArr = isCompact ? mobileX : desktopX;
                        const wArr = isCompact ? mobileWidths : desktopWidths;
                        const clamped = Math.min(abs, xArr.length - 1);
                        const slotX = rel === 0 ? 0 : s * xArr[clamped];
                        const slotW = wArr[clamped];
                        const trackIdx = isBeltMode ? modIndex(v, len) : v;
                        const track = filteredTracks[trackIdx];
                        if (!track) return null;

                        return (
                          <button
                            key={`hit-${v}`}
                            type="button"
                            onMouseEnter={() => {
                              if (dragStartXRef.current === null) setHoveredSlot(v);
                            }}
                            onClick={() => {
                              if (didDragRef.current) return;
                              focusTrackByIndex(trackIdx);
                              setPulledTrackId(track.id);
                              setHoveredSlot(null);
                            }}
                            style={{
                              width: slotW,
                              marginLeft: slotX - slotW / 2,
                              bottom: isCompact ? 82 : 104,
                              height: isCompact ? 186 : 256,
                            }}
                            aria-label={`${track.title} by ${track.artists}`}
                            className="absolute left-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-600/70"
                          />
                        );
                      });
                    })()}
                  </div>
                )}

                {/* Symmetrical Aligned Inspect & Inline Player Overlay */}
                <AnimatePresence mode="wait">
                  {pulledTrack && (
                    <motion.div
                      key={`overlay-${pulledTrack.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onClick={(e) => {
                        if (e.target === e.currentTarget) setPulledTrackId(null);
                      }}
                      className="absolute inset-0 z-[70] flex items-center justify-center px-5 sm:px-8 lg:px-12"
                    >
                      <div
                        onPointerDown={(e) => e.stopPropagation()}
                        onWheel={(e) => e.stopPropagation()}
                        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center pointer-events-none"
                      >
                        {/* Left Column: Pulled Vinyl Jacket + Spinning Red-Label LP */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: 18 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.92, y: 14 }}
                          transition={{
                            type: 'spring',
                            stiffness: 210,
                            damping: 24,
                            mass: 0.85,
                          }}
                          className="md:col-span-5 flex justify-center pointer-events-auto"
                        >
                          <button
                            type="button"
                            onClick={() => setPulledTrackId(null)}
                            title="Click sleeve to return to shelf"
                            aria-label={`Return ${pulledTrack.title} to shelf`}
                            className="relative w-[196px] h-[196px] sm:w-[228px] sm:h-[228px] lg:w-[248px] lg:h-[248px] md:pr-8 cursor-pointer group focus-visible:outline-none"
                          >
                            {/* Grooved Matte Vinyl Disc Peeking Out */}
                            {!isCompact && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute top-[6%] right-0 h-[88%] aspect-square rounded-full border border-white/10 shadow-2xl flex items-center justify-center animate-spin"
                                style={{
                                  animationDuration: '11s',
                                  background:
                                    'repeating-radial-gradient(circle at center, #09090b 0px, #09090b 2px, #19191d 3px, #09090b 4px)',
                                }}
                              >
                                <div className="w-[34%] h-[34%] rounded-full bg-red-600 flex items-center justify-center shadow-inner">
                                  <div className="h-2.5 w-2.5 rounded-full bg-black" />
                                </div>
                              </div>
                            )}

                            {/* Clean Crisp Album Sleeve */}
                            <div className="relative z-10 w-[88%] h-full md:h-[96%] rounded-[3px] overflow-hidden bg-neutral-900 shadow-[0_24px_55px_rgba(0,0,0,0.95)] ring-1 ring-white/15 group-hover:ring-white/30 transition-all mx-auto md:mx-0">
                              <Image
                                src={pulledTrack.cover}
                                alt={pulledTrack.title}
                                fill
                                sizes="(max-width: 768px) 196px, 248px"
                                className="object-cover"
                              />
                            </div>
                          </button>
                        </motion.div>

                        {/* Right Column: Aligned Liner Notes + Inline Spotify/Video Embed */}
                        {!isCompact && (
                          <motion.div
                            initial={{ opacity: 0, x: 24, scale: 0.98 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 16, scale: 0.98 }}
                            transition={{
                              type: 'spring',
                              stiffness: 220,
                              damping: 25,
                              mass: 0.85,
                            }}
                            className="md:col-span-7 pointer-events-auto rounded-2xl border border-white/10 bg-neutral-900/95 p-5 lg:p-6 shadow-2xl"
                          >
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-red-500">
                                /{String(readoutIndex + 1).padStart(2, '0')} •{' '}
                                {pulledTrack.recordType} • {pulledTrack.releaseDate}
                              </span>
                              <button
                                type="button"
                                onClick={() => setPulledTrackId(null)}
                                aria-label="Put vinyl sleeve back on shelf"
                                className="h-7 w-7 rounded-full bg-neutral-800 hover:bg-white text-neutral-300 hover:text-black flex items-center justify-center cursor-pointer transition-colors shrink-0"
                              >
                                <X size={13} />
                              </button>
                            </div>

                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="font-oswald text-2xl lg:text-3xl font-bold uppercase text-white tracking-tight leading-none">
                                {pulledTrack.title}
                              </h3>
                              <span className="text-[11px] font-mono text-neutral-400">
                                {pulledTrack.languages} • {pulledTrack.duration}
                              </span>
                            </div>
                            <p className="text-xs font-mono text-neutral-400 mt-1 line-clamp-1">
                              {pulledTrack.artists}
                            </p>

                            <p className="text-xs lg:text-sm text-neutral-300 leading-relaxed mt-2.5 line-clamp-2">
                              {pulledTrack.description}
                            </p>

                            <div className="mt-3.5">{renderTrackEmbed(pulledTrack)}</div>

                            <div className="flex flex-wrap items-center justify-between gap-2.5 mt-3.5 pt-3 border-t border-white/10">
                              <div className="flex flex-wrap items-center gap-2">
                                <a
                                  href={pulledTrack.spotifyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-white text-neutral-200 hover:text-black text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <span>Open Spotify</span>
                                  <ArrowUpRight size={12} />
                                </a>

                                {pulledTrack.youtubeId && (
                                  <button
                                    type="button"
                                    onClick={() => jumpToVisual(pulledTrack.youtubeId!)}
                                    className="px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-red-600 text-neutral-200 hover:text-white text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                                  >
                                    <Film size={12} />
                                    <span>Watch Film ↓</span>
                                  </button>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => setPulledTrackId(null)}
                                className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer transition-colors"
                              >
                                Put Back
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Clean Minimal Shelf Bar & Live Hover/Focus Readout Below Deck */}
              {readoutTrack && (
                <div className="px-5 sm:px-10 py-6 border-t border-white/5 bg-[#08080a]/95">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="min-w-0 text-center sm:text-left">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-red-600 inline-flex items-center gap-2 mb-1">
                        <span>
                          /{String(readoutIndex + 1).padStart(2, '0')} of{' '}
                          {String(filteredTracks.length).padStart(2, '0')} •{' '}
                          {hoveredTrack ? 'Previewing Spine' : readoutTrack.recordType}
                        </span>
                        {readoutTrack.youtubeId && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-neutral-400">
                            • <Film size={10} className="text-red-500" /> Visual
                          </span>
                        )}
                      </span>
                      <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight truncate">
                        {readoutTrack.title}
                      </h3>
                      <p className="text-xs font-mono text-neutral-400 mt-0.5 truncate">
                        {readoutTrack.artists} • {readoutTrack.releaseDate} •{' '}
                        {readoutTrack.duration}
                      </p>
                    </div>

                    {/* Steppers + Dots + Unified Listen/Put Back Toggle */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => stepShelf(-1)}
                        aria-label="Previous sleeve on shelf"
                        className="h-9 w-9 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft size={16} />
                      </button>

                      <div className="hidden md:flex items-center gap-1.5 px-2">
                        {filteredTracks.map((t, i) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => focusTrackByIndex(i)}
                            title={`${t.title} (${t.year})`}
                            aria-label={`Focus ${t.title}`}
                            className={`relative h-1.5 rounded-full transition-all cursor-pointer ${
                              i === safeShelfIndex
                                ? 'w-5 bg-red-600'
                                : hoveredTrack?.id === t.id
                                  ? 'w-3 bg-white/80'
                                  : 'w-1.5 bg-neutral-700 hover:bg-neutral-500'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => stepShelf(1)}
                        aria-label="Next sleeve on shelf"
                        className="h-9 w-9 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setPulledTrackId(isPulled ? null : focusedShelfTrack.id)
                        }
                        className={`px-5 py-2 rounded-full font-oswald text-sm font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isPulled
                            ? 'bg-neutral-800 hover:bg-neutral-700 text-white border border-white/15'
                            : 'bg-white hover:bg-red-600 text-black hover:text-white'
                        }`}
                      >
                        {isPulled ? (
                          <>
                            <X size={14} />
                            <span>Put Back</span>
                          </>
                        ) : (
                          <>
                            <Play size={13} className="fill-current" />
                            <span>Pull &amp; Listen</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Animated Mobile Liner-Notes & Player Accordion When Pulled */}
                  <AnimatePresence>
                    {pulledTrack && isCompact && (
                      <motion.div
                        key={`mobile-liner-${pulledTrack.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-4 border-t border-white/10 space-y-3 text-center">
                          <p className="text-xs text-neutral-300 leading-relaxed">
                            {pulledTrack.description}
                          </p>
                          {renderTrackEmbed(pulledTrack)}
                          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                            <span className="text-[10px] font-mono border border-white/10 px-2.5 py-1 rounded-full text-neutral-400">
                              {pulledTrack.languages}
                            </span>
                            <a
                              href={pulledTrack.spotifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono border border-white/15 bg-neutral-900 px-3 py-1 rounded-full text-neutral-200 inline-flex items-center gap-1"
                            >
                              <span>Spotify</span>
                              <ArrowUpRight size={11} />
                            </a>
                            {pulledTrack.youtubeId && (
                              <button
                                type="button"
                                onClick={() => jumpToVisual(pulledTrack.youtubeId!)}
                                className="text-[10px] font-mono border border-red-600/40 bg-red-600/10 px-3 py-1 rounded-full text-red-400 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Film size={11} />
                                <span>Watch Film</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          ) : (
            /* Editorial Hairline Rows With Inline Animated Accordion Player */
            <div className="flex flex-col">
              {filteredTracks.map((track, idx) => {
                const isExpanded = expandedListId === track.id;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={track.id}
                    className={`border-t border-neutral-800 transition-colors ${
                      isExpanded ? 'bg-neutral-900/45' : 'hover:bg-neutral-900/30'
                    }`}
                  >
                    <motion.div
                      onClick={() => {
                        focusTrackByIndex(idx);
                        setExpandedListId(isExpanded ? null : track.id);
                      }}
                      onMouseEnter={() => setHoveredRow(idx)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className="group py-7 md:py-9 flex flex-col md:flex-row gap-6 md:items-center justify-between px-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-5 md:w-6/12 min-w-0">
                        <span className="font-mono text-sm shrink-0 text-red-600">/{num}</span>

                        <div className="relative h-14 w-14 rounded-xl overflow-hidden shrink-0 bg-neutral-900 border border-white/10">
                          <Image
                            src={track.cover}
                            alt={track.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3
                            className={`font-oswald text-2xl md:text-3xl font-bold uppercase transition-colors truncate ${
                              isExpanded
                                ? 'text-red-600'
                                : 'text-white group-hover:text-red-600'
                            }`}
                          >
                            {track.title}
                          </h3>
                          <p className="text-xs font-mono text-neutral-400 truncate mt-0.5">
                            {track.artists}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 md:w-4/12">
                        <span className="text-xs font-mono border border-neutral-800 px-3 py-1 rounded-full text-neutral-400">
                          {track.year}
                        </span>
                        <span className="text-xs font-mono border border-neutral-800 px-3 py-1 rounded-full text-neutral-500">
                          {track.recordType}
                        </span>
                        <span className="text-xs font-mono text-neutral-600">
                          {track.duration}
                        </span>
                      </div>

                      <div className="md:w-2/12 flex items-center justify-end gap-3">
                        {isExpanded ? (
                          <span className="text-xs font-mono uppercase tracking-wider text-red-500 inline-flex items-center gap-1.5">
                            <X size={14} />
                            <span>Close</span>
                          </span>
                        ) : (
                          <motion.div
                            animate={{
                              x: hoveredRow === idx ? 0 : -10,
                              opacity: hoveredRow === idx ? 1 : 0.3,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            <ArrowRight size={24} className="text-red-600" />
                          </motion.div>
                        )}
                      </div>
                    </motion.div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.26, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                            <div className="lg:col-span-5 space-y-3">
                              <p className="text-sm text-neutral-300 leading-relaxed">
                                {track.description}
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-mono border border-white/10 bg-black/40 px-3 py-1 rounded-full text-neutral-400">
                                  {track.languages}
                                </span>
                                <a
                                  href={track.spotifyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-mono border border-white/15 bg-neutral-900 hover:bg-white text-neutral-200 hover:text-black px-3 py-1 rounded-full inline-flex items-center gap-1 transition-colors"
                                >
                                  <span>Spotify</span>
                                  <ArrowUpRight size={12} />
                                </a>
                                {track.youtubeId && (
                                  <button
                                    type="button"
                                    onClick={() => jumpToVisual(track.youtubeId!)}
                                    className="text-xs font-mono border border-red-600/40 bg-red-600/10 hover:bg-red-600 text-red-400 hover:text-white px-3 py-1 rounded-full inline-flex items-center gap-1 cursor-pointer transition-colors"
                                  >
                                    <Film size={12} />
                                    <span>Watch Film ↓</span>
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="lg:col-span-7">{renderTrackEmbed(track)}</div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              <div className="border-t border-neutral-800" />
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: VISUALS & FILMS (Glides over shared canvas)
         ===================================================================== */}
      <section
        ref={visualsRef}
        id="visuals"
        className="relative z-10 py-24 border-t border-white/[0.06] px-4 md:px-8 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-oswald text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                Visuals &amp; <span className="text-neutral-800">Films</span>
              </h2>
            </div>

            <a
              href="https://www.youtube.com/@loudsilencebangalore"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <span>YouTube Channel</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="bg-neutral-900/50 rounded-3xl border border-white/5 p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Active Video Monitor */}
              <div className="lg:col-span-7 space-y-5">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube.com/embed/${activeVideo.id}?rel=0`}
                    title={`Loud Silence — ${activeVideo.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-red-600 uppercase tracking-wider block mb-1">
                      {activeVideo.tag} • {activeVideo.year}
                    </span>
                    <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white">
                      {activeVideo.title}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-1">
                      {activeVideo.subtitle} ({activeVideo.credits})
                    </p>
                  </div>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start sm:self-center px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-white text-neutral-200 hover:text-black text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 shrink-0 transition-colors"
                  >
                    <span>Watch</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* Clean Video List */}
              <div className="lg:col-span-5 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {videoVault.map((vid) => {
                  const isSelected = activeVideo.id === vid.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className={`w-full text-left p-3 rounded-2xl flex items-center gap-3.5 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-neutral-800/90'
                          : 'hover:bg-neutral-900/70'
                      }`}
                    >
                      <div className="relative h-14 w-24 rounded-xl overflow-hidden bg-black shrink-0">
                        <Image
                          src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                          alt={vid.title}
                          fill
                          sizes="96px"
                          className={`object-cover transition-all ${
                            isSelected ? 'opacity-100' : 'opacity-70 grayscale'
                          }`}
                        />
                        <span
                          className={`absolute inset-0 flex items-center justify-center ${
                            isSelected ? 'text-red-500' : 'text-white/80'
                          }`}
                        >
                          <Play size={14} fill="currentColor" />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                          {vid.tag} • {vid.year}
                        </span>
                        <h4
                          className={`font-oswald text-base font-bold uppercase truncate ${
                            isSelected ? 'text-red-500' : 'text-white'
                          }`}
                        >
                          {vid.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
