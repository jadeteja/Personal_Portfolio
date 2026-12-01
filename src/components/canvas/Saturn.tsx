"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Saturn({ position = [-4, 0.5, -34] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0.28, 0, -0.18]}>
      <mesh>
        <sphereGeometry args={[1.85, 48, 48]} />
        <meshStandardMaterial
          color="#8c7f70"
          roughness={0.75}
          metalness={0.1}
        />
      </mesh>
      {/* Planetary rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.35, 3.85, 72]} />
        <meshBasicMaterial
          color="#9199AC"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.55, 2.7, 72]} />
        <meshBasicMaterial
          color="#82D9FF"
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
