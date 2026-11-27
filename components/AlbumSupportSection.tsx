'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  RefreshCw,
  ArrowUpRight,
  Disc,
  Ticket,
  Gift,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import ConstellationBackground from './ConstellationBackground';

const DEFAULT_UPI_ID = process.env.NEXT_PUBLIC_UPI_ID || 'loudsilencebangalore@oksbi';
const DEFAULT_UPI_NAME = process.env.NEXT_PUBLIC_UPI_NAME || 'Loud Silence';
const IS_BUSINESS_UPI = process.env.NEXT_PUBLIC_UPI_IS_BUSINESS === 'true';

const PRESET_AMOUNTS = [100, 250, 500, 1000, 2500];

const mysteryPerks = [
  {
    id: '01',
    icon: Disc,
    title: 'Unreleased Song Prototype',
    tag: 'Vault Audio',
    description: 'Raw studio drafts, alternate hooks, or unreleased cuts before they ever hit streaming platforms.',
  },
  {
    id: '02',
    icon: Ticket,
    title: 'Show Guestlist Pass',
    tag: 'Limited Seats',
    description: 'Door spots when the next Bengaluru show guestlist opens, or priority access for future live sets.',
  },
  {
    id: '03',
    icon: Gift,
    title: 'Surprise Studio Drop',
    tag: 'Mystery Reward',
    description: 'Curated vault drops—official album credits, acapella stems, or early pre-release listening access.',
  },
];

function generateOrderRef(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const suffix =
    chars[Math.floor(Math.random() * chars.length)] +
    chars[Math.floor(Math.random() * chars.length)];
  return `LS-${num}${suffix}`;
}

export default function AlbumSupportSection() {
  const [selectedMode, setSelectedMode] = useState<'preset' | 'custom'>('preset');
  const [amountInput, setAmountInput] = useState<string>('500');
  const [orderRef, setOrderRef] = useState<string>('LS-0800AA');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [copiedRef, setCopiedRef] = useState<boolean>(false);

  // Donor confirmation state
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [utr, setUtr] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [confirmedRef, setConfirmedRef] = useState<string>('');
  const [previewConfirmUrl, setPreviewConfirmUrl] = useState<string>('');

  const customInputRef = useRef<HTMLInputElement | null>(null);

  // Generate unique Order Ref asynchronously on client mount to avoid SSR hydration mismatch
  useEffect(() => {
    const timer = setTimeout(() => {
      setOrderRef(generateOrderRef());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const parsedAmount = useMemo(() => {
    const val = Number(amountInput);
    if (!Number.isFinite(val) || val <= 0) return 0;
    return Number(val.toFixed(2));
  }, [amountInput]);

  const upiUri = useMemo(() => {
    const params = new URLSearchParams({
      pa: DEFAULT_UPI_ID,
      pn: DEFAULT_UPI_NAME,
      cu: 'INR',
      tn: orderRef,
    });
    if (parsedAmount > 0) {
      params.set('am', parsedAmount.toString());
    }
    return `upi://pay?${params.toString()}`;
  }, [parsedAmount, orderRef]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 340,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#050505',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('Failed to generate UPI QR:', err);
      });

    return () => {
      active = false;
    };
  }, [upiUri]);

  const handleSelectPreset = (amt: number) => {
    setSelectedMode('preset');
    setAmountInput(String(amt));
  };

  const handleSelectCustom = () => {
    setSelectedMode('custom');
    if (PRESET_AMOUNTS.includes(Number(amountInput))) {
      setAmountInput('');
    }
    setTimeout(() => {
      customInputRef.current?.focus();
    }, 50);
  };

  const handleCopy = async (text: string, type: 'upi' | 'ref') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'upi') {
        setCopiedUpi(true);
        setTimeout(() => setCopiedUpi(false), 2000);
      } else {
        setCopiedRef(true);
        setTimeout(() => setCopiedRef(false), 2000);
      }
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedAmount <= 0) {
      setStatus('error');
      setStatusMessage('Please enter a valid amount greater than ₹0.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderRef,
          name,
          email,
          amount: parsedAmount,
          utr,
          note,
          honeypot,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        message?: string;
        orderRef?: string;
        previewConfirmUrl?: string;
      } | null;

      if (res.ok) {
        setConfirmedRef(data?.orderRef || orderRef);
        setPreviewConfirmUrl(data?.previewConfirmUrl || '');
        setStatus('success');
        setStatusMessage(
          data?.message || 'Payment notice recorded. Your Mystery Reward will be emailed once verified.',
        );
        setName('');
        setEmail('');
        setUtr('');
        setNote('');
        setOrderRef(generateOrderRef());
      } else {
        setStatus('error');
        setStatusMessage(data?.message || 'Could not submit payment notice. Please check your details.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error. Please check your connection and try again.');
    }
  };

  const showPersonalQrCapWarning = !IS_BUSINESS_UPI && parsedAmount > 2000;

  return (
    <section className="relative py-20 md:py-28 bg-black text-white px-4 md:px-8 overflow-hidden" id="support">
      <ConstellationBackground />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Editorial Hero Matching Homepage Rhythm */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-oswald text-sm md:text-base text-red-600 uppercase tracking-[0.25em] mb-4"
          >
            Album Fund • Direct UPI
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-oswald text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-none mb-8"
          >
            Fund The <span className="text-red-600">Album</span>
          </motion.h1>

          {/* Cosmic Marquee Matching Homepage Contact */}
          <div className="w-full max-w-3xl overflow-hidden mb-8 opacity-50">
            <motion.div
              className="flex whitespace-nowrap font-oswald text-lg tracking-[0.2em] uppercase text-neutral-500"
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
            >
              {Array(8)
                .fill('No Min Or Max • Unlock Mystery Vault Rewards • Loud Silence • ')
                .map((text, i) => (
                  <span key={i} className="mr-4">
                    {text}
                  </span>
                ))}
            </motion.div>
          </div>

          <p className="max-w-xl text-neutral-400 text-base md:text-lg leading-relaxed">
            Pitch in any amount via dynamic UPI QR to help produce the upcoming Loud Silence album. Once verified, a surprise reward lands in your inbox.
          </p>
        </div>

        {/* Main Smooth Surface (Matches RibbitContact's rounded-3xl card aesthetic) */}
        <div className="bg-neutral-900/50 backdrop-blur-sm p-6 sm:p-10 md:p-12 rounded-3xl border border-white/10 shadow-2xl mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT 5 COLS: AMOUNT PILLS + DYNAMIC QR */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-6">
              <div className="w-full">
                <span className="block text-sm font-mono text-neutral-400 uppercase tracking-wider mb-3">
                  Choose Amount (INR)
                </span>

                {/* Rounded Pill Bar Matching Bookings / Demos Toggle (Balanced 3x2 grid) */}
                <div className="grid grid-cols-3 gap-2 bg-neutral-950/80 p-2 rounded-2xl border border-white/5">
                  {PRESET_AMOUNTS.map((amt) => {
                    const isActive = selectedMode === 'preset' && Number(amountInput) === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleSelectPreset(amt)}
                        className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer text-center ${
                          isActive
                            ? 'bg-red-600 text-white shadow-lg'
                            : 'text-neutral-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleSelectCustom}
                    className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer text-center ${
                      selectedMode === 'custom'
                        ? 'bg-red-600 text-white shadow-lg'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {/* Sleek Underline Amount Input (Prominent when Custom or always editable) */}
                <div className="mt-5">
                  <label
                    htmlFor="support-amount"
                    className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-1"
                  >
                    {selectedMode === 'custom' ? 'Enter Custom Amount (No Min / Max)' : 'Selected Amount'}
                  </label>
                  <div className="flex items-baseline border-b border-neutral-700 focus-within:border-red-600 transition-colors pb-2">
                    <span className="font-oswald text-3xl font-bold text-red-600 mr-2">₹</span>
                    <input
                      ref={customInputRef}
                      id="support-amount"
                      name="amount"
                      type="number"
                      min="1"
                      step="any"
                      inputMode="decimal"
                      value={amountInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAmountInput(val);
                        setSelectedMode(
                          PRESET_AMOUNTS.includes(Number(val)) ? 'preset' : 'custom',
                        );
                      }}
                      placeholder="Type any amount..."
                      className="w-full bg-transparent font-oswald text-3xl md:text-4xl font-bold text-white outline-none placeholder:text-neutral-700"
                    />
                  </div>
                </div>
              </div>

              {/* Clean Rounded Dynamic QR Card */}
              <div className="w-full bg-neutral-950/90 rounded-3xl border border-white/10 p-6 flex flex-col items-center text-center shadow-xl">
                <div className="w-full flex items-center justify-between text-xs font-mono text-neutral-500 mb-4">
                  <span>{DEFAULT_UPI_NAME}</span>
                  <button
                    type="button"
                    onClick={() => setOrderRef(generateOrderRef())}
                    className="inline-flex items-center gap-1.5 text-red-500 hover:text-white transition-colors cursor-pointer"
                    title="Generate new payment reference"
                  >
                    <RefreshCw size={12} />
                    <span>New Ref</span>
                  </button>
                </div>

                <div className="bg-white p-3.5 rounded-2xl shadow-2xl mb-4">
                  {qrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={qrDataUrl}
                      alt={`Dynamic UPI QR Code for ${DEFAULT_UPI_NAME} — ₹${parsedAmount}`}
                      width={224}
                      height={224}
                      className="w-48 h-48 sm:w-56 sm:h-56 rounded-xl block"
                    />
                  ) : (
                    <div className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center text-neutral-500 font-mono text-xs">
                      Generating QR...
                    </div>
                  )}
                </div>

                <p className="font-oswald text-2xl font-bold uppercase text-white">
                  {parsedAmount > 0 ? `Scan to Pay ₹${parsedAmount.toLocaleString('en-IN')}` : 'Enter an Amount'}
                </p>

                <div className="mt-2 flex items-center justify-center gap-2 text-xs font-mono text-neutral-400">
                  <span>Ref Note:</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(orderRef, 'ref')}
                    className="px-2.5 py-1 rounded-full bg-neutral-900 border border-white/10 hover:border-red-500 text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{orderRef}</span>
                    {copiedRef ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  </button>
                </div>

                <div className="mt-5 w-full flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={upiUri}
                    className="flex-1 py-3 px-4 rounded-full bg-red-600 hover:bg-white text-white hover:text-black font-oswald uppercase tracking-wider text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Open UPI App</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(DEFAULT_UPI_ID, 'upi')}
                    className="flex-1 py-3 px-4 rounded-full border border-white/15 hover:border-white text-neutral-200 hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {copiedUpi ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span>Copied ID</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 font-mono text-xs text-neutral-500 select-all">
                  {DEFAULT_UPI_ID}
                </p>

                {showPersonalQrCapWarning && (
                  <div className="mt-4 w-full text-left rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
                    <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      Amounts over <strong>₹2,000</strong> scanned from a web QR may hit GPay&apos;s ₹2,000 gallery limit on personal handles. Tap <strong>Copy UPI ID</strong> above and pay directly inside your UPI app with note <strong>{orderRef}</strong>.
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT 7 COLS: SMOOTH UNDERLINE FORM MATCHING RIBBITCONTACT */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-red-500 block mb-2">
                  After Paying
                </span>
                <h2 className="font-oswald text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
                  Unlock Your <span className="text-neutral-500">Mystery Drop</span>
                </h2>
                <p className="text-neutral-400 text-base leading-relaxed mb-8">
                  Drop your details below once the transfer goes through. As soon as we verify it against reference <span className="text-white font-mono">{orderRef}</span>, your surprise reward will arrive by email.
                </p>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-8 p-4 bg-green-900/20 border border-green-500/50 text-green-300 rounded-2xl text-sm flex items-start gap-3"
                    >
                      <ShieldCheck size={20} className="text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-mono uppercase tracking-wider font-bold text-green-400">
                          Notice Logged ({confirmedRef})
                        </p>
                        <p className="mt-1">{statusMessage}</p>
                        {previewConfirmUrl && (
                          <a
                            href={previewConfirmUrl}
                            className="inline-flex items-center gap-1.5 mt-3 px-3.5 py-1.5 rounded-full bg-red-600 text-white font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                          >
                            <span>Preview Admin Confirm Page</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-8 p-4 bg-red-900/20 border border-red-500/50 text-red-400 rounded-2xl font-mono text-xs uppercase tracking-wider"
                    >
                      {statusMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label
                        htmlFor="donor-name"
                        className="block text-sm font-mono text-neutral-400 uppercase tracking-wider"
                      >
                        Your Name
                      </label>
                      <input
                        id="donor-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="For Guestlist / Credits"
                        className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="donor-email"
                        className="block text-sm font-mono text-neutral-400 uppercase tracking-wider"
                      >
                        Email Address
                      </label>
                      <input
                        id="donor-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Where we send the reward"
                        className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label
                        htmlFor="donor-utr"
                        className="block text-sm font-mono text-neutral-400 uppercase tracking-wider"
                      >
                        12-Digit UTR (Optional)
                      </label>
                      <input
                        id="donor-utr"
                        name="utr"
                        type="text"
                        value={utr}
                        onChange={(e) => setUtr(e.target.value)}
                        placeholder="e.g. 432910847512"
                        className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white font-mono outline-none transition-colors placeholder:text-neutral-700"
                      />
                    </div>

                    <div className="space-y-2">
                      <span className="block text-sm font-mono text-neutral-400 uppercase tracking-wider">
                        Payment Summary
                      </span>
                      <div className="py-3 border-b border-neutral-800 flex items-center justify-between text-lg">
                        <span className="font-mono text-sm text-neutral-400">{orderRef}</span>
                        <span className="font-oswald font-bold text-red-500">
                          ₹{parsedAmount > 0 ? parsedAmount.toLocaleString('en-IN') : '0'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="donor-note"
                      className="block text-sm font-mono text-neutral-400 uppercase tracking-wider"
                    >
                      Vibe or Reward Hint (Optional)
                    </label>
                    <textarea
                      id="donor-note"
                      name="note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Favorite Loud Silence track, or let us know if you're around Bengaluru for shows..."
                      className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700 resize-none"
                    />
                  </div>

                  {/* Hidden Honeypot against automated spam */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="support-honeypot">Leave this field empty</label>
                    <input
                      id="support-honeypot"
                      type="text"
                      name="honeypot"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting' || parsedAmount <= 0}
                      className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider disabled:opacity-50 cursor-pointer"
                    >
                      {status === 'submitting'
                        ? 'Sending...'
                        : `I Paid ₹${parsedAmount > 0 ? parsedAmount.toLocaleString('en-IN') : '0'} — Notify Studio`}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Editorial Rows Matching Homepage RibbitServices */}
        <div className="flex flex-col">
          <div className="mb-10">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tighter">
              Inside The <span className="text-neutral-700">Vault</span>
            </h2>
          </div>

          {mysteryPerks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.id}
                className="group border-t border-neutral-800 py-10 flex flex-col md:flex-row gap-6 md:items-center transition-colors hover:bg-neutral-900/30 px-4 rounded-xl"
              >
                <div className="md:w-1/12 flex items-center gap-3">
                  <span className="font-mono text-sm text-red-600">/{perk.id}</span>
                </div>

                <div className="md:w-5/12 flex items-center gap-4">
                  <div className="h-11 w-11 rounded-full border border-white/10 bg-neutral-900 flex items-center justify-center text-red-500 shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase group-hover:text-red-500 transition-colors">
                      {perk.title}
                    </h3>
                    <span className="inline-block mt-1 text-xs font-mono border border-neutral-700 px-2.5 py-0.5 rounded-full text-neutral-400">
                      {perk.tag}
                    </span>
                  </div>
                </div>

                <div className="md:w-6/12">
                  <p className="text-base md:text-lg text-neutral-400 group-hover:text-white transition-colors">
                    {perk.description}
                  </p>
                </div>
              </div>
            );
          })}
          <div className="border-t border-neutral-800" />
        </div>
      </div>
    </section>
  );
}
