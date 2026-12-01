"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const accretionVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const accretionFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);

    // Inner and outer disk bounds
    float innerEdge = smoothstep(0.28, 0.36, dist);
    float outerEdge = 1.0 - smoothstep(0.65, 0.98, dist);
    float mask = innerEdge * outerEdge;

    // Rotational flow
    float spiral = angle + 4.0 / (dist + 0.25) - uTime * 0.65;
    float n1 = noise(vec2(dist * 12.0, spiral * 2.5));
    float n2 = noise(vec2(dist * 24.0 - uTime * 0.3, spiral * 5.0));
    float bands = 0.55 + 0.45 * sin(dist * 32.0 - uTime * 1.2 + n1 * 3.0);

    // Photon ring intensity near inner edge
    float photonRing = exp(-pow((dist - 0.34) * 18.0, 2.0)) * 1.4;

    float brightness = (mask * (0.45 + 0.55 * n1 * n2) * bands + photonRing) * uIntensity;

    // Monochromatic cinematic palette: pure white core, subtle cyan-violet edge
    vec3 coreColor = vec3(0.95, 0.97, 1.0);
    vec3 edgeColor = vec3(0.51, 0.85, 1.0); // #82D9FF
    vec3 col = mix(edgeColor, coreColor, clamp(brightness, 0.0, 1.0));

    float alpha = clamp(mask * 0.88 + photonRing * 0.6, 0.0, 1.0);
    gl_FragColor = vec4(col * brightness, alpha);
  }
`;

interface BlackHoleProps {
  position?: [number, number, number];
  scale?: number;
  simplified?: boolean;
}

export function BlackHole({
  position = [0, 0, -6],
  scale = 1,
  simplified = false,
}: BlackHoleProps) {
  const diskRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: simplified ? 0.45 : 0.58 },
    }),
    [simplified]
  );

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    if (haloRef.current) {
      haloRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Event Horizon */}
      <mesh>
        <sphereGeometry args={[1.45, simplified ? 32 : 64, simplified ? 32 : 64]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Thin Photon Ring */}
      <mesh>
        <ringGeometry args={[1.46, 1.54, simplified ? 48 : 96]} />
        <meshBasicMaterial
          color="#E8EDF5"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Accretion Disk */}
      <mesh ref={diskRef} rotation={[Math.PI * 0.42, 0.12, 0]}>
        <planeGeometry args={[9.5, 9.5, 1, 1]} />
        <shaderMaterial
          vertexShader={accretionVertexShader}
          fragmentShader={accretionFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Gravitational Lensing Upper/Lower Arc */}
      <mesh ref={haloRef} rotation={[0.08, 0, 0]}>
        <torusGeometry args={[1.95, 0.045, 16, simplified ? 48 : 96]} />
        <meshBasicMaterial
          color="#82D9FF"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
