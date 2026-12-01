"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Earth({ position = [3.5, -0.5, -18] as [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshStandardMaterial
          color="#16324f"
          roughness={0.65}
          metalness={0.15}
          emissive="#09192b"
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* Atmospheric rim */}
      <mesh scale={1.045}>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshBasicMaterial
          color="#82D9FF"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
