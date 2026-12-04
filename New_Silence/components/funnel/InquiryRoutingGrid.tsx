"use client";

import React, { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { INQUIRY_CHANNELS, InquiryChannel } from "@/data/loud-silence";

interface InquiryRoutingGridProps {
  heading?: string;
  subheading?: string;
}

export function InquiryRoutingGrid({
  heading = "WORK WITH LOUD SILENCE",
  subheading = "Select a lane and topic to launch a pre-addressed inquiry directly to management.",
}: InquiryRoutingGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedTopicByCard, setSelectedTopicByCard] = useState<Record<string, string>>({
    booking: INQUIRY_CHANNELS[0]?.options[0] ?? "Concert / Festival",
    demo: INQUIRY_CHANNELS[1]?.options[0] ?? "Beat Pack",
    sponsor: INQUIRY_CHANNELS[2]?.options[0] ?? "2026 Live Stage Run",
  });

  const buildMailto = (channel: InquiryChannel) => {
    const topic = selectedTopicByCard[channel.id] || channel.options[0] || channel.title;
    const subject = encodeURIComponent(`[Loud Silence] ${channel.title} — ${topic}`);
    const body = encodeURIComponent(
      `Hi Loud Silence Management,\n\nInquiry Lane: ${channel.title}\nTopic: ${topic}\n\nDetails / Dates / Links:\n`
    );
    return `mailto:${channel.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative mx-auto w-full max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="mb-14 flex flex-col gap-4 border-b border-[var(--theme-border)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--theme-accent)]">
            Direct Routing · 080
          </span>
          <h2 className="mt-3 font-[var(--font-display)] text-[clamp(32px,5vw,68px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            {heading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--theme-muted)]">
          {subheading}
        </p>
      </div>

      {/* Editorial hairline-divided 3-column grid */}
      <div className="grid grid-cols-1 border-b border-[var(--theme-border)] md:grid-cols-3">
        {INQUIRY_CHANNELS.map((channel, idx) => {
          const isDimmed = hoveredId !== null && hoveredId !== channel.id;
          const isActive = hoveredId === channel.id;
          const activeTopic = selectedTopicByCard[channel.id] || channel.options[0];

          return (
            <div
              key={channel.id}
              onMouseEnter={() => setHoveredId(channel.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                opacity: isDimmed ? 0.35 : 1,
                transition: "opacity 450ms var(--ease-ui)",
              }}
              className="group relative flex flex-col justify-between border-t border-[var(--theme-border)] py-10 md:border-t-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-muted)]">
                  <span>0{idx + 1} · {channel.code}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--theme-accent)]">
                    <Clock className="h-3 w-3" />
                    {channel.responseSla}
                  </span>
                </div>

                <h3 className="mt-6 font-[var(--font-display)] text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
                  {channel.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-accent)]">
                  {channel.subtitle}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[var(--theme-muted)]">
                  {channel.description}
                </p>

                {/* Minimalist topic pills */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {channel.options.map((opt) => {
                    const selected = activeTopic === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedTopicByCard((prev) => ({ ...prev, [channel.id]: opt }))
                        }
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          selected
                            ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] text-[#0b0a0f] font-semibold"
                            : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-fg)]/45 hover:text-[var(--theme-fg)]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href={buildMailto(channel)}
                data-cursor="EMAIL"
                className="mt-10 flex items-center justify-between border-t border-[var(--theme-border)] pt-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--theme-fg)] transition-colors hover:text-[var(--theme-accent)]"
              >
                <span>{channel.ctaLabel}</span>
                <span
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--theme-border)] transition-all duration-[350ms] ease-out group-hover:border-[var(--theme-accent)] group-hover:bg-[var(--theme-accent)] group-hover:text-[#0b0a0f]"
                >
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-[350ms] ease-out"
                    style={{
                      transform: isActive
                        ? "translate(1.5px, -1.5px) scale(1.1)"
                        : "translate(0, 0) scale(1)",
                    }}
                  />
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
