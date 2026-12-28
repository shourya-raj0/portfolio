"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { lerp, scrollSceneState } from "@/lib/scrollState";

interface ParticleFieldProps {
  count?: number;
  reducedMotion?: boolean;
}

function createParticleBuffer(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const driftSpeeds = new Float32Array(count);

  const silver = new THREE.Color("#b8b8be");
  const crimson = new THREE.Color("#d82236");

  // Deterministic pseudo-random distribution so renders stay stable
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const radius = 2.0 + Math.pow(rand(), 0.72) * 8.2;
    const theta = rand() * Math.PI * 2;
    const y = (rand() - 0.5) * 6.8;

    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * radius;

    const isAccent = rand() < 0.28;
    const col = isAccent ? crimson : silver;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    driftSpeeds[i] = 0.04 + rand() * 0.09;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return { geometry: geo, speeds: driftSpeeds };
}

/**
 * Restrained atmospheric micro-dust drifting softly around the lotus.
 * Kept minimal in count and opacity so it adds cinematic depth without
 * feeling noisy or gaming-inspired.
 */
export function ParticleField({
  count = 130,
  reducedMotion = false,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const { geometry, speeds } = useMemo(
    () => createParticleBuffer(count),
    [count]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    if (!pointsRef.current) return;
    const delta = Math.min(rawDelta, 0.05);

    if (!reducedMotion) {
      pointsRef.current.rotation.y -= delta * 0.022;
      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + delta * speeds[i];
        if (y > 3.6) y = -3.6;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }

    if (materialRef.current) {
      materialRef.current.opacity = lerp(0.42, 0.2, scrollSceneState.entryProgress);
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={materialRef}
        size={0.036}
        vertexColors
        transparent
        opacity={0.42}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
