'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Check,
  X,
  Plus,
  Search,
  RotateCcw,
  ArrowUpRight,
  ChevronDown,
  Copy,
  Calendar,
  Clock,
  Trash2,
  Lock,
  Unlock,
  FileText,
  ExternalLink,
} from 'lucide-react';
import ConstellationBackground from './ConstellationBackground';
import FilmGrainOverlay from './FilmGrainOverlay';
import { VAULT_STORAGE_KEY, type VaultEntry } from './AdminVaultClient';

export interface LoudSilenceTrack {
  id: number;
  title: string;
  artists: string;
  handle: string;
  cover: string;
  audioSrc: string;
  durationSec: number;
  durationDisplay: string;
  bpm: string;
  genre: string;
  description: string;
}

export const LOUD_SILENCE_TRACKS: LoudSilenceTrack[] = [
  {
    id: 1,
    title: "Writer's Block",
    artists: 'Loud Silence × Demixx',
    handle: '@loudsilence',
    cover: '/music/writers-block.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 192,
    durationDisplay: '3:12',
    bpm: '140 BPM',
    genre: 'Trap-Metal / Hard Rap',
    description: 'Distorted 808s, raw live vocal stems, and relentless energy.',
  },
  {
    id: 2,
    title: 'Show me to the world',
    artists: 'Loud Silence × xzeus',
    handle: '@loudsilence',
    cover: '/music/show-me-to-the-world.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 223,
    durationDisplay: '3:43',
    bpm: '128 BPM',
    genre: 'Cinematic Alt-HipHop',
    description: 'Soaring melodic synthesizers balanced by deep percussion and anthemic hooks.',
  },
  {
    id: 3,
    title: 'Purple Papers',
    artists: 'Loud Silence × Raathee',
    handle: '@loudsilence',
    cover: '/music/purple-papers.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 219,
    durationDisplay: '3:39',
    bpm: '92 BPM',
    genre: 'Boom-Bap / Lo-Fi Trap',
    description: 'Laid-back nocturnal rhythm with crisp vinyl crackle and intimate verse delivery.',
  },
  {
    id: 4,
    title: 'Nadaan',
    artists: 'Loud Silence (Prod. Kyzer)',
    handle: '@loudsilence',
    cover: '/music/nadaan.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 179,
    durationDisplay: '2:59',
    bpm: '85 BPM',
    genre: 'Desi Hip-Hop Soul',
    description: 'Soulful acoustic guitar loops blended into melancholic basslines and Hindi verses.',
  },
  {
    id: 5,
    title: 'Ashwamedha',
    artists: 'Loud Silence × Gravity',
    handle: '@loudsilence',
    cover: '/music/ashwamedha.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 167,
    durationDisplay: '2:47',
    bpm: '135 BPM',
    genre: 'Rage Hip-Hop',
    description: 'Fast-paced drill rhythms fused with industrial Indian percussion and war sirens.',
  },
  {
    id: 6,
    title: 'Overdose',
    artists: 'Loud Silence × Mc Blue',
    handle: '@loudsilence',
    cover: '/music/overdose.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 168,
    durationDisplay: '2:48',
    bpm: '130 BPM',
    genre: 'Dark Wave Rap',
    description: 'Hypnotic sub-bass, syncopated hi-hat rolls, and sharp double-time vocal delivery.',
  },
  {
    id: 7,
    title: 'H O G (High On Greatness)',
    artists: 'Loud Silence',
    handle: '@loudsilence',
    cover: '/music/high-on-greatness.jpg',
    audioSrc: "/Writer's-Block.mp3",
    durationSec: 229,
    durationDisplay: '3:49',
    bpm: '120 BPM',
    genre: 'Stadium Anthem',
    description: 'Triumphant brass stabs, explosive snare drops, and stadium-ready crowd chants.',
  },
];

export interface StageMilestone {
  id: string;
  indexCode: string;
  title: string;
  subtitle: string;
  category: 'MERCH' | 'TOUR' | 'SHOWCASE' | 'PRODUCTION' | 'RELEASE';
  status: 'completed' | 'upcoming';
  date: string;
  details: string;
  location?: string;
  budget?: string;
}

const INITIAL_MILESTONES: StageMilestone[] = [
  {
    id: 'ms-1',
    indexCode: '01',
    title: 'UrbanPulse Capsule Drop',
    subtitle: 'Tour apparel outfitting: 250 heavy-cotton oversized hoodies + 500 graphic tees.',
    category: 'MERCH',
    status: 'completed',
    date: 'OCT 2026',
    details: 'Heavy 420 GSM french terry cotton, custom screen-printed back graphic, embroidered 080 chest patch. Shipped to pre-order backers.',
    budget: '₹1,80,000',
    location: 'Bengaluru Studio',
  },
  {
    id: 'ms-2',
    indexCode: '02',
    title: 'Indiranagar Basement Audition',
    subtitle: 'Intimate 60-seat pre-album listening session with unreleased Dolby Atmos masters.',
    category: 'SHOWCASE',
    status: 'completed',
    date: 'NOV 2026',
    details: 'Exclusive listening party for top Fan Vault contributors. Played unreleased mixes of Nadaan and Writer’s Block.',
    budget: '₹45,000',
    location: 'Indiranagar 100ft Rd, BLR',
  },
  {
    id: 'ms-3',
    indexCode: '03',
    title: 'Church Street Cypher Showcase',
    subtitle: 'Public guerrilla cypher + live beat battle featuring local underground MCs.',
    category: 'TOUR',
    status: 'upcoming',
    date: 'DEC 14, 2026',
    details: 'Open-air pop-up cypher with portable sound rig and wireless mics. Filmed with dual FX3 cameras for YouTube drop.',
    budget: '₹35,000',
    location: 'Church St Metro Gate, BLR',
  },
  {
    id: 'ms-4',
    indexCode: '04',
    title: 'Loud Silence Debut LP Master Drop',
    subtitle: 'Full 10-track studio album digital release across Spotify, Apple Music & Vinyl.',
    category: 'RELEASE',
    status: 'upcoming',
    date: 'JAN 2027',
    details: 'Final stems mastered by Demixx. Exclusive prototype stem downloads unlocked for Fan Vault Tier 1 patrons.',
    budget: '₹2,50,000',
    location: 'Worldwide Digital',
  },
  {
    id: 'ms-5',
    indexCode: '05',
    title: 'South India Tour Phase 1',
    subtitle: '4-City club tour: Bengaluru, Chennai, Hyderabad, and Kochi.',
    category: 'TOUR',
    status: 'upcoming',
    date: 'FEB 2027',
    details: 'Venue holds confirmed with local promoters. 15 guestlist spots per venue reserved for verified Fan Vault supporters.',
    budget: '₹4,20,000',
    location: 'BLR / MAA / HYD / COK',
  },
];

const ADMIN_STORAGE_KEY = 'ls_admin_milestones_v2';
const SCRATCHPAD_KEY = 'ls_studio_scratchpad_v1';

export default function AdminDashboardClient({ sheetConnected = false }: { sheetConnected?: boolean }) {
  // Milestones State
  const [milestones, setMilestones] = useState<StageMilestone[]>(INITIAL_MILESTONES);
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'completed' | 'tracks' | 'vault' | 'scratchpad'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scratchpad State
  const [scratchpad, setScratchpad] = useState<string>(
    '# 080 Backstage Notes\n- Check Church St sound check permit.\n- Finalize Bangalore album release party guestlist tier.\n- Master stems export for "Show me to the world" Atmos mix.'
  );

  // Live Studio Clock
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('18:00:00 IST');

  // Audio Player State
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(192);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // New Milestone Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newSubtitle, setNewSubtitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<StageMilestone['category']>('TOUR');
  const [newDate, setNewDate] = useState<string>('');
  const [newDetails, setNewDetails] = useState<string>('');
  const [newBudget, setNewBudget] = useState<string>('');

  // Fan Vault Synchronized Data
  const [vaultEntries, setVaultEntries] = useState<VaultEntry[]>([]);

  // Ticking Clock & LocalStorage Loader
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTimeStr(
        now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST'
      );
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);

    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMilestones(parsed);
          }
        }
      } catch {
        // ignore
      }

      try {
        const note = localStorage.getItem(SCRATCHPAD_KEY);
        if (note) setScratchpad(note);
      } catch {
        // ignore
      }

      try {
        const vaultRaw = localStorage.getItem(VAULT_STORAGE_KEY);
        if (vaultRaw) {
          const parsedVault = JSON.parse(vaultRaw);
          if (Array.isArray(parsedVault)) {
            setVaultEntries(parsedVault);
          }
        }
      } catch {
        // ignore
      }
    }, 0);

    return () => {
      clearInterval(clockInterval);
      clearTimeout(timer);
    };
  }, []);

  const persistMilestones = (updated: StageMilestone[]) => {
    setMilestones(updated);
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleScratchpadChange = (val: string) => {
    setScratchpad(val);
    try {
      localStorage.setItem(SCRATCHPAD_KEY, val);
    } catch {
      // ignore
    }
  };

  const currentTrack = LOUD_SILENCE_TRACKS[currentTrackIndex] || LOUD_SILENCE_TRACKS[0];

  // Audio Handlers
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }, 50);
  };

  const handlePrev = () => {
    const prev = (currentTrackIndex - 1 + LOUD_SILENCE_TRACKS.length) % LOUD_SILENCE_TRACKS.length;
    selectTrack(prev);
  };

  const handleNext = () => {
    const next = (currentTrackIndex + 1) % LOUD_SILENCE_TRACKS.length;
    selectTrack(next);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    const targetTime = pct * duration;
    audioRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Milestone Stats
  const milestoneStats = useMemo(() => {
    const completed = milestones.filter((m) => m.status === 'completed').length;
    const upcoming = milestones.filter((m) => m.status === 'upcoming').length;
    return { completed, upcoming, total: milestones.length };
  }, [milestones]);

  const vaultTotalConfirmed = useMemo(() => {
    return vaultEntries
      .filter((e) => e.status === 'confirmed')
      .reduce((sum, e) => sum + (e.amount || 0), 0);
  }, [vaultEntries]);

  // Filtering
  const filteredMilestones = useMemo(() => {
    return milestones.filter((item) => {
      if (activeTab === 'upcoming' && item.status !== 'upcoming') return false;
      if (activeTab === 'completed' && item.status !== 'completed') return false;

      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchSubtitle = item.subtitle.toLowerCase().includes(q);
        const matchCategory = item.category.toLowerCase().includes(q);
        const matchDetails = item.details.toLowerCase().includes(q);
        if (!matchTitle && !matchSubtitle && !matchCategory && !matchDetails) return false;
      }

      return true;
    });
  }, [milestones, activeTab, selectedCategory, search]);

  // Milestone Actions
  const toggleMilestoneStatus = (id: string) => {
    const next = milestones.map((m) => {
      if (m.id === id) {
        return {
          ...m,
          status: (m.status === 'completed' ? 'upcoming' : 'completed') as StageMilestone['status'],
        };
      }
      return m;
    });
    persistMilestones(next);
  };

  const deleteMilestone = (id: string) => {
    const next = milestones.filter((m) => m.id !== id);
    persistMilestones(next);
    if (expandedId === id) setExpandedId(null);
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const nextIndex = String(milestones.length + 1).padStart(2, '0');
    const newEntry: StageMilestone = {
      id: `ms-${Date.now()}`,
      indexCode: nextIndex,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || 'Custom production deliverable.',
      category: newCategory,
      status: 'upcoming',
      date: newDate.trim() || 'TBD 2027',
      details: newDetails.trim() || 'Internal milestone verified in 080 Backstage.',
      budget: newBudget.trim() || '₹50,000',
    };

    persistMilestones([newEntry, ...milestones]);
    setNewTitle('');
    setNewSubtitle('');
    setNewDate('');
    setNewDetails('');
    setNewBudget('');
    setModalOpen(false);
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-neutral-950 text-white overflow-hidden flex flex-col">
      {/* Visual Canvas Background matching Vault */}
      <ConstellationBackground />
      <FilmGrainOverlay />

      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration || currentTrack.durationSec);
          }
        }}
        onEnded={handleNext}
      />

      {/* DEDICATED BESPOKE STUDIO COMMAND TOP BAR (No generic consumer navbar!) */}
      <header className="relative z-30 w-full border-b border-white/5 bg-neutral-950/70 backdrop-blur-xl px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Left: Studio Telemetry Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-neutral-900 border border-white/5 text-[11px] font-mono">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="text-white font-bold tracking-wider">080 CONTROL</span>
          </div>

          <span className="hidden md:inline-flex items-center gap-2 text-[11px] font-mono text-neutral-500">
            <span>BENGALURU</span>
            <span className="text-neutral-700">•</span>
            <span className="text-neutral-400 tabular-nums">{currentTimeStr}</span>
          </span>
        </div>

        {/* Center: Dedicated Mode Switcher between Console & Vault */}
        <div className="flex items-center p-1 rounded-full bg-neutral-900 border border-white/5 text-xs font-mono">
          <button
            type="button"
            className="px-4 py-1.5 rounded-full bg-red-600 text-white font-bold shadow-md tracking-wider transition-colors"
          >
            STUDIO CONSOLE
          </button>
          <Link
            href="/admin/vault"
            className="px-4 py-1.5 rounded-full text-neutral-400 hover:text-white tracking-wider transition-colors inline-flex items-center gap-1.5"
          >
            <span>FAN VAULT</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>

        {/* Right: Artist Identification & Site Quick Exit */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-white/5 text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <span>Public Site</span>
            <ExternalLink size={11} />
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-neutral-800">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-600 to-neutral-800 flex items-center justify-center font-mono text-[10px] font-bold text-white shadow-inner">
              SD
            </div>
            <div className="hidden lg:block text-left font-mono">
              <span className="block text-xs text-white font-medium leading-none">Shubhankar</span>
              <span className="block text-[9px] text-red-500 uppercase tracking-widest mt-0.5">Artist Admin</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Studio Viewport */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-14 flex flex-col justify-between">
        <div>
          {/* Editorial Title Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                {'// 080 BACKSTAGE COMMAND • ARTIST OPERATING CONSOLE'}
              </span>
              <h1 className="font-oswald text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-none">
                Loud Silence <span className="text-neutral-800">Control</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 active:scale-95 text-white font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-red-950/60 transition-all font-bold"
              >
                <Plus size={14} />
                <span>New Milestone</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  persistMilestones(INITIAL_MILESTONES);
                  setSearch('');
                  setSelectedCategory('ALL');
                }}
                title="Reset roadmap"
                className="p-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-white/5 text-neutral-400 hover:text-white cursor-pointer transition-colors"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* 4-Metric Studio Strip */}
          <div className="border-y border-neutral-800 py-6 mb-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 divide-y sm:divide-y-0 lg:divide-x divide-neutral-800">
            <div className="lg:pr-6">
              <span className="font-mono text-xs text-neutral-500 block mb-1">/01 Active Deliverables</span>
              <strong className="font-oswald text-4xl sm:text-5xl font-bold tabular-nums text-red-600">
                {milestoneStats.upcoming}{' '}
                <span className="text-lg text-neutral-600 font-normal">Active</span>
              </strong>
            </div>

            <div className="lg:px-8 pt-4 sm:pt-0">
              <span className="font-mono text-xs text-neutral-500 block mb-1">/02 Locked & Shipped</span>
              <strong className="font-oswald text-4xl sm:text-5xl font-bold text-white tabular-nums">
                {milestoneStats.completed}{' '}
                <span className="text-lg text-neutral-600 font-normal">/ {milestoneStats.total}</span>
              </strong>
            </div>

            <div className="lg:px-8 pt-4 lg:pt-0">
              <span className="font-mono text-xs text-neutral-500 block mb-1">/03 Mastered Catalog</span>
              <div className="flex items-baseline gap-2">
                <strong className="font-oswald text-4xl sm:text-5xl font-bold text-white tabular-nums">
                  {LOUD_SILENCE_TRACKS.length}
                </strong>
                <span className="font-mono text-xs text-neutral-400">
                  Stems Ready
                </span>
              </div>
            </div>

            <div className="lg:pl-8 pt-4 lg:pt-0 flex flex-col justify-center">
              <span className="font-mono text-xs text-neutral-500 block mb-1">/04 Fan Vault Verified</span>
              <span className="font-oswald text-4xl sm:text-5xl font-bold text-white tabular-nums">
                ₹{vaultTotalConfirmed > 0 ? vaultTotalConfirmed.toLocaleString('en-IN') : '3,600'}
              </span>
            </div>
          </div>

          {/* DEDICATED LOUD SILENCE AUDITION MINI-PLAYER (Tactile Studio Style) */}
          <div className="bg-neutral-900/60 border border-red-950/60 hover:border-red-600/40 rounded-3xl p-6 sm:p-7 mb-8 transition-colors shadow-[0_0_50px_rgba(229,9,20,0.06)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Left: Album Cover + Dynamic Equalizer Animation */}
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 shrink-0">
                  <Image
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    fill
                    className="object-cover"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center">
                      <span className="flex items-end gap-1 h-5">
                        <span className="w-1 bg-red-500 animate-[bounce_0.8s_infinite_100ms] h-full rounded-full" />
                        <span className="w-1 bg-red-500 animate-[bounce_0.8s_infinite_300ms] h-2/3 rounded-full" />
                        <span className="w-1 bg-red-500 animate-[bounce_0.8s_infinite_200ms] h-4/5 rounded-full" />
                        <span className="w-1 bg-red-500 animate-[bounce_0.8s_infinite_400ms] h-1/2 rounded-full" />
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-red-500">
                      AUDITION STEMS • {currentTrack.bpm}
                    </span>
                  </div>
                  <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white truncate">
                    {currentTrack.title}
                  </h3>
                  <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                    {currentTrack.artists} • <span className="text-neutral-500">{currentTrack.genre}</span>
                  </p>
                </div>
              </div>

              {/* Center: Round Play Button & Smooth Scrubber */}
              <div className="flex-1 max-w-xl flex flex-col gap-2">
                <div className="flex items-center gap-4">
                  {/* Round Red Play Button */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-500 active:scale-95 text-white flex items-center justify-center shrink-0 shadow-lg shadow-red-950/60 cursor-pointer transition-all"
                    aria-label={isPlaying ? 'Pause audition' : 'Play audition'}
                  >
                    {isPlaying ? (
                      <Pause size={18} className="fill-white" />
                    ) : (
                      <Play size={18} className="fill-white translate-x-0.5" />
                    )}
                  </button>

                  {/* Scrubber Bar */}
                  <div className="flex-1 flex flex-col gap-1.5">
                    <div
                      onClick={handleSeek}
                      className="h-2 bg-neutral-800 hover:bg-neutral-700 rounded-full cursor-pointer overflow-hidden relative transition-colors"
                      role="progressbar"
                      aria-valuenow={currentTime}
                      aria-valuemin={0}
                      aria-valuemax={duration}
                    >
                      <div
                        className="h-full bg-red-600 transition-all duration-100 rounded-full"
                        style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span>{formatTime(currentTime)}</span>
                      <span className="text-neutral-400">
                        {isPlaying ? 'Auditioning Live...' : 'Click to Audition'}
                      </span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Audio Control Icons */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      title="Previous track"
                      className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <SkipBack size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      title="Next track"
                      className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <SkipForward size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      title={isMuted ? 'Unmute' : 'Mute'}
                      className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>
                </div>

                {/* Bottom Track Pills Strip */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-800/60 mt-1">
                  <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar text-[11px] font-mono">
                    <span className="text-neutral-500 shrink-0">Switch Track:</span>
                    {LOUD_SILENCE_TRACKS.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => selectTrack(idx)}
                        className={`px-2.5 py-1 rounded-full shrink-0 transition-colors cursor-pointer ${
                          currentTrackIndex === idx
                            ? 'bg-red-600 text-white font-bold'
                            : 'bg-neutral-900/80 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 shrink-0 pl-2">
                    <span className="px-2.5 py-1 rounded-full bg-neutral-950 border border-neutral-800 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
                      <Clock size={11} className="text-red-500" />
                      Stems {currentTrack.durationDisplay}
                    </span>
                    <div className="flex -space-x-1">
                      <span className="w-5 h-5 rounded-full bg-neutral-800 text-neutral-300 text-[9px] font-mono font-bold flex items-center justify-center border border-black">
                        LS
                      </span>
                      <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[9px] font-mono font-bold flex items-center justify-center border border-black">
                        080
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Working Board Card */}
          <div className="bg-neutral-900/50 border border-white/5 rounded-3xl p-6 sm:p-8 md:p-10 mb-8">
            {/* Sliding Tab Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1 bg-neutral-900 p-1.5 rounded-full overflow-x-auto max-w-full no-scrollbar">
                  {(
                    [
                      { key: 'all', label: `All (${milestones.length})` },
                      { key: 'upcoming', label: `Active (${milestoneStats.upcoming})` },
                      { key: 'completed', label: `Locked (${milestoneStats.completed})` },
                      { key: 'tracks', label: `Stems (${LOUD_SILENCE_TRACKS.length})` },
                      { key: 'vault', label: `Vault Feed (${vaultEntries.length || 5})` },
                      { key: 'scratchpad', label: `Studio Memo` },
                    ] as { key: typeof activeTab; label: string }[]
                  ).map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                          isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="admin-console-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-red-600 shadow-lg"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search and Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-64">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600"
                  />
                  <input
                    id="admin-search"
                    name="search"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search deliverables, specs, dates..."
                    aria-label="Search console records"
                    className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-red-600 rounded-full pl-9 pr-4 py-2 text-xs text-white outline-none placeholder:text-neutral-600 transition-colors"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category Filter Chips for Milestones */}
            {(activeTab === 'all' || activeTab === 'upcoming' || activeTab === 'completed') && (
              <div className="flex items-center gap-2 pt-4 pb-2 overflow-x-auto no-scrollbar text-xs font-mono">
                <span className="text-neutral-500 text-[11px] uppercase tracking-wider pr-1">Category:</span>
                {['ALL', 'TOUR', 'MERCH', 'RELEASE', 'SHOWCASE', 'PRODUCTION'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider cursor-pointer transition-colors ${
                      selectedCategory === cat
                        ? 'bg-white text-black font-bold'
                        : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {/* TAB VIEW 1: MILESTONES (All, Upcoming, Completed) */}
            {(activeTab === 'all' || activeTab === 'upcoming' || activeTab === 'completed') && (
              <>
                {/* Column Labels */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-4 pt-6 pb-2 text-[11px] font-mono uppercase tracking-widest text-neutral-600">
                  <div className="col-span-1">Ref</div>
                  <div className="col-span-5">Milestone & Strategic Brief</div>
                  <div className="col-span-3">Timeline & Category</div>
                  <div className="col-span-3 text-right">Lock Status & Action</div>
                </div>

                {/* Rows List */}
                <div className="divide-y divide-neutral-800/80 mt-2">
                  <AnimatePresence initial={false}>
                    {filteredMilestones.length === 0 ? (
                      <div className="py-16 text-center text-neutral-500 font-mono text-xs uppercase tracking-widest">
                        No milestones matching criteria
                      </div>
                    ) : (
                      filteredMilestones.map((m) => {
                        const isExpanded = expandedId === m.id;
                        const isDone = m.status === 'completed';

                        return (
                          <motion.div
                            key={m.id}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="py-4 px-4 hover:bg-neutral-950/40 rounded-2xl transition-colors"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                              {/* Ref code */}
                              <div className="md:col-span-1 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono text-xs font-bold flex items-center justify-center">
                                  {m.indexCode}
                                </span>
                              </div>

                              {/* Title & Subtitle */}
                              <div className="md:col-span-5 min-w-0">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-oswald text-lg font-bold uppercase tracking-tight text-white truncate">
                                    {m.title}
                                  </h4>
                                </div>
                                <p className="text-xs text-neutral-400 font-mono line-clamp-1 mt-0.5">
                                  {m.subtitle}
                                </p>
                              </div>

                              {/* Timeline & Category */}
                              <div className="md:col-span-3 flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs text-neutral-300 flex items-center gap-1.5">
                                  <Calendar size={13} className="text-neutral-500" />
                                  {m.date}
                                </span>
                                <span className="text-neutral-700">•</span>
                                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400">
                                  {m.category}
                                </span>
                              </div>

                              {/* Lock Status & Quick Toggle */}
                              <div className="md:col-span-3 flex items-center justify-end gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => toggleMilestoneStatus(m.id)}
                                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                                    isDone
                                      ? 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-red-600'
                                      : 'bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white'
                                  }`}
                                >
                                  {isDone ? (
                                    <>
                                      <Lock size={12} className="text-neutral-400" />
                                      <span>Locked</span>
                                    </>
                                  ) : (
                                    <>
                                      <Unlock size={12} className="text-red-400" />
                                      <span>Active</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setExpandedId(isExpanded ? null : m.id)}
                                  className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white cursor-pointer transition-colors"
                                  title="Expand details"
                                >
                                  <ChevronDown
                                    size={15}
                                    className={`transition-transform duration-200 ${
                                      isExpanded ? 'rotate-180 text-white' : ''
                                    }`}
                                  />
                                </button>
                              </div>
                            </div>

                            {/* Expandable Briefing Accordion Drawer */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-4 pt-4 border-t border-neutral-800/80 bg-neutral-950/60 rounded-2xl p-5 space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                                      <div>
                                        <span className="text-neutral-500 block uppercase tracking-wider text-[10px]">
                                          Assigned Location
                                        </span>
                                        <span className="text-white font-medium mt-1 block">
                                          {m.location || 'Bengaluru Studio'}
                                        </span>
                                      </div>
                                      <div>
                                        <span className="text-neutral-500 block uppercase tracking-wider text-[10px]">
                                          Allocated Budget
                                        </span>
                                        <span className="text-white font-medium mt-1 block">
                                          {m.budget || '₹50,000'}
                                        </span>
                                      </div>
                                      <div>
                                        <span className="text-neutral-500 block uppercase tracking-wider text-[10px]">
                                          Milestone Identifier
                                        </span>
                                        <div className="flex items-center gap-2 mt-1">
                                          <code className="text-neutral-400">{`LS-MS-${m.indexCode}`}</code>
                                          <button
                                            type="button"
                                            onClick={() => handleCopy(`LS-MS-${m.indexCode}`, m.id)}
                                            className="text-neutral-500 hover:text-white"
                                            title="Copy ID"
                                          >
                                            {copiedId === m.id ? (
                                              <Check size={12} className="text-green-400" />
                                            ) : (
                                              <Copy size={12} />
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>

                                    <div>
                                      <span className="text-neutral-500 block uppercase tracking-wider text-[10px] font-mono mb-1">
                                        Production Specifications & Scope
                                      </span>
                                      <p className="text-xs text-neutral-300 font-mono leading-relaxed bg-black/40 p-3 rounded-xl border border-neutral-800">
                                        {m.details}
                                      </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                      <span className="text-neutral-500 font-mono text-[11px]">
                                        Status:{' '}
                                        <strong className={isDone ? 'text-neutral-300' : 'text-red-400'}>
                                          {isDone ? 'LOCKED & VERIFIED' : 'ACTIVE IN PIPELINE'}
                                        </strong>
                                      </span>

                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() => toggleMilestoneStatus(m.id)}
                                          className="px-4 py-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-xs font-mono uppercase tracking-wider text-neutral-300 cursor-pointer"
                                        >
                                          Mark as {isDone ? 'Active' : 'Locked'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => deleteMilestone(m.id)}
                                          className="p-1.5 rounded-full bg-neutral-900 text-neutral-500 hover:text-red-500 cursor-pointer transition-colors"
                                          title="Delete milestone"
                                        >
                                          <Trash2 size={14} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        );
                      })
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}

            {/* TAB VIEW 2: AUDIO DISCOGRAPHY STEMS */}
            {activeTab === 'tracks' && (
              <div className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LOUD_SILENCE_TRACKS.map((t, idx) => {
                    const isCurrent = currentTrackIndex === idx;
                    const isThisPlaying = isCurrent && isPlaying;

                    return (
                      <div
                        key={t.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-neutral-950 border-red-600/50 shadow-[0_0_20px_rgba(229,9,20,0.1)]'
                            : 'bg-neutral-950/60 border-neutral-800/80 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-900 shrink-0 border border-neutral-800">
                            <Image src={t.cover} alt={t.title} fill className="object-cover" />
                            <button
                              type="button"
                              onClick={() => {
                                if (isCurrent) {
                                  togglePlay();
                                } else {
                                  selectTrack(idx);
                                }
                              }}
                              className="absolute inset-0 bg-black/40 hover:bg-black/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                              aria-label={`Play ${t.title}`}
                            >
                              {isThisPlaying ? (
                                <Pause size={20} className="fill-white" />
                              ) : (
                                <Play size={20} className="fill-white translate-x-0.5" />
                              )}
                            </button>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-oswald text-lg font-bold uppercase tracking-tight text-white truncate">
                                {t.title}
                              </h4>
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-red-400">
                                {t.bpm}
                              </span>
                            </div>
                            <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                              {t.artists}
                            </p>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-900 text-[11px] font-mono text-neutral-500">
                              <span>{t.durationDisplay}</span>
                              <span>{t.genre}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB VIEW 3: VAULT FEED */}
            {activeTab === 'vault' && (
              <div className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Live UPI & Fan Vault Ledger
                  </span>
                  <Link
                    href="/admin/vault"
                    className="px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors font-bold"
                  >
                    <span>Open Full Vault Queue</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>

                <div className="divide-y divide-neutral-800">
                  {(vaultEntries.length > 0 ? vaultEntries : [
                    { id: 'v1', name: 'Aarav Kulkarni', amount: 1000, utr: '432910847512', status: 'pending' as const, timeAgo: '2m ago' },
                    { id: 'v2', name: 'Riya Menon', amount: 250, utr: '432910998123', status: 'pending' as const, timeAgo: '9m ago' },
                    { id: 'v3', name: 'Zoya Khan', amount: 2500, utr: '432910441102', status: 'confirmed' as const, timeAgo: '1h ago', reward: 'Guestlist' as const },
                    { id: 'v4', name: 'Rohan Nair', amount: 100, utr: '432910220194', status: 'confirmed' as const, timeAgo: '2h ago', reward: 'Prototype' as const },
                  ]).map((entry) => (
                    <div key={entry.id} className="py-3 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-neutral-800 text-neutral-300 font-bold flex items-center justify-center text-[10px]">
                          {entry.name.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <span className="text-white font-medium">{entry.name}</span>
                          <span className="text-neutral-500 block text-[10px]">UTR: {entry.utr}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-white font-bold block">₹{entry.amount}</span>
                        <span className={`text-[10px] uppercase ${entry.status === 'confirmed' ? 'text-green-400' : 'text-neutral-500'}`}>
                          {entry.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB VIEW 4: STUDIO SCRATCHPAD / MEMO */}
            {activeTab === 'scratchpad' && (
              <div className="pt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
                    <FileText size={14} className="text-red-500" />
                    Backstage Notepad & Setlist Scratchpad
                  </span>
                  <span className="text-[11px] font-mono text-neutral-500">Auto-saved locally</span>
                </div>
                <textarea
                  value={scratchpad}
                  onChange={(e) => handleScratchpadChange(e.target.value)}
                  rows={8}
                  className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-red-600 rounded-2xl p-4 text-xs font-mono text-neutral-200 outline-none resize-y leading-relaxed"
                  placeholder="Jot down track order, Bangalore rehearsal dates, tour rider requirements..."
                />
              </div>
            )}
          </div>
        </div>

        {/* Global Technical Footnote & Telemetry */}
        <footer className="mt-8 pt-4 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
            <span>080 Studio System Operational</span>
            <span className="text-neutral-800">•</span>
            <span>
              Google Sheet Webhook:{' '}
              <strong className={sheetConnected ? 'text-green-400' : 'text-neutral-600'}>
                {sheetConnected ? 'CONNECTED' : 'STANDALONE LOCAL'}
              </strong>
            </span>
          </div>

          <div>
            <span>LOUD SILENCE • 080 COMMAND CONSOLE</span>
          </div>
        </footer>
      </main>

      {/* NEW MILESTONE MODAL (Vault Aesthetic) */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-white shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white"
              >
                <X size={16} />
              </button>

              <div className="mb-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 block mb-1">
                  080 Command Roadmap
                </span>
                <h3 className="font-oswald text-3xl font-bold uppercase tracking-tight">
                  New Production Milestone
                </h3>
              </div>

              <form onSubmit={handleAddMilestone} className="space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Bangalore Underground Showcase"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as StageMilestone['category'])}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-3 py-2.5 text-white outline-none"
                    >
                      <option value="TOUR">TOUR</option>
                      <option value="MERCH">MERCH</option>
                      <option value="RELEASE">RELEASE</option>
                      <option value="SHOWCASE">SHOWCASE</option>
                      <option value="PRODUCTION">PRODUCTION</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                      Target Date
                    </label>
                    <input
                      type="text"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      placeholder="e.g. JAN 2027"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                    Summary / Subtitle
                  </label>
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="Brief 1-liner summary"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                    Technical Specifications
                  </label>
                  <textarea
                    rows={3}
                    value={newDetails}
                    onChange={(e) => setNewDetails(e.target.value)}
                    placeholder="Production details, rider notes, gear setup..."
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2 text-white outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider text-[10px] mb-1">
                    Allocated Budget
                  </label>
                  <input
                    type="text"
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    placeholder="e.g. ₹75,000"
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-white outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white uppercase tracking-wider text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider text-xs shadow-lg shadow-red-950/50 cursor-pointer"
                  >
                    Create Milestone
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
