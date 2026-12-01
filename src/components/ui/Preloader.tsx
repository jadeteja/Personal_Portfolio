"use client";

import { useEffect, useState } from "react";
import { useExperienceStore } from "@/stores/experienceStore";
import { useAudioStore } from "@/stores/audioStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TERMINAL_MESSAGES = [
  "SYSTEM INITIALIZING...",
  "ESTABLISHING CONNECTION...",
  "CALIBRATING NAVIGATION...",
  "LOADING UNIVERSE...",
  "PREPARING EXPERIENCE...",
];

interface PreloaderProps {
  onEnterWithSound?: () => void;
}

export function Preloader({ onEnterWithSound }: PreloaderProps) {
  const { introCompleted, setIntroCompleted, setIsWarping } = useExperienceStore();
  const setSoundEnabled = useAudioStore((s) => s.setSoundEnabled);
  const reducedMotion = useReducedMotion();

  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const done = sessionStorage.getItem("jt_intro_completed") === "true";
      if (done) {
        setIntroCompleted(true);
        return;
      }
    }

    const start = performance.now();
    const duration = reducedMotion ? 400 : 1800;

    const interval = setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setMsgIndex(Math.min(TERMINAL_MESSAGES.length - 1, Math.floor((pct / 100) * TERMINAL_MESSAGES.length)));

      if (pct >= 100) {
        clearInterval(interval);
        setReady(true);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [reducedMotion, setIntroCompleted]);

  if (introCompleted) return null;

  const completeEntry = (withSound: boolean) => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("jt_intro_completed", "true");
    }
    setSoundEnabled(withSound);
    if (withSound && onEnterWithSound) {
      onEnterWithSound();
    }
    if (!reducedMotion) {
      setIsWarping(true);
      setTimeout(() => {
        setIsWarping(false);
        setIntroCompleted(true);
      }, 650);
    } else {
      setIntroCompleted(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universe Initialization"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] px-6 text-center"
    >
      <button
        type="button"
        onClick={() => completeEntry(false)}
        className="absolute top-6 right-6 font-mono text-xs tracking-widest text-[#9199AC] hover:text-[#82D9FF] transition-colors"
      >
        SKIP INTRO
      </button>

      <div className="max-w-lg w-full flex flex-col items-center gap-8">
        {/* Circular progress */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="rgba(232,237,245,0.1)"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="#82D9FF"
              strokeWidth="2"
              strokeDasharray={276.46}
              strokeDashoffset={276.46 - (276.46 * progress) / 100}
              className="transition-all duration-100"
            />
          </svg>
          <span className="font-mono text-sm text-[#E8EDF5]">{progress}%</span>
        </div>

        {/* Terminal status */}
        <p className="font-mono text-xs tracking-[0.2em] text-[#82D9FF] h-5">
          {TERMINAL_MESSAGES[msgIndex]}
        </p>

        {/* Identity reveal */}
        <div className="space-y-2">
          <div className="font-hud text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#FFFFFF]">
            JT
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.14em] text-[#E8EDF5]">
            JADE TEJA
          </h1>
          <p className="font-mono text-xs tracking-[0.24em] text-[#9199AC] uppercase">
            Engineering Beyond Limits.
          </p>
        </div>

        {/* Entry buttons */}
        {ready && (
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => completeEntry(true)}
              className="px-7 py-3 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-[0.18em] hover:bg-[#82D9FF] transition-colors cursor-pointer"
            >
              ENTER EXPERIENCE
            </button>
            <button
              type="button"
              onClick={() => completeEntry(false)}
              className="px-7 py-3 rounded-full border border-[#E8EDF5]/25 text-[#E8EDF5] font-hud text-xs tracking-[0.18em] hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors cursor-pointer"
            >
              ENTER WITHOUT SOUND
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
