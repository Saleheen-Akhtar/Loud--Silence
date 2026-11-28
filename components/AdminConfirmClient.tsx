'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Disc, Ticket, Gift, X, CheckCircle2, Lock, ArrowUpRight } from 'lucide-react';
import type { SupportTokenPayload } from '../lib/supportToken';
import ConstellationBackground from './ConstellationBackground';

type RewardType = 'prototype' | 'guestlist' | 'custom' | 'reject';

export default function AdminConfirmClient({
  token,
  donor,
  requiresAdminPin,
}: {
  token: string;
  donor: SupportTokenPayload;
  requiresAdminPin: boolean;
}) {
  const [adminSecret, setAdminSecret] = useState<string>('');
  const [quickLink, setQuickLink] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleOneTap = async (type: RewardType) => {
    setStatus('sending');
    setFeedback('');

    const payload =
      type === 'prototype'
        ? {
            token,
            adminSecret,
            rewardType: 'prototype',
            rewardTitle: 'Vault-Only Song Version (Never on Streaming)',
            rewardLink: quickLink,
            rewardMessage:
              'Thank you for backing the album. Here is your private access to a version of the song that will NEVER see a streaming platform.',
          }
        : type === 'guestlist'
        ? {
            token,
            adminSecret,
            rewardType: 'guestlist',
            rewardTitle: 'Loud Silence Show Guestlist Pass',
            rewardMessage: 'Confirmed 1 entry spot on the upcoming show guestlist.',
          }
        : type === 'custom'
        ? {
            token,
            adminSecret,
            rewardType: 'custom',
            rewardTitle: 'Loud Silence Mystery Vault Drop',
            rewardLink: quickLink,
            rewardMessage: 'Your Mystery Vault reward is unlocked!',
          }
        : {
            token,
            adminSecret,
            rewardType: 'reject',
          };

    try {
      const res = await fetch('/api/support/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { message?: string } | null;

      if (res.ok) {
        setStatus('done');
        setFeedback(data?.message || `Email sent to ${donor.email}`);
      } else {
        setStatus('error');
        setFeedback(data?.message || 'Action failed.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please retry.');
    }
  };

  return (
    <section className="relative py-20 bg-black text-white px-4 md:px-8 overflow-hidden">
      <ConstellationBackground />

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tight">
            Quick <span className="text-red-600">Approve</span>
          </h1>
          <Link
            href="/admin/vault"
            className="px-4 py-2 rounded-full border border-white/15 hover:border-white text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white inline-flex items-center gap-1.5"
          >
            <span>Queue View</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="bg-neutral-900/60 backdrop-blur-sm border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Compact 1-Row Payment Summary */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <strong className="text-xl font-medium text-white block">{donor.name}</strong>
              <span className="text-xs font-mono text-neutral-400">
                {donor.email} • UTR: {donor.utr || 'None'} • {donor.orderRef}
              </span>
            </div>
            <div className="font-oswald text-4xl font-bold text-red-500">₹{donor.amount}</div>
          </div>

          {donor.note && (
            <p className="text-sm text-neutral-300 italic border-l-2 border-red-600 pl-3">
              &ldquo;{donor.note}&rdquo;
            </p>
          )}

          {status === 'done' ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 size={40} className="text-emerald-400 mx-auto" />
              <h2 className="font-oswald text-3xl uppercase font-bold">Done &amp; Emailed</h2>
              <p className="font-mono text-xs text-emerald-300">{feedback}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {status === 'error' && (
                <div className="p-3 rounded-2xl border border-red-500/50 bg-red-950/30 font-mono text-xs text-red-300">
                  {feedback}
                </div>
              )}

              <div>
                <label
                  htmlFor="quick-proto-link"
                  className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1"
                >
                  Optional Prototype / Reward URL
                </label>
                <input
                  id="quick-proto-link"
                  type="url"
                  value={quickLink}
                  onChange={(e) => setQuickLink(e.target.value)}
                  placeholder="https://... (required only if Prototype needs link)"
                  className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2 text-sm text-white outline-none"
                />
              </div>

              {requiresAdminPin && (
                <div>
                  <label
                    htmlFor="quick-admin-pin"
                    className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-1"
                  >
                    <Lock size={11} />
                    <span>Admin PIN</span>
                  </label>
                  <input
                    id="quick-admin-pin"
                    type="password"
                    value={adminSecret}
                    onChange={(e) => setAdminSecret(e.target.value)}
                    placeholder="Enter ADMIN_SECRET..."
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2 text-sm text-white outline-none"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={status === 'sending'}
                  onClick={() => handleOneTap('prototype')}
                  className="py-3 px-4 rounded-full bg-white text-black hover:bg-red-600 hover:text-white text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <Disc size={14} />
                  <span>Prototype</span>
                </button>
                <button
                  type="button"
                  disabled={status === 'sending'}
                  onClick={() => handleOneTap('guestlist')}
                  className="py-3 px-4 rounded-full bg-red-600 text-white hover:bg-white hover:text-black text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <Ticket size={14} />
                  <span>Guestlist</span>
                </button>
                <button
                  type="button"
                  disabled={status === 'sending'}
                  onClick={() => handleOneTap('custom')}
                  className="py-3 px-4 rounded-full border border-white/20 hover:border-white text-white text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <Gift size={14} />
                  <span>Mystery</span>
                </button>
                <button
                  type="button"
                  disabled={status === 'sending'}
                  onClick={() => handleOneTap('reject')}
                  className="py-3 px-4 rounded-full border border-white/10 hover:border-red-500 text-neutral-400 hover:text-red-500 text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <X size={14} />
                  <span>Decline</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
