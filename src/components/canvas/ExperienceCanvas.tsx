"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Universe } from "./Universe";
import { useQualityStore } from "@/stores/qualityStore";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";

export function ExperienceCanvas() {
  useDevicePerformance();
  const resolvedQuality = useQualityStore((s) => s.resolvedQuality);
  const webglSupported = useQualityStore((s) => s.webglSupported);

  if (!webglSupported || resolvedQuality === "fallback") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[#030305]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(130, 217, 255, 0.08), transparent 45%), radial-gradient(circle at 20% 80%, rgba(129, 117, 250, 0.06), transparent 40%)",
        }}
      />
    );
  }

  const dpr: [number, number] =
    resolvedQuality === "high" ? [1, 2] : resolvedQuality === "medium" ? [1, 1.5] : [1, 1];

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 180 }}
        gl={{ antialias: resolvedQuality !== "low", powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Universe />
          {resolvedQuality === "high" && (
            <EffectComposer>
              <Bloom
                intensity={0.45}
                luminanceThreshold={0.75}
                luminanceSmoothing={0.25}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.2} darkness={0.65} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
