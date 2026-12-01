"use client";

import { BlackHole } from "./BlackHole";
import { StarField } from "./StarField";
import { Earth } from "./Earth";
import { Saturn } from "./Saturn";
import { Mars } from "./Mars";
import { OrbitalStation } from "./OrbitalStation";
import { Moon } from "./Moon";
import { CameraRig } from "./CameraRig";
import { useExperienceStore } from "@/stores/experienceStore";
import { useQualityStore } from "@/stores/qualityStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Universe() {
  const reducedGravity = useExperienceStore((s) => s.reducedGravity);
  const resolvedQuality = useQualityStore((s) => s.resolvedQuality);
  const reducedMotion = useReducedMotion();

  const starCount =
    resolvedQuality === "high" ? 2000 : resolvedQuality === "medium" ? 1100 : 500;
  const simplified = resolvedQuality === "low";

  return (
    <>
      <color attach="background" args={["#030305"]} />
      <fog attach="fog" args={["#030305", 22, 115]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[10, 8, 12]} intensity={1.35} color="#E8EDF5" />
      <pointLight position={[-8, -4, -20]} intensity={0.7} color="#82D9FF" />

      <CameraRig reducedMotion={reducedMotion} />
      <StarField count={starCount} reducedGravity={reducedGravity} />
      <BlackHole position={[3.6, 0.2, -9]} scale={1.1} simplified={simplified} />
      <Earth position={[3.6, -0.4, -20]} />
      <Saturn position={[-4.0, 0.4, -36]} />
      <Mars position={[4.2, -0.2, -52]} />
      <OrbitalStation position={[0, 0.4, -68]} />
      <Moon position={[-3.4, 0.2, -84]} />
    </>
  );
}
