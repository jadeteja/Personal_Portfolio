"use client";

import { useEffect } from "react";
import { useQualityStore } from "@/stores/qualityStore";

export function useDevicePerformance() {
  const { quality, setResolvedQuality, setWebglSupported } = useQualityStore();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");

    if (!gl) {
      setWebglSupported(false);
      setResolvedQuality("fallback");
      return;
    }

    setWebglSupported(true);

    if (quality !== "auto") {
      setResolvedQuality(quality);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;

    if (isMobile || cores <= 2 || memory <= 2) {
      setResolvedQuality("low");
    } else if (cores <= 4 || memory <= 4) {
      setResolvedQuality("medium");
    } else {
      setResolvedQuality("high");
    }
  }, [quality, setResolvedQuality, setWebglSupported]);
}
