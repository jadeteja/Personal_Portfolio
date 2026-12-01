"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperienceStore } from "@/stores/experienceStore";

interface CameraRigProps {
  reducedMotion?: boolean;
}

export function CameraRig({ reducedMotion = false }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const scrollProgress = useExperienceStore((s) => s.scrollProgress);
  const isWarping = useExperienceStore((s) => s.isWarping);
  const targetPos = useRef(new THREE.Vector3(0, 0, 6));

  useFrame((_, delta) => {
    // Map scrollProgress (0 -> 1) along the Z axis from 6 down to -92
    const targetZ = isWarping ? -4 : 6 - scrollProgress * 98;
    const parallaxX = reducedMotion ? 0 : pointer.x * 0.65;
    const parallaxY = reducedMotion ? 0 : pointer.y * 0.4;

    targetPos.current.set(parallaxX, parallaxY, targetZ);
    const damp = reducedMotion ? 1 : Math.min(1, delta * 4.5);
    camera.position.lerp(targetPos.current, damp);
    camera.lookAt(0, 0, targetZ - 14);
  });

  return null;
}
