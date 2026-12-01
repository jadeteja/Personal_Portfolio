"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function OrbitalStation({ position = [0, 0.4, -66] as [number, number, number] }) {
  const stationRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (stationRef.current) {
      stationRef.current.rotation.y += delta * 0.1;
      stationRef.current.rotation.z += delta * 0.03;
    }
  });

  return (
    <group ref={stationRef} position={position}>
      {/* Central hub */}
      <mesh>
        <cylinderGeometry args={[0.45, 0.45, 2.4, 24]} />
        <meshStandardMaterial color="#9199AC" metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.12, 16, 64]} />
        <meshStandardMaterial color="#E8EDF5" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Solar arrays */}
      <mesh position={[2.8, 0, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.7]} />
        <meshStandardMaterial color="#1a2942" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-2.8, 0, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.7]} />
        <meshStandardMaterial color="#1a2942" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}
