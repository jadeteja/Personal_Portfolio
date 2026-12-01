import { create } from "zustand";
import { SectionId } from "@/types";

interface ExperienceState {
  introCompleted: boolean;
  isWarping: boolean;
  activeSection: SectionId;
  scrollProgress: number;
  resumeMode: boolean;
  terminalOpen: boolean;
  reducedGravity: boolean;
  setIntroCompleted: (completed: boolean) => void;
  setIsWarping: (warping: boolean) => void;
  setActiveSection: (section: SectionId) => void;
  setScrollProgress: (progress: number) => void;
  setResumeMode: (enabled: boolean) => void;
  setTerminalOpen: (open: boolean) => void;
  toggleReducedGravity: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  introCompleted: false,
  isWarping: false,
  activeSection: "hero",
  scrollProgress: 0,
  resumeMode: false,
  terminalOpen: false,
  reducedGravity: false,
  setIntroCompleted: (introCompleted) => set({ introCompleted }),
  setIsWarping: (isWarping) => set({ isWarping }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setResumeMode: (resumeMode) => set({ resumeMode }),
  setTerminalOpen: (terminalOpen) => set({ terminalOpen }),
  toggleReducedGravity: () =>
    set((state) => ({ reducedGravity: !state.reducedGravity })),
}));
