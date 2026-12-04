'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type AlignmentOption = {
  id: string;
  title: string;
  desc: string;
  tag: string;
};

const alignmentOptions: AlignmentOption[] = [
  {
    id: 'Title Tour / Live Stages',
    tag: '01 // LIVE',
    title: '2026 Live Stage Run',
    desc: 'Co-present headline club nights, festival sets, and underground cyphers across Bengaluru and touring cities.',
  },
  {
    id: 'Visuals & Music Rollout',
    tag: '02 // VISUALS',
    title: 'Music & Video Rollout',
    desc: 'Back upcoming studio singles, cinematic music videos, and flagship digital campaign drops.',
  },
  {
    id: 'Streetwear & Merch Drop',
    tag: '03 // CAPSULE',
    title: 'Apparel & Merch Collab',
    desc: 'Co-branded streetwear capsule, backstage wardrobe integration, and limited tour merchandise.',
  },
  {
    id: 'Long-Term Vision Patron',
    tag: '04 // VISION',
    title: 'Season-Long Patron',
    desc: 'Back Loud Silence’s independent movement across live stages, releases, and cultural appearances.',
  },
];

const windowOptions = ['Q2 2026', 'Q3–Q4 2026', 'Full 2026 Season', 'Flexible'];

const tierOptions = [
  { value: '₹50k - ₹1L', note: 'Single show / digital feature activation' },
  { value: '₹1L - ₹2L', note: 'Multi-show spotlight or release integration' },
  { value: '₹2L - ₹5L', note: 'Full campaign + visual rollout co-presentation' },
  { value: '₹5L+', note: 'Headline title partner across 2026 live slate' },
  { value: 'Custom Partnership', note: 'In-kind, equity, or bespoke brand deal' },
];

const stepLabels = ['Alignment', 'Brand & Timing', 'Tier', 'Transmit'];

export default function SponsorFlow() {
  const [step, setStep] = useState<number>(1);
  const [alignment, setAlignment] = useState<string>('Title Tour / Live Stages');
  const [organization, setOrganization] = useState<string>('');
  const [windowTerm, setWindowTerm] = useState<string>('Q3–Q4 2026');
  const [vision, setVision] = useState<string>('');
  const [tier, setTier] = useState<string>('₹1L - ₹2L');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const compiledDetails = [
      `Sponsor Alignment: ${alignment}`,
      `Target Window: ${windowTerm}`,
      `Tier: ${tier}`,
      '',
      vision.trim() || 'Backing Loud Silence 2026 vision and live stages.',
    ].join('\n');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'booking',
          data: {
            name: name.trim(),
            email: email.trim(),
            organization: organization.trim(),
            eventType: `[SPONSOR] ${alignment}`,
            eventDate: windowTerm,
            budget: tier,
            details: compiledDetails,
          },
          honeypot,
          captchaToken: '',
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        const errData = (await res.json().catch(() => null)) as { message?: string } | null;
        setErrorMessage(errData?.message || 'Submission failed. Check your details and try again.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section className="min-h-[82vh] bg-black text-white px-4 md:px-8 pt-24 pb-24">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-red-600 block mb-2">
            {'//'} PARTNER &amp; SPONSOR ONBOARDING
          </span>
          <h1 className="font-oswald text-5xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
            BACK THE <span className="text-red-600">VISION</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 max-w-xl">
            Four quick steps to align your brand with Loud Silence’s 2026 live stages, visuals, and independent rollout.
          </p>
        </div>

        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-neutral-950 border border-white/10 p-8 sm:p-12 text-center space-y-6"
          >
            <div className="mx-auto h-14 w-14 rounded-full bg-red-600/15 border border-red-600/40 text-red-500 flex items-center justify-center">
              <Check size={26} />
            </div>
            <div className="space-y-2">
              <h2 className="font-oswald text-3xl sm:text-4xl font-bold uppercase">
                Sponsor Brief Transmitted
              </h2>
              <p className="text-sm text-neutral-400 max-w-md mx-auto">
                Received for <span className="text-white">{organization || 'your brand'}</span> ({alignment} · {tier}). Loud Silence’s team will follow up directly.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/shows"
                className="px-6 py-2.5 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-oswald text-sm font-bold uppercase tracking-wider transition-colors"
              >
                Explore 2026 Stages
              </Link>
              <Link
                href="/"
                className="px-6 py-2.5 rounded-full bg-neutral-900 text-neutral-300 hover:text-white border border-white/10 font-oswald text-sm font-bold uppercase tracking-wider transition-colors"
              >
                Back Home
              </Link>
            </div>
          </motion.div>
        ) : (
          <div>
            {/* Step Progress Track */}
            <div className="mb-10">
              <div className="grid grid-cols-4 gap-2 mb-3">
                {stepLabels.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const done = step > num;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => num <= step && setStep(num)}
                      className={`text-left transition-colors ${
                        num <= step ? 'cursor-pointer' : 'cursor-default opacity-50'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widest block ${
                          active ? 'text-red-500 font-bold' : done ? 'text-white' : 'text-neutral-600'
                        }`}
                      >
                        0{num}
                      </span>
                      <span
                        className={`font-oswald text-xs sm:text-sm uppercase tracking-wider ${
                          active ? 'text-white' : 'text-neutral-500'
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="h-[2px] w-full bg-neutral-900 overflow-hidden">
                <motion.div
                  className="h-full bg-red-600"
                  initial={false}
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Step Body */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <h2 className="font-oswald text-2xl sm:text-3xl font-bold uppercase">
                    01. Where does your brand align?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {alignmentOptions.map((opt) => {
                      const isSelected = alignment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAlignment(opt.id);
                            setStep(2);
                          }}
                          className={`group text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-red-600/10 border-red-600'
                              : 'bg-neutral-950 border-white/10 hover:border-white/30'
                          }`}
                        >
                          <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 block mb-2">
                            {opt.tag}
                          </span>
                          <h3 className="font-oswald text-xl font-bold uppercase text-white mb-1.5">
                            {opt.title}
                          </h3>
                          <p className="text-xs text-neutral-400 leading-relaxed">
                            {opt.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-oswald text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <h2 className="font-oswald text-2xl sm:text-3xl font-bold uppercase">
                    02. Brand &amp; Campaign Window
                  </h2>

                  <div className="space-y-5 rounded-3xl bg-neutral-950 border border-white/10 p-6 sm:p-8">
                    <div className="space-y-2">
                      <label className="block font-mono text-xs uppercase tracking-widest text-neutral-400">
                        Brand / Organization
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Brand, label, streetwear house, or agency"
                        className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <span className="block font-mono text-xs uppercase tracking-widest text-neutral-400">
                        Target Window
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {windowOptions.map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setWindowTerm(w)}
                            className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                              windowTerm === w
                                ? 'bg-red-600 text-white'
                                : 'bg-neutral-900 text-neutral-400 hover:text-white'
                            }`}
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block font-mono text-xs uppercase tracking-widest text-neutral-400">
                        What are we building together?
                      </label>
                      <textarea
                        rows={3}
                        value={vision}
                        onChange={(e) => setVision(e.target.value)}
                        placeholder="Share what draws you to Loud Silence and what deliverables matter to your brand..."
                        className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-300 hover:text-white font-oswald text-sm uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-oswald text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Select Tier</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <h2 className="font-oswald text-2xl sm:text-3xl font-bold uppercase">
                    03. Choose Sponsorship Tier
                  </h2>

                  <div className="space-y-3">
                    {tierOptions.map((item) => {
                      const isSelected = tier === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => {
                            setTier(item.value);
                            setStep(4);
                          }}
                          className={`w-full text-left px-5 py-4 rounded-2xl border flex items-center justify-between gap-4 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-red-600/10 border-red-600'
                              : 'bg-neutral-950 border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div>
                            <span className="font-oswald text-xl font-bold uppercase text-white block">
                              {item.value}
                            </span>
                            <span className="text-xs text-neutral-400">
                              {item.note}
                            </span>
                          </div>
                          <ArrowRight
                            size={16}
                            className={isSelected ? 'text-red-500' : 'text-neutral-600'}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-300 hover:text-white font-oswald text-sm uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-oswald text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Final Step</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.form
                  key="step-4"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <h2 className="font-oswald text-2xl sm:text-3xl font-bold uppercase">
                    04. Direct Contact &amp; Transmit
                  </h2>

                  {/* Selected Summary */}
                  <div className="rounded-2xl bg-neutral-950 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                    <span className="text-neutral-300">
                      <span className="text-red-500">{alignment}</span> • {windowTerm} • {tier}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-neutral-500 hover:text-white underline cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>

                  <div className="rounded-3xl bg-neutral-950 border border-white/10 p-6 sm:p-8 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block font-mono text-xs uppercase tracking-widest text-neutral-400">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block font-mono text-xs uppercase tracking-widest text-neutral-400">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@brand.com"
                          className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="sponsor-website">Website</label>
                      <input
                        id="sponsor-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {status === 'error' && errorMessage && (
                      <p className="font-mono text-xs text-red-400">{errorMessage}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-neutral-300 hover:text-white font-oswald text-sm uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-red-600 hover:bg-white text-white hover:text-black font-oswald text-base font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <Sparkles size={16} />
                      <span>
                        {status === 'submitting' ? 'Transmitting...' : 'Back The Vision — Transmit'}
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
