import { create } from "zustand";
import { QualityLevel } from "@/types";

interface QualityState {
  quality: QualityLevel;
  resolvedQuality: Exclude<QualityLevel, "auto">;
  webglSupported: boolean;
  setQuality: (quality: QualityLevel) => void;
  setResolvedQuality: (resolved: Exclude<QualityLevel, "auto">) => void;
  setWebglSupported: (supported: boolean) => void;
}

export const useQualityStore = create<QualityState>((set) => ({
  quality: "auto",
  resolvedQuality: "high",
  webglSupported: true,
  setQuality: (quality) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("jt_quality", quality);
    }
    set({ quality });
  },
  setResolvedQuality: (resolvedQuality) => set({ resolvedQuality }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
}));
