"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Mars({ position = [4.2, 0, -50] as [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.07;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.75, 48, 48]} />
        <meshStandardMaterial
          color="#6e3528"
          roughness={0.88}
          metalness={0.08}
          emissive="#2a0f09"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh scale={1.03}>
        <sphereGeometry args={[1.75, 48, 48]} />
        <meshBasicMaterial
          color="#b85a44"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
