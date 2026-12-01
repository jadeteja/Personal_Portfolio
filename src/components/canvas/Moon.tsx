"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Moon({ position = [-3.5, 0.2, -82] as [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshStandardMaterial
          color="#8f95a3"
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}
