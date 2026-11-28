'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Disc,
  Ticket,
  Gift,
  X,
  Check,
  Copy,
  Search,
  RotateCcw,
  ArrowUpRight,
  SlidersHorizontal,
  Plus,
  UserCheck,
  ChevronDown,
} from 'lucide-react';
import ConstellationBackground from './ConstellationBackground';
import FilmGrainOverlay from './FilmGrainOverlay';

export type QueueStatus = 'pending' | 'confirmed' | 'declined';
export type QueueReward = 'Prototype' | 'Guestlist' | 'Mystery';

export interface VaultEntry {
  id: string;
  orderRef: string;
  name: string;
  email: string;
  amount: number;
  utr: string;
  note?: string;
  timeAgo: string;
  status: QueueStatus;
  reward?: QueueReward;
  passCode?: string;
  checkedIn?: boolean;
}

const INITIAL_DEMO_ENTRIES: VaultEntry[] = [
  {
    id: 'demo-1',
    orderRef: 'LS-8820VR',
    name: 'Aarav Kulkarni',
    email: 'aarav.k@gmail.com',
    amount: 1000,
    utr: '432910847512',
    note: 'Nadaan demo if possible! Excited to support the full Bengaluru album cycle.',
    timeAgo: '2m ago',
    status: 'pending',
  },
  {
    id: 'demo-2',
    orderRef: 'LS-5304CV',
    name: 'Riya Menon',
    email: 'riya.menon@outlook.com',
    amount: 250,
    utr: '432910998123',
    timeAgo: '9m ago',
    status: 'pending',
  },
  {
    id: 'demo-3',
    orderRef: 'LS-1942KP',
    name: 'Kabir Sharma',
    email: 'kabir080@gmail.com',
    amount: 500,
    utr: '432911004219',
    note: 'Hyped for the album & next Bengaluru show',
    timeAgo: '24m ago',
    status: 'pending',
  },
  {
    id: 'demo-4',
    orderRef: 'LS-7741XY',
    name: 'Zoya Khan',
    email: 'zoya.k@gmail.com',
    amount: 2500,
    utr: '432910441102',
    timeAgo: '1h ago',
    status: 'confirmed',
    reward: 'Guestlist',
    passCode: 'LS-PASS-7741XY',
    checkedIn: false,
  },
  {
    id: 'demo-5',
    orderRef: 'LS-3109AB',
    name: 'Rohan Nair',
    email: 'rohan.nair@gmail.com',
    amount: 100,
    utr: '432910220194',
    timeAgo: '2h ago',
    status: 'confirmed',
    reward: 'Prototype',
  },
];

export const VAULT_STORAGE_KEY = 'ls_vault_queue_v1';

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AdminVaultClient({ upiId }: { upiId: string }) {
  const [entries, setEntries] = useState<VaultEntry[]>(INITIAL_DEMO_ENTRIES);
  const [activeTab, setActiveTab] = useState<QueueStatus>('pending');
  const [doorListOnly, setDoorListOnly] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [prototypeUrl, setPrototypeUrl] = useState<string>(
    'https://soundcloud.com/loudsilence/album-vault-prototype',
  );
  const [guestlistOpen, setGuestlistOpen] = useState<boolean>(true);
  const [showName, setShowName] = useState<string>('Bengaluru Live Show');
  const [totalSeats, setTotalSeats] = useState<number>(15);

  const [lastAction, setLastAction] = useState<{
    entryId: string;
    label: string;
    prevEntries: VaultEntry[];
  } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(VAULT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as VaultEntry[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEntries(parsed);
          }
        }
      } catch {
        // Ignore storage read failures
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const persistEntries = (next: VaultEntry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write failures
    }
  };

  const guestlistUsed = useMemo(
    () =>
      entries.filter((e) => e.status === 'confirmed' && e.reward === 'Guestlist').length,
    [entries],
  );
  const seatsLeft = Math.max(0, totalSeats - guestlistUsed);

  const totalConfirmedAmount = useMemo(
    () =>
      entries
        .filter((e) => e.status === 'confirmed')
        .reduce((sum, e) => sum + e.amount, 0),
    [entries],
  );

  const counts = useMemo(
    () => ({
      pending: entries.filter((e) => e.status === 'pending').length,
      confirmed: entries.filter((e) => e.status === 'confirmed').length,
      declined: entries.filter((e) => e.status === 'declined').length,
    }),
    [entries],
  );

  const visibleEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (entry.status !== activeTab) return false;
      if (activeTab === 'confirmed' && doorListOnly && entry.reward !== 'Guestlist') {
        return false;
      }
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.email.toLowerCase().includes(q) ||
        entry.orderRef.toLowerCase().includes(q) ||
        entry.utr.toLowerCase().includes(q) ||
        (entry.passCode && entry.passCode.toLowerCase().includes(q))
      );
    });
  }, [entries, activeTab, doorListOnly, search]);

  const handleQuickApprove = (entry: VaultEntry, reward: QueueReward) => {
    if (reward === 'Guestlist' && (!guestlistOpen || seatsLeft <= 0)) return;
    const prev = entries;
    const passCode =
      reward === 'Guestlist' ? `LS-PASS-${entry.orderRef.replace('LS-', '')}` : undefined;
    const next = entries.map((item) =>
      item.id === entry.id
        ? { ...item, status: 'confirmed' as const, reward, passCode, checkedIn: false }
        : item,
    );
    persistEntries(next);
    setLastAction({
      entryId: entry.id,
      label: `Approved ${entry.name} → ${reward}`,
      prevEntries: prev,
    });
  };

  const handleQuickDecline = (entry: VaultEntry) => {
    const prev = entries;
    const next = entries.map((item) =>
      item.id === entry.id
        ? {
            ...item,
            status: 'declined' as const,
            reward: undefined,
            passCode: undefined,
            checkedIn: false,
          }
        : item,
    );
    persistEntries(next);
    setLastAction({
      entryId: entry.id,
      label: `Declined ${entry.name}`,
      prevEntries: prev,
    });
  };

  const handleToggleCheckIn = (entry: VaultEntry) => {
    const next = entries.map((item) =>
      item.id === entry.id ? { ...item, checkedIn: !item.checkedIn } : item,
    );
    persistEntries(next);
  };

  const handleRestorePending = (entry: VaultEntry) => {
    const next = entries.map((item) =>
      item.id === entry.id
        ? {
            ...item,
            status: 'pending' as const,
            reward: undefined,
            passCode: undefined,
            checkedIn: false,
          }
        : item,
    );
    persistEntries(next);
  };

  const handleUndo = () => {
    if (!lastAction) return;
    persistEntries(lastAction.prevEntries);
    setLastAction(null);
  };

  const handleAddDemoEntry = () => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const demoNames = ['Vikram R', 'Ananya S', 'Karthik M', 'Sana P'];
    const pick = demoNames[Math.floor(Math.random() * demoNames.length)];
    const amounts = [150, 500, 1000, 2000];
    const amt = amounts[Math.floor(Math.random() * amounts.length)];
    const newItem: VaultEntry = {
      id: `demo-${Date.now()}`,
      orderRef: `LS-${rand}TX`,
      name: pick,
      email: `${pick.split(' ')[0].toLowerCase()}@gmail.com`,
      amount: amt,
      utr: `43291${rand}812`,
      timeAgo: 'Just now',
      status: 'pending',
    };
    persistEntries([newItem, ...entries]);
    setActiveTab('pending');
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section className="relative py-16 md:py-24 bg-neutral-950 text-white px-4 md:px-8 overflow-hidden">
      <ConstellationBackground />
      <FilmGrainOverlay />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Clean Editorial Title Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 block mb-2">
              Studio Preview • Database Connects Later
            </span>
            <h1 className="font-oswald text-5xl sm:text-7xl font-bold uppercase tracking-tighter leading-none">
              Admin <span className="text-neutral-800">Vault</span>
            </h1>
          </div>

          <Link
            href="/support"
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-300 hover:bg-white hover:text-black text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <span>Open /support</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Restrained Color Discipline Metric Strip */}
        <div className="border-y border-neutral-800 py-6 mb-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 divide-y sm:divide-y-0 lg:divide-x divide-neutral-800">
          <div className="lg:pr-6">
            <span className="font-mono text-xs text-neutral-500 block mb-1">/01 Pending</span>
            <strong
              className={`font-oswald text-4xl font-bold tabular-nums ${
                counts.pending > 0 ? 'text-red-600' : 'text-white'
              }`}
            >
              {counts.pending}
            </strong>
          </div>

          <div className="lg:px-8 pt-4 sm:pt-0">
            <span className="font-mono text-xs text-neutral-500 block mb-1">
              /02 Verified Total
            </span>
            <strong className="font-oswald text-4xl font-bold text-white tabular-nums">
              ₹{totalConfirmedAmount.toLocaleString('en-IN')}
            </strong>
          </div>

          <div className="lg:px-8 pt-4 lg:pt-0">
            <span className="font-mono text-xs text-neutral-500 block mb-1">
              /03 Guestlist Left
            </span>
            <strong className="font-oswald text-4xl font-bold text-white tabular-nums">
              {guestlistOpen ? (
                <>
                  {seatsLeft}{' '}
                  <span className="text-xl text-neutral-600 font-normal">/ {totalSeats}</span>
                </>
              ) : (
                <span className="text-neutral-600 text-2xl">Closed</span>
              )}
            </strong>
          </div>

          <div className="lg:pl-8 pt-4 lg:pt-0 flex flex-col justify-center">
            <span className="font-mono text-xs text-neutral-500 block mb-1">
              /04 Active Handle
            </span>
            <span className="font-mono text-xs text-neutral-400 truncate">{upiId}</span>
          </div>
        </div>

        {/* Collapsible Global Reward Settings Bar */}
        <div className="bg-neutral-900/50 border border-white/5 rounded-3xl px-6 py-4 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-neutral-400">
              <span>
                Prototype:{' '}
                <strong className="text-neutral-200">
                  {prototypeUrl.trim() ? 'Ready' : 'Not set'}
                </strong>
              </span>
              <span className="text-neutral-700">•</span>
              <span>
                Guestlist:{' '}
                <strong className={guestlistOpen ? 'text-white' : 'text-neutral-600'}>
                  {guestlistOpen ? `${showName} (${seatsLeft} left)` : 'Closed'}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer transition-colors ${
                settingsOpen
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal size={13} />
              <span>{settingsOpen ? 'Done' : 'Edit Settings'}</span>
            </button>
          </div>

          <AnimatePresence>
            {settingsOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-6 mt-4 border-t border-neutral-800 grid grid-cols-1 md:grid-cols-12 gap-6 items-end pb-2">
                  <div className="md:col-span-5 space-y-1.5">
                    <label
                      htmlFor="vault-proto-link"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                    >
                      Prototype Vault Link
                    </label>
                    <input
                      id="vault-proto-link"
                      type="url"
                      value={prototypeUrl}
                      onChange={(e) => setPrototypeUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2 text-sm text-white font-mono outline-none transition-colors"
                    />
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label
                      htmlFor="vault-show-name"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                    >
                      Active Guestlist Show
                    </label>
                    <input
                      id="vault-show-name"
                      type="text"
                      value={showName}
                      onChange={(e) => setShowName(e.target.value)}
                      disabled={!guestlistOpen}
                      className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2 text-sm text-white outline-none transition-colors disabled:opacity-40"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label
                      htmlFor="vault-seat-cap"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                    >
                      Seat Cap
                    </label>
                    <input
                      id="vault-seat-cap"
                      type="number"
                      min="0"
                      value={totalSeats}
                      onChange={(e) => setTotalSeats(Math.max(0, Number(e.target.value) || 0))}
                      disabled={!guestlistOpen}
                      className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2 text-sm text-white font-mono tabular-nums outline-none transition-colors disabled:opacity-40"
                    />
                  </div>

                  <div className="md:col-span-2 flex justify-start md:justify-end">
                    <button
                      type="button"
                      onClick={() => setGuestlistOpen((prev) => !prev)}
                      className={`w-full md:w-auto px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider cursor-pointer transition-all ${
                        guestlistOpen
                          ? 'bg-red-600 text-white shadow-lg'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Guestlist: {guestlistOpen ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Queue Card */}
        <div className="bg-neutral-900/50 border border-white/5 rounded-3xl p-6 sm:p-8 md:p-10">
          {/* Controls Row with Sliding layoutId Crimson Pill */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex flex-wrap gap-1 bg-neutral-900 p-1.5 rounded-full">
                {(
                  [
                    { key: 'pending', label: `Pending (${counts.pending})` },
                    { key: 'confirmed', label: `Confirmed (${counts.confirmed})` },
                    { key: 'declined', label: `Declined (${counts.declined})` },
                  ] as { key: QueueStatus; label: string }[]
                ).map((tab) => {
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.key);
                        if (tab.key !== 'confirmed') setDoorListOnly(false);
                      }}
                      className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="vault-tab-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-red-600 shadow-lg"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'confirmed' && (
                <button
                  type="button"
                  onClick={() => setDoorListOnly((prev) => !prev)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer transition-colors ${
                    doorListOnly
                      ? 'bg-white text-black font-bold'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  <UserCheck size={14} />
                  <span>Door List Mode</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-60">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600"
                />
                <input
                  id="vault-search"
                  name="search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, UTR, pass..."
                  aria-label="Search queue entries"
                  className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-red-600 rounded-full pl-9 pr-4 py-2 text-xs text-white outline-none placeholder:text-neutral-600 transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={handleAddDemoEntry}
                className="px-4 py-2 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Plus size={13} />
                <span>Add Sample</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  persistEntries(INITIAL_DEMO_ENTRIES);
                  setLastAction(null);
                }}
                title="Reset sample queue"
                className="p-2 rounded-full bg-neutral-900 text-neutral-500 hover:text-white cursor-pointer transition-colors"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Undo Toast */}
          <AnimatePresence>
            {lastAction && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 px-4 py-2.5 rounded-2xl bg-neutral-950 flex items-center justify-between text-xs font-mono"
              >
                <span className="text-neutral-200 flex items-center gap-2">
                  <Check size={14} className="text-red-500" />
                  {lastAction.label}
                </span>
                <button
                  type="button"
                  onClick={handleUndo}
                  className="text-red-500 hover:text-white uppercase tracking-wider cursor-pointer font-bold"
                >
                  Undo
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Column Labels */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-4 pt-6 pb-2 text-[11px] font-mono uppercase tracking-widest text-neutral-600">
            <div className="col-span-4">Donor</div>
            <div className="col-span-2">Amount</div>
            <div className="col-span-2">{doorListOnly ? 'Door Pass' : 'UTR / Ref'}</div>
            <div className="col-span-4 text-right">
              {doorListOnly ? 'Venue Check-In' : 'Quick Action'}
            </div>
          </div>

          {/* Queue Rows with Click-to-Expand Donor Details */}
          <div className="divide-y divide-neutral-800/80 mt-2">
            <AnimatePresence initial={false}>
              {visibleEntries.length === 0 ? (
                <div className="py-16 text-center text-neutral-500 font-mono text-xs uppercase tracking-widest">
                  {doorListOnly
                    ? 'No confirmed guestlist passes yet'
                    : `No entries in ${activeTab}`}
                </div>
              ) : (
                visibleEntries.map((entry) => {
                  const isExpanded = expandedId === entry.id;
                  return (
                    <motion.div
                      key={entry.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{ duration: 0.2 }}
                      className="group py-6 px-2 sm:px-4 hover:bg-neutral-900/60 rounded-2xl transition-colors"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        {/* Clickable Donor Info + Monogram */}
                        <div className="md:col-span-4 flex items-center gap-3.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                            className="flex items-center gap-3.5 min-w-0 text-left cursor-pointer w-full"
                            aria-expanded={isExpanded}
                          >
                            <div className="h-10 w-10 rounded-full bg-neutral-800/80 flex items-center justify-center font-oswald text-sm font-bold text-neutral-400 group-hover:bg-neutral-800 group-hover:text-white shrink-0 transition-colors">
                              {getInitials(entry.name)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <strong className="text-base font-medium text-white truncate">
                                  {entry.name}
                                </strong>
                                <span className="text-[11px] font-mono text-neutral-600 shrink-0">
                                  {entry.timeAgo}
                                </span>
                                {entry.note && (
                                  <ChevronDown
                                    size={13}
                                    className={`text-neutral-600 shrink-0 transition-transform ${
                                      isExpanded ? 'rotate-180 text-white' : ''
                                    }`}
                                  />
                                )}
                              </div>
                              <p className="text-xs font-mono text-neutral-400 truncate">
                                {entry.email}
                              </p>
                            </div>
                          </button>
                        </div>

                        {/* Tabular Amount */}
                        <div className="md:col-span-2">
                          <span className="font-oswald text-2xl sm:text-3xl font-bold text-white tabular-nums">
                            ₹{entry.amount.toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* UTR or Door Pass */}
                        <div className="md:col-span-2 font-mono text-xs space-y-1 tabular-nums">
                          {doorListOnly && entry.passCode ? (
                            <>
                              <div className="text-neutral-200 font-bold">{entry.passCode}</div>
                              <div className="text-[11px] text-neutral-500">{showName}</div>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleCopy(entry.utr || entry.orderRef, entry.id)}
                                className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white cursor-pointer"
                                title="Click to copy UTR"
                              >
                                <span>{entry.utr || 'No UTR'}</span>
                                {copiedId === entry.id ? (
                                  <Check size={12} className="text-emerald-400" />
                                ) : (
                                  <Copy size={11} className="text-neutral-600" />
                                )}
                              </button>
                              <div className="text-[11px] text-neutral-600">{entry.orderRef}</div>
                            </>
                          )}
                        </div>

                        {/* Matte Monochrome Pills */}
                        <div className="md:col-span-4 flex flex-wrap md:flex-nowrap items-center md:justify-end gap-2 md:opacity-75 md:group-hover:opacity-100 transition-opacity">
                          {entry.status === 'pending' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleQuickApprove(entry, 'Prototype')}
                                className="px-3.5 py-2 rounded-full bg-neutral-800/80 hover:bg-white text-neutral-200 hover:text-black text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <Disc size={13} />
                                <span>Prototype</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleQuickApprove(entry, 'Guestlist')}
                                disabled={!guestlistOpen || seatsLeft <= 0}
                                title={
                                  !guestlistOpen
                                    ? 'Guestlist is closed'
                                    : seatsLeft <= 0
                                    ? 'Guestlist is full'
                                    : `Assign spot for ${showName}`
                                }
                                className="px-3.5 py-2 rounded-full bg-neutral-800/80 hover:bg-red-600 text-neutral-200 hover:text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
                              >
                                <Ticket size={13} />
                                <span>Guestlist</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleQuickApprove(entry, 'Mystery')}
                                className="px-3.5 py-2 rounded-full bg-neutral-800/80 hover:bg-white text-neutral-300 hover:text-black text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <Gift size={13} />
                                <span>Mystery</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleQuickDecline(entry)}
                                aria-label={`Decline ${entry.name}`}
                                title="Decline / Not Received"
                                className="h-8 w-8 rounded-full bg-neutral-900 hover:bg-red-600 text-neutral-500 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                              >
                                <X size={14} />
                              </button>
                            </>
                          )}

                          {entry.status === 'confirmed' && doorListOnly && (
                            <button
                              type="button"
                              onClick={() => handleToggleCheckIn(entry)}
                              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                                entry.checkedIn
                                  ? 'bg-white text-black font-bold'
                                  : 'bg-neutral-800 text-neutral-300 hover:bg-red-600 hover:text-white'
                              }`}
                            >
                              <Check size={13} />
                              <span>{entry.checkedIn ? 'Checked In' : 'Check In'}</span>
                            </button>
                          )}

                          {entry.status === 'confirmed' && !doorListOnly && (
                            <div className="flex items-center gap-3">
                              <span className="px-3 py-1 rounded-full bg-neutral-800 text-neutral-200 font-mono text-[11px] uppercase tracking-wider">
                                {entry.reward}
                                {entry.passCode ? ` • ${entry.passCode}` : ''}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRestorePending(entry)}
                                className="text-xs font-mono text-neutral-500 hover:text-white cursor-pointer"
                              >
                                Undo
                              </button>
                            </div>
                          )}

                          {entry.status === 'declined' && (
                            <button
                              type="button"
                              onClick={() => handleRestorePending(entry)}
                              className="px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-white text-xs font-mono text-neutral-300 hover:text-black cursor-pointer transition-colors"
                            >
                              Restore to Pending
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Expandable Donor Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 pl-13.5 border-t border-neutral-800/70 flex flex-wrap items-center justify-between gap-4 text-xs">
                              <p className="text-neutral-300 italic max-w-xl">
                                {entry.note ? `“${entry.note}”` : 'No note included with submission.'}
                              </p>
                              <div className="flex items-center gap-3 font-mono text-neutral-500">
                                <span>Ref: {entry.orderRef}</span>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(entry.email, `${entry.id}-mail`)}
                                  className="text-neutral-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <span>
                                    {copiedId === `${entry.id}-mail` ? 'Copied Email' : 'Copy Email'}
                                  </span>
                                </button>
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
        </div>
      </div>
    </section>
  );
}
