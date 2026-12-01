import { create } from "zustand";

interface AudioState {
  soundEnabled: boolean;
  narrationPlaying: boolean;
  narrationPaused: boolean;
  volume: number;
  transcriptOpen: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  setNarrationPlaying: (playing: boolean) => void;
  setNarrationPaused: (paused: boolean) => void;
  setVolume: (volume: number) => void;
  setTranscriptOpen: (open: boolean) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  soundEnabled: false,
  narrationPlaying: false,
  narrationPaused: false,
  volume: 0.7,
  transcriptOpen: false,
  setSoundEnabled: (soundEnabled) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("jt_sound_enabled", String(soundEnabled));
    }
    set({ soundEnabled });
  },
  setNarrationPlaying: (narrationPlaying) => set({ narrationPlaying }),
  setNarrationPaused: (narrationPaused) => set({ narrationPaused }),
  setVolume: (volume) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("jt_audio_volume", String(volume));
    }
    set({ volume });
  },
  setTranscriptOpen: (transcriptOpen) => set({ transcriptOpen }),
}));
