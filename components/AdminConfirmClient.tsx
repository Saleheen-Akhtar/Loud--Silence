'use client';

import { useState } from 'react';
import { Disc, Ticket, Gift, XCircle, CheckCircle2, Lock, Send } from 'lucide-react';
import type { SupportTokenPayload } from '../lib/supportToken';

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
  const [rewardType, setRewardType] = useState<RewardType>('prototype');
  const [rewardTitle, setRewardTitle] = useState<string>('Unreleased Album Song Prototype');
  const [rewardLink, setRewardLink] = useState<string>('');
  const [rewardMessage, setRewardMessage] = useState<string>('');
  const [adminSecret, setAdminSecret] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const selectType = (type: RewardType) => {
    setRewardType(type);
    if (type === 'prototype') {
      setRewardTitle('Unreleased Album Song Prototype');
      setRewardMessage('');
    } else if (type === 'guestlist') {
      setRewardTitle('Loud Silence — Next Show Guestlist Pass');
      setRewardMessage('Next Bengaluru Live Show • 1 Entry Spot Confirmed');
    } else if (type === 'custom') {
      setRewardTitle('Loud Silence Mystery Vault Drop');
      setRewardMessage('');
    } else {
      setRewardTitle('Payment Verification Update');
      setRewardMessage('');
    }
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/support/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          adminSecret,
          rewardType,
          rewardTitle,
          rewardLink,
          rewardMessage,
        }),
      });
      const data = (await res.json().catch(() => null)) as { message?: string } | null;

      if (res.ok) {
        setStatus('done');
        setFeedback(data?.message || `Email sent to ${donor.email}`);
      } else {
        setStatus('error');
        setFeedback(data?.message || 'Failed to dispatch reward.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please retry.');
    }
  };

  const options: { key: RewardType; label: string; icon: typeof Disc }[] = [
    { key: 'prototype', label: 'Song Prototype', icon: Disc },
    { key: 'guestlist', label: 'Show Guestlist', icon: Ticket },
    { key: 'custom', label: 'Mystery Custom', icon: Gift },
    { key: 'reject', label: 'Not Received', icon: XCircle },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-16">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 block mb-2">
          Studio Admin • Payment Verification
        </span>
        <h1 className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight">
          Confirm &amp; <span className="text-red-600">Send Reward</span>
        </h1>
      </div>

      {/* Donor Verification Card */}
      <div className="bg-neutral-900/60 border border-white/10 rounded-3xl p-6 md:p-8 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 font-mono text-xs">
          <div>
            <span className="text-neutral-500 block uppercase mb-1">Amount</span>
            <strong className="text-2xl font-oswald text-red-500">₹{donor.amount}</strong>
          </div>
          <div>
            <span className="text-neutral-500 block uppercase mb-1">Order Ref</span>
            <strong className="text-white">{donor.orderRef}</strong>
          </div>
          <div>
            <span className="text-neutral-500 block uppercase mb-1">Donor</span>
            <strong className="text-white block truncate">{donor.name}</strong>
          </div>
          <div>
            <span className="text-neutral-500 block uppercase mb-1">UTR</span>
            <strong className="text-white block truncate">{donor.utr || 'Not provided'}</strong>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/10 font-mono text-xs text-neutral-400 space-y-1">
          <p>
            Email: <span className="text-white">{donor.email}</span>
          </p>
          {donor.note && (
            <p>
              Hint / Note: <span className="text-neutral-200">{donor.note}</span>
            </p>
          )}
        </div>
      </div>

      {/* Dispatch Reward Form */}
      <div className="bg-neutral-900/50 border border-white/10 rounded-3xl p-6 md:p-10">
        {status === 'done' ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 size={44} className="text-emerald-400 mx-auto" />
            <h2 className="font-oswald text-3xl uppercase font-bold text-white">
              Dispatched Successfully
            </h2>
            <p className="font-mono text-xs text-emerald-300">{feedback}</p>
          </div>
        ) : (
          <form onSubmit={handleDispatch} className="space-y-6">
            <div>
              <span className="block text-sm font-mono text-neutral-400 uppercase tracking-wider mb-3">
                Select Action / Mystery Reward
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-neutral-950 p-2 rounded-2xl border border-white/5">
                {options.map((opt) => {
                  const Icon = opt.icon;
                  const active = rewardType === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => selectType(opt.key)}
                      className={`py-2.5 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                        active
                          ? opt.key === 'reject'
                            ? 'bg-neutral-200 text-black font-bold'
                            : 'bg-red-600 text-white shadow-lg'
                          : 'text-neutral-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon size={14} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {status === 'error' && (
              <div className="p-3.5 rounded-xl border border-red-500/50 bg-red-950/30 font-mono text-xs text-red-300">
                {feedback}
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="reward-title"
                className="block text-xs font-mono text-neutral-400 uppercase tracking-wider"
              >
                Email Headline / Reward Title
              </label>
              <input
                id="reward-title"
                type="text"
                value={rewardTitle}
                onChange={(e) => setRewardTitle(e.target.value)}
                className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2.5 text-white outline-none"
              />
            </div>

            {rewardType !== 'reject' && (
              <div className="space-y-2">
                <label
                  htmlFor="reward-link"
                  className="block text-xs font-mono text-neutral-400 uppercase tracking-wider"
                >
                  Private Vault Link (SoundCloud / Drive / Unlisted Audio)
                </label>
                <input
                  id="reward-link"
                  type="url"
                  value={rewardLink}
                  onChange={(e) => setRewardLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2.5 text-white outline-none placeholder:text-neutral-700"
                />
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="reward-msg"
                className="block text-xs font-mono text-neutral-400 uppercase tracking-wider"
              >
                {rewardType === 'guestlist'
                  ? 'Show Details (Venue / Date)'
                  : 'Personal Note / Instructions'}
              </label>
              <textarea
                id="reward-msg"
                rows={3}
                value={rewardMessage}
                onChange={(e) => setRewardMessage(e.target.value)}
                placeholder={
                  rewardType === 'prototype'
                    ? 'Private early studio cut from the upcoming album...'
                    : rewardType === 'reject'
                    ? 'Optional custom message asking for screenshot...'
                    : 'Appreciate you backing the album...'
                }
                className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2.5 text-white outline-none placeholder:text-neutral-700 resize-none"
              />
            </div>

            {requiresAdminPin && (
              <div className="space-y-2">
                <label
                  htmlFor="admin-pin"
                  className="flex items-center gap-1.5 text-xs font-mono text-amber-400 uppercase tracking-wider"
                >
                  <Lock size={12} />
                  <span>Admin Secret / PIN Required</span>
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  required
                  value={adminSecret}
                  onChange={(e) => setAdminSecret(e.target.value)}
                  placeholder="Enter ADMIN_SECRET..."
                  className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-2.5 text-white outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 rounded-xl bg-white hover:bg-red-600 text-black hover:text-white font-oswald text-xl font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send size={18} />
              <span>
                {status === 'sending'
                  ? 'Dispatching...'
                  : rewardType === 'reject'
                  ? `Send Update to ${donor.name}`
                  : `Confirm & Email Reward to ${donor.name}`}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
