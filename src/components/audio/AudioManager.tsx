"use client";

import { useEffect, useRef } from "react";
import { useAudioStore } from "@/stores/audioStore";

export function AudioManager() {
  const { soundEnabled, volume, setNarrationPlaying } = useAudioStore();
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const narrationRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!soundEnabled) {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.25);
      }
      if (narrationRef.current) {
        narrationRef.current.pause();
        setNarrationPlaying(false);
      }
      return;
    }

    if (!narrationRef.current) {
      const audio = new Audio("/audio/introduction.mp3");
      audio.onplay = () => setNarrationPlaying(true);
      audio.onended = () => setNarrationPlaying(false);
      audio.onpause = () => setNarrationPlaying(false);
      narrationRef.current = audio;
    }

    narrationRef.current.volume = Math.min(1, volume);
    if (!startedRef.current) {
      startedRef.current = true;
      narrationRef.current.play().catch(() => {});
    }

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.value = 0;

      // Audible space pad chord (110Hz + 165Hz + 220Hz)
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = 110;

      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.value = 165;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 320;

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc2.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
      oscRef.current = osc;
    }

    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }

    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(
        volume * 0.12,
        ctxRef.current.currentTime,
        0.4
      );
    }
  }, [soundEnabled, volume, setNarrationPlaying]);

  useEffect(() => {
    const onVisibility = () => {
      if (!ctxRef.current || !gainRef.current) return;
      if (document.hidden) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.2);
      } else if (soundEnabled) {
        gainRef.current.gain.setTargetAtTime(
          volume * 0.25,
          ctxRef.current.currentTime,
          0.3
        );
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [soundEnabled, volume]);

  useEffect(() => {
    return () => {
      narrationRef.current?.pause();
      oscRef.current?.stop();
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  return null;
}
