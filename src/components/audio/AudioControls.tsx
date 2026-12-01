"use client";

import { Volume2, VolumeX, FileText, X } from "lucide-react";
import { useAudioStore } from "@/stores/audioStore";
import { PROFILE } from "@/data/profile";

export function AudioControls() {
  const {
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    transcriptOpen,
    setTranscriptOpen,
  } = useAudioStore();

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 hud-panel rounded-full px-3.5 py-2">
        <button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          aria-label={soundEnabled ? "Mute ambient sound" : "Enable ambient sound"}
          className="text-[#E8EDF5] hover:text-[#82D9FF] transition-colors cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Animated waveform bars */}
        <div className="flex items-end gap-0.5 h-3.5 px-1" aria-hidden="true">
          {[0.4, 0.9, 0.6, 1.0, 0.5].map((h, i) => (
            <span
              key={i}
              className={`w-0.5 rounded-full bg-[#82D9FF] transition-all duration-300 ${
                soundEnabled ? "animate-pulse" : "opacity-30"
              }`}
              style={{
                height: soundEnabled ? `${Math.round(h * 14)}px` : "3px",
                animationDelay: `${i * 120}ms`,
              }}
            />
          ))}
        </div>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Audio volume"
          className="w-14 accent-[#82D9FF] hidden sm:block cursor-pointer"
        />

        <button
          type="button"
          onClick={() => setTranscriptOpen(true)}
          aria-label="Open introduction transcript"
          title="Audio Transcript"
          className="text-[#9199AC] hover:text-[#82D9FF] transition-colors cursor-pointer pl-1 border-l border-[#E8EDF5]/10"
        >
          <FileText className="w-3.5 h-3.5" />
        </button>
      </div>

      {transcriptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Introduction Narration Transcript"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
        >
          <div className="hud-panel-glow max-w-lg w-full rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-hud text-sm tracking-[0.18em] text-[#82D9FF]">
                INTRODUCTION TRANSCRIPT
              </h2>
              <button
                type="button"
                onClick={() => setTranscriptOpen(false)}
                aria-label="Close transcript"
                className="text-[#9199AC] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#E8EDF5]/90">
              {PROFILE.narrationScript}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
