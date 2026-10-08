'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Play,
  Pause,
  Disc,
  Radio,
  Volume2,
  Film,
  Sparkles,
  Headphones
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface TrackItem {
  id: number;
  code: string;
  title: string;
  artists: string;
  recordType: 'Latest Single' | 'Lead Single' | 'Collaboration' | 'Cypher Anthem';
  releaseDate: string;
  year: string;
  duration: string;
  cover: string;
  spotifyUrl: string;
  spotifyEmbedUrl: string;
  youtubeId?: string;
  localAudioSrc?: string;
  languages: string;
  description: string;
}

interface VideoItem {
  id: string;
  code: string;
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
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    recordType: 'Latest Single',
    releaseDate: 'Aug 14, 2026',
    year: '2026',
    duration: '3:43',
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
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    recordType: 'Lead Single',
    releaseDate: 'Sep 26, 2025',
    year: '2025',
    duration: '2:59',
    cover: '/music/nadaan.jpg',
    spotifyUrl: 'https://open.spotify.com/album/5bWB9CIlDRGZDlU7M20Bim',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/album/5bWB9CIlDRGZDlU7M20Bim?utm_source=generator&theme=0',
    youtubeId: 'aPBeKIlocz8',
    languages: 'Hindi / Urdu',
    description:
      'Produced by Kyzer, "Nadaan" pairs haunting melodic pockets with raw, confessional Hindi/Urdu lyricism—exploring vulnerability, betrayal, and the cost of staying real.'
  },
  {
    id: 3,
    code: 'LS-REC // 03',
    title: 'Overdose',
    artists: 'Mc Blue × Loud Silence × Vrun',
    recordType: 'Collaboration',
    releaseDate: 'May 08, 2025',
    year: '2025',
    duration: '2:48',
    cover: '/music/overdose.jpg',
    spotifyUrl: 'https://open.spotify.com/album/35O741UxighFqxHUfrHCBd',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/album/35O741UxighFqxHUfrHCBd?utm_source=generator&theme=0',
    languages: 'Multilingual',
    description:
      'A high-adrenaline three-way linkup with Mc Blue and Vrun built on relentless 808s, rapid cadence switches, and nocturnal street energy.'
  },
  {
    id: 4,
    code: 'LS-REC // 04',
    title: 'Ashwamedha',
    artists: 'Loud Silence × Demixx Beats × Gravity',
    recordType: 'Collaboration',
    releaseDate: 'Mar 15, 2025',
    year: '2025',
    duration: '2:47',
    cover: '/music/ashwamedha.jpg',
    spotifyUrl: 'https://open.spotify.com/album/2f7eeOTO8SyiQTX0UG19Gg',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/album/2f7eeOTO8SyiQTX0UG19Gg?utm_source=generator&theme=0',
    languages: 'Hindi / English / Sanskrit Refs',
    description:
      'Named after the ancient Vedic horse-sacrifice ritual of unchallenged sovereignty, Loud Silence links with Demixx Beats and Gravity for a ferocious lyrical war cry.'
  },
  {
    id: 5,
    code: 'LS-REC // 05',
    title: "Writer's Block",
    artists: 'Loud Silence × Demixx Beats',
    recordType: 'Lead Single',
    releaseDate: 'Feb 20, 2025',
    year: '2025',
    duration: '3:12',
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
    title: 'H O G (High On Greatness)',
    artists: 'Loud Silence',
    recordType: 'Lead Single',
    releaseDate: 'May 15, 2024',
    year: '2024',
    duration: '3:49',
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
    title: 'Purple Papers',
    artists: 'Raathee × J.K Jeevan × Loud Silence × Yaaru',
    recordType: 'Collaboration',
    releaseDate: 'Apr 19, 2024',
    year: '2024',
    duration: '3:39',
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
    title: 'Hogey',
    artists: 'A Spikey × Loud Silence × Hi-Polar',
    recordType: 'Collaboration',
    releaseDate: 'Aug 07, 2023',
    year: '2023',
    duration: '2:34',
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
    title: 'Hashtag',
    artists: 'Loud Silence × Pasha Bhai × Akx × Demixx',
    recordType: 'Collaboration',
    releaseDate: 'Jun 18, 2021',
    year: '2021',
    duration: '3:39',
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
    title: '7 Sins',
    artists: 'Loud Silence × King Sinister × Demixx × VAR!N',
    recordType: 'Collaboration',
    releaseDate: 'Mar 26, 2021',
    year: '2021',
    duration: '2:35',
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
    title: 'Night Show',
    artists: 'Loud Silence × Siyaahi × A-Gan × MC Headshot × The Rhyming Man × RSHN × Ankith Gupta × VAR!N',
    recordType: 'Cypher Anthem',
    releaseDate: 'Feb 05, 2021',
    year: '2021',
    duration: '5:24',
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
    title: 'Tower Of Babel 2.0',
    artists: 'Pasha Bhai × A.V.P × Loud Silence × Luthor × King Sinister × Agaahi',
    recordType: 'Cypher Anthem',
    releaseDate: 'Jan 28, 2020',
    year: '2020',
    duration: '5:17',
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
    title: 'Nadaan (Official Music Video)',
    subtitle: 'Directed visual for Nadaan — raw emotion and nocturnal street cinematography.',
    credits: 'Loud Silence • Prod. by Kyzer',
    year: '2025',
    tag: 'OFFICIAL MUSIC VIDEO'
  },
  {
    id: '3fLtcFwUZEA',
    code: 'VID // 02',
    title: "Writer's Block",
    subtitle: 'High-density lyrical performance visual dissecting creative obsession.',
    credits: 'Loud Silence • Prod. by Demixx Beats',
    year: '2025',
    tag: 'LYRICAL VISUAL'
  },
  {
    id: 'FRQ_lWCvuI8',
    code: 'VID // 03',
    title: 'Wide Awake',
    subtitle: 'Late-night introspection and rapid-fire pocket control.',
    credits: 'Loud Silence • Prod. by ARVMBEATS',
    year: '2025',
    tag: 'STUDIO VISUAL'
  },
  {
    id: 'Bg6a9lE9S-E',
    code: 'VID // 04',
    title: 'Besharam',
    subtitle: 'Unfiltered Hindi/Urdu aggression over heavy Kyzer percussion.',
    credits: 'Loud Silence • Prod. by Kyzer',
    year: '2025',
    tag: 'SINGLE VISUAL'
  },
  {
    id: 'BlyNTRUBA1s',
    code: 'VID // 05',
    title: 'Kaun?',
    subtitle: 'Hard-hitting underground statement questioning fake industry gatekeepers.',
    credits: 'Loud Silence • Prod. by Wander',
    year: '2024',
    tag: 'OFFICIAL VIDEO'
  },
  {
    id: 'B_SbbRWyR8M',
    code: 'VID // 06',
    title: 'Nagavalli ft. A-Spikey',
    subtitle: 'South Indian folklore meets trap-metal intensity in Bengaluru.',
    credits: 'Loud Silence ft. A-Spikey • Prod. by yngscorpio',
    year: '2024',
    tag: 'COLLAB VIDEO'
  },
  {
    id: 'Wl9u4nlmcmQ',
    code: 'VID // 07',
    title: '#Hashtag — Pasha Bhai × Loud Silence × Akx',
    subtitle: 'Classic 080 street collaboration uniting Dakhni, Hindi, and English flows.',
    credits: 'Pasha Bhai × Loud Silence × Akx • Prod. Demixx',
    year: '2021',
    tag: '080 CLASSIC'
  },
  {
    id: 'BrJ88zdqLfM',
    code: 'VID // 08',
    title: 'Tower of Babel 2.0 | Bangalore Rap Cypher',
    subtitle: 'The landmark multilingual cypher that united Bengaluru hip-hop.',
    credits: 'Pasha Bhai, A.V.P, Loud Silence, Luthor, King Sinister, Agaahi',
    year: '2020',
    tag: 'CYPHER ARCHIVE'
  }
];

type CatalogFilter = 'ALL' | 'SOLO' | 'COLLAB' | 'CYPHER';

export default function MusicSection() {
  // Default active track in the master studio deck is Nadaan (or user can switch to any of the 12 tracks)
  const [activeTrackId, setActiveTrackId] = useState<number>(2);
  const [activeVideo, setActiveVideo] = useState<VideoItem>(videoVault[0]);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('ALL');

  // Direct local MP3 player state for Writer's Block
  const [isLocalPlaying, setIsLocalPlaying] = useState(false);
  const [localProgress, setLocalProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);

  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];

  const filteredTracks = tracks.filter((t) => {
    if (catalogFilter === 'ALL') return true;
    if (catalogFilter === 'SOLO') {
      return t.recordType === 'Latest Single' || t.recordType === 'Lead Single';
    }
    if (catalogFilter === 'COLLAB') return t.recordType === 'Collaboration';
    if (catalogFilter === 'CYPHER') return t.recordType === 'Cypher Anthem';
    return true;
  });

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsLocalPlaying(true);
    const onPause = () => setIsLocalPlaying(false);
    const onEnded = () => {
      setIsLocalPlaying(false);
      setLocalProgress(0);
    };
    const onTimeUpdate = () => {
      if (audio.duration && !Number.isNaN(audio.duration)) {
        setLocalProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('timeupdate', onTimeUpdate);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
    };
  }, []);

  const toggleLocalAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      setIsLocalPlaying(false);
    }
  };

  const handleSelectTrack = (track: TrackItem) => {
    setActiveTrackId(track.id);
    if (track.youtubeId) {
      const matchingVid = videoVault.find((v) => v.id === track.youtubeId);
      if (matchingVid) {
        setActiveVideo(matchingVid);
      }
    }
    if (deckRef.current) {
      deckRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section className="relative bg-black text-white pt-20 pb-32 overflow-hidden" id="music">
      {/* Hidden Direct Audio Element for Lossless Preview of Writer's Block */}
      <audio ref={audioRef} src="/Writer's-Block.mp3" preload="metadata" />

      {/* Giant Hollow Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-16 -left-6 font-oswald text-[20vw] font-bold uppercase leading-none whitespace-nowrap opacity-20"
        style={{
          WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)',
          color: 'transparent'
        }}
      >
        SONIC VAULT {'//'} 750 WPM
      </div>

      {/* Top Brutalist Telemetry Ribbon */}
      <div className="border-y border-neutral-800 bg-neutral-950/90 py-2.5 mb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          <span className="flex items-center gap-2 text-red-500">
            <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
            MASTER DISCOGRAPHY ARCHIVE (2020 → 2026)
          </span>
          <span className="hidden md:inline">
            5 LANGUAGES: ENGLISH • HINDI • KANNADA • BENGALI • DAKHNI
          </span>
          <span className="text-white">12 VERIFIED RELEASES {'//'} 8 OFFICIAL VISUALS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Deconstructed Monumental Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-red-600/40 bg-red-600/10 text-red-500 font-mono text-xs uppercase tracking-widest mb-6">
              <Sparkles size={13} />
              <span>Polyglot Hip-Hop {'//'} Boom-Bap {'//'} Trap-Metal</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-oswald text-6xl sm:text-8xl md:text-9xl font-bold uppercase tracking-tighter leading-[0.88]"
            >
              THE{' '}
              <span
                style={{
                  WebkitTextStroke: '2px #dc2626',
                  color: 'transparent'
                }}
              >
                SOUND
              </span>
              <span className="text-red-600">.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="font-mono text-xs md:text-sm text-neutral-400 leading-relaxed lg:text-right max-w-sm">
              Raw emotion, 750-words-per-minute chopper pockets, and the silence between the noise. Select any record below to load it into the Master Listening Deck.
            </p>
            <a
              href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-red-600 text-white font-oswald uppercase px-7 py-3.5 text-base font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300"
            >
              <span>Follow on Spotify</span>
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* SECTION 1: INTERACTIVE MASTER LISTENING DECK (Updates when any track is selected!) */}
        <div
          ref={deckRef}
          className="mb-28 border-2 border-neutral-800 bg-neutral-950 relative overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
        >
          {/* Red Security / Studio Tape Header */}
          <div className="bg-red-600 text-black px-4 md:px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] flex flex-wrap items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <Disc size={14} className="animate-spin" style={{ animationDuration: '5s' }} />
              MASTER LISTENING DECK {'//'} {activeTrack.code}
            </span>
            <span>
              ACTIVE RECORD: {activeTrack.title.toUpperCase()} ({activeTrack.releaseDate})
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800"
            >
              {/* Left 5 Cols: Official High-Res Cover Art + Quick Track Switcher */}
              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-black/60">
                <div className="relative aspect-square w-full max-w-md mx-auto overflow-hidden border border-neutral-800 bg-neutral-900 group">
                  <Image
                    src={activeTrack.cover}
                    alt={`${activeTrack.title} official cover art`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-red-600 text-black font-mono text-[10px] font-bold uppercase tracking-widest">
                      {activeTrack.recordType}
                    </span>
                    <span className="px-2.5 py-1 bg-black/80 border border-neutral-700 text-white font-mono text-[10px] uppercase tracking-widest">
                      {activeTrack.duration}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-red-400 block mb-1">
                      {activeTrack.languages}
                    </span>
                    <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase leading-none text-white">
                      {activeTrack.title}
                    </h2>
                  </div>
                </div>

                {/* Quick Featured Record Selector Pills */}
                <div className="mt-6 pt-5 border-t border-neutral-800">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block mb-3">
                    QUICK LOAD INTO DECK:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tracks.slice(0, 6).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTrackId(t.id)}
                        className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          activeTrack.id === t.id
                            ? 'border-red-600 bg-red-600 text-white font-bold'
                            : 'border-neutral-800 bg-black text-neutral-400 hover:border-neutral-600 hover:text-white'
                        }`}
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Telemetry, Editorial Liner Notes & Working Embedded Player */}
              <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  {/* Telemetry Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-neutral-800 pb-5 font-mono text-xs">
                    <div>
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        RELEASE DATE
                      </span>
                      <strong className="text-white uppercase">{activeTrack.releaseDate}</strong>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        CREDITS / PROD
                      </span>
                      <strong className="text-red-500 uppercase truncate block">
                        {activeTrack.artists}
                      </strong>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-neutral-500 block text-[10px] uppercase tracking-widest">
                        LANGUAGES
                      </span>
                      <strong className="text-white uppercase">{activeTrack.languages}</strong>
                    </div>
                  </div>

                  {/* Title & Liner Notes */}
                  <div>
                    <h3 className="font-oswald text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none mb-4">
                      {activeTrack.title}
                    </h3>
                    <p className="text-neutral-300 text-lg md:text-xl font-light leading-relaxed border-l-4 border-red-600 pl-5">
                      {activeTrack.description}
                    </p>
                  </div>

                  {/* Direct Lossless Studio Stream Bar (Always available for Writer's Block) */}
                  <div className="border border-neutral-800 bg-black p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={toggleLocalAudio}
                        aria-label={
                          isLocalPlaying
                            ? "Pause Writer's Block studio master"
                            : "Play Writer's Block studio master"
                        }
                        className="h-11 w-11 bg-red-600 hover:bg-white text-black flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      >
                        {isLocalPlaying ? (
                          <Pause size={18} fill="currentColor" />
                        ) : (
                          <Play size={18} fill="currentColor" className="ml-0.5" />
                        )}
                      </button>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 flex items-center gap-1.5">
                          <Volume2 size={12} />
                          DIRECT STUDIO MASTER MP3 (FULL TRACK ON SITE)
                        </span>
                        <p className="font-oswald text-base uppercase text-white">
                          Writer&apos;s Block — Loud Silence × Demixx Beats (3:12)
                        </p>
                      </div>
                    </div>

                    <div className="w-full sm:w-36 bg-neutral-900 h-1.5 overflow-hidden">
                      <div
                        className="bg-red-600 h-full transition-all duration-200"
                        style={{ width: `${localProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Live Spotify Embed for Currently Selected Track */}
                <div className="space-y-4">
                  <div className="border border-neutral-800 bg-black p-2">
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
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <a
                      href={activeTrack.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-oswald text-lg uppercase tracking-wider text-white hover:text-red-500 transition-colors"
                    >
                      <span>Open &ldquo;{activeTrack.title}&rdquo; on Spotify</span>
                      <ArrowUpRight size={18} className="text-red-600" />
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
                        <span>Watch Official Video Below ↓</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SECTION 2: COMPLETE 12-TRACK VERIFIED DISCOGRAPHY INDEX */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800 pb-6 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 block mb-2">
                {'//'} COMPLETE RECORDED CATALOG (REVERSE CHRONOLOGICAL)
              </span>
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight">
                DISCOGRAPHY <span className="text-red-600">VAULT</span>
              </h2>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'ALL', label: `All Records (${tracks.length})` },
                  { key: 'SOLO', label: 'Solo Singles' },
                  { key: 'COLLAB', label: 'Collaborations' },
                  { key: 'CYPHER', label: 'Cypher Anthems' }
                ] as { key: CatalogFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCatalogFilter(tab.key)}
                  className={`px-3.5 py-2 font-mono text-xs uppercase tracking-widest border transition-colors cursor-pointer ${
                    catalogFilter === tab.key
                      ? 'border-red-600 bg-red-600 text-white font-bold'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-neutral-900 border-t border-b border-neutral-800">
            {filteredTracks.map((track, idx) => {
              const isPlayingInDeck = activeTrack.id === track.id;
              const numStr = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(idx * 0.03, 0.25) }}
                  onClick={() => handleSelectTrack(track)}
                  className={`group relative p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors cursor-pointer ${
                    isPlayingInDeck
                      ? 'bg-neutral-950'
                      : 'bg-black hover:bg-neutral-950/70'
                  }`}
                >
                  {/* Active Left Bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-colors ${
                      isPlayingInDeck
                        ? 'bg-red-600'
                        : 'bg-transparent group-hover:bg-red-600/50'
                    }`}
                  />

                  {/* Left: Outlined Index + Thumbnail + Title & Credits */}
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
                        className="object-cover group-hover:scale-105 transition-transform"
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

                  {/* Middle: Description */}
                  <div className="lg:w-4/12 text-xs sm:text-sm text-neutral-400 line-clamp-2 font-light">
                    {track.description}
                  </div>

                  {/* Right: Load in Deck Button + External Spotify Link */}
                  <div className="lg:w-2/12 flex items-center justify-end gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectTrack(track);
                      }}
                      aria-label={`Load ${track.title} into active player`}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-xs uppercase tracking-widest transition-all cursor-pointer ${
                        isPlayingInDeck
                          ? 'border-red-600 bg-red-600 text-white font-bold'
                          : 'border-neutral-800 bg-black text-neutral-300 group-hover:border-red-600 group-hover:text-white'
                      }`}
                    >
                      <Headphones size={14} />
                      <span>{isPlayingInDeck ? 'Loaded' : 'Play in Deck'}</span>
                    </button>

                    <a
                      href={track.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${track.title} on Spotify in new tab`}
                      title="Open on Spotify"
                      className="h-9 w-9 border border-neutral-800 hover:border-red-600 hover:bg-red-600 text-neutral-400 hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: INTERACTIVE VISUALS CINEMA (8 Verified YouTube Music Videos & Cyphers) */}
        <div id="visuals-cinema" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-800 pb-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 flex items-center gap-2 mb-2">
                <Radio size={14} />
                <span>OFFICIAL YOUTUBE BROADCAST VAULT (@LOUDSILENCEBANGALORE)</span>
              </span>
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight">
                VISUAL <span className="text-red-600">CINEMA</span>
              </h2>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: Active Full-Color 16:9 Cinema Screen */}
            <div className="lg:col-span-8 border-2 border-neutral-800 bg-neutral-950 overflow-hidden">
              <div className="bg-red-600 text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-between">
                <span>NOW SCREENING {'//'} {activeVideo.code}</span>
                <span>{activeVideo.tag}</span>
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

              <div className="p-6 bg-black border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-red-500 block mb-1">
                    {activeVideo.credits} • {activeVideo.year}
                  </span>
                  <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white">
                    {activeVideo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    {activeVideo.subtitle}
                  </p>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-700 hover:border-red-600 hover:bg-red-600 text-white font-mono text-xs uppercase tracking-widest transition-colors shrink-0 self-start sm:self-center"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Right 4 Cols: 8-Video Reel Selector */}
            <div className="lg:col-span-4 border border-neutral-800 bg-neutral-950 divide-y divide-neutral-900">
              <div className="p-4 bg-black font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 flex items-center justify-between">
                <span>SELECT VISUAL REEL</span>
                <span className="text-red-500">{videoVault.length} VIDEOS</span>
              </div>

              <div className="max-h-[460px] overflow-y-auto divide-y divide-neutral-900">
                {videoVault.map((vid) => {
                  const isSelected = activeVideo.id === vid.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-red-600/15 border-l-4 border-red-600'
                          : 'hover:bg-neutral-900/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest mb-1">
                          <span className="text-red-500 font-bold">{vid.code}</span>
                          <span className="text-neutral-600">{'//'}</span>
                          <span className="text-neutral-400">{vid.tag}</span>
                        </div>
                        <h4 className="font-oswald text-lg font-bold uppercase text-white truncate">
                          {vid.title}
                        </h4>
                        <p className="font-mono text-[11px] text-neutral-400 truncate mt-0.5">
                          {vid.credits}
                        </p>
                      </div>

                      <span
                        className={`h-8 w-8 border flex items-center justify-center shrink-0 mt-1 ${
                          isSelected
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-neutral-800 text-neutral-500'
                        }`}
                      >
                        <Play size={13} fill="currentColor" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
