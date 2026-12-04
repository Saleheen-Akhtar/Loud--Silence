"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Global Sound Toggle with 4 animated EQ bars (.jj-sound-bar)
 * and a Web Audio API ambient harmonic pad routed through a BiquadFilterNode (bandpass).
 */
export function SoundToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    return () => {
      oscRefs.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // ignore
        }
      });
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = async () => {
    if (!playing) {
      try {
        if (!ctxRef.current) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const gain = ctx.createGain();
          gain.gain.value = 0.0001;

          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.value = 260;
          filter.Q.value = 1.4;

          filter.connect(gain);
          gain.connect(ctx.destination);

          // Deep 080 harmonic drone (D2 + A2)
          const freqs = [73.42, 110.0];
          const oscs = freqs.map((f, idx) => {
            const osc = ctx.createOscillator();
            osc.type = idx === 0 ? "triangle" : "sine";
            osc.frequency.value = f;
            osc.connect(filter);
            osc.start();
            return osc;
          });

          ctxRef.current = ctx;
          gainRef.current = gain;
          oscRefs.current = oscs;
        }

        if (ctxRef.current.state === "suspended") {
          await ctxRef.current.resume();
        }

        if (gainRef.current && ctxRef.current) {
          gainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
          gainRef.current.gain.exponentialRampToValueAtTime(
            0.045,
            ctxRef.current.currentTime + 0.45
          );
        }

        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          ctxRef.current.currentTime + 0.3
        );
      }
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={playing}
      aria-label={playing ? "Mute ambient sound" : "Enable ambient sound"}
      data-cursor={playing ? "MUTE" : "SOUND"}
      className="fixed bottom-5 left-5 z-[80] md:bottom-7 md:left-10 inline-flex items-center gap-2.5 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3.5 py-2 backdrop-blur-md text-[var(--theme-fg)] transition-colors hover:border-[var(--theme-fg)]/40"
    >
      <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
        <span className="jj-sound-bar w-[2px] rounded-full bg-current" />
        <span className="jj-sound-bar w-[2px] rounded-full bg-current" />
        <span className="jj-sound-bar w-[2px] rounded-full bg-current" />
        <span className="jj-sound-bar w-[2px] rounded-full bg-current" />
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
        {playing ? "Sound On" : "Sound Off"}
      </span>
    </button>
  );
}
