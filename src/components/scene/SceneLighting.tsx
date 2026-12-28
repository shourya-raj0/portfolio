"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type * as THREE from "three";
import { lerp, scrollSceneState } from "@/lib/scrollState";

/**
 * Procedural studio lighting rig built with Drei Lightformers so metallic
 * obsidian petals catch crisp silver-white key highlights and deep crimson
 * reflections without external HDR fetches.
 */
export function SceneLighting() {
  const coreLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    const entry = scrollSceneState.entryProgress;
    // Gently warm up the inner heart glow as the camera enters the lotus
    if (coreLightRef.current) {
      coreLightRef.current.intensity = lerp(3.4, 7.2, entry);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = lerp(2.8, 2.0, entry);
    }
  });

  return (
    <>
      <color attach="background" args={["#080808"]} />
      <fog attach="fog" args={["#080808", 8.5, 22]} />

      <ambientLight intensity={0.22} color="#e8e8ec" />

      {/* Cool architectural key light from upper-left */}
      <directionalLight
        position={[-5.5, 7.5, 5]}
        intensity={2.6}
        color="#f2f2f5"
      />

      {/* Deep crimson rim light carving out petal edges from behind-right */}
      <directionalLight
        ref={rimLightRef}
        position={[6.5, 3.2, -5.5]}
        intensity={2.8}
        color="#c8162c"
      />

      {/* Secondary low crimson bounce light for depth beneath outer petals */}
      <pointLight
        position={[-4.5, -2.5, 2.5]}
        intensity={4.5}
        distance={14}
        decay={2}
        color="#b51226"
      />

      {/* Inner lotus core crimson light */}
      <pointLight
        ref={coreLightRef}
        position={[0, 0.55, 0]}
        intensity={3.4}
        distance={9}
        decay={2}
        color="#e52b3a"
      />

      {/* Top overhead sculptural fill */}
      <pointLight
        position={[0, 5.5, 1.5]}
        intensity={2.2}
        distance={12}
        decay={2}
        color="#ffffff"
      />

      {/* Procedural metallic reflection studio */}
      <Environment resolution={256} frames={1}>
        {/* Crisp cool overhead softbox strip */}
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#f5f5f7"
          position={[-3, 6, 4]}
          rotation={[Math.PI / 3, 0.2, 0]}
          scale={[10, 1.8, 1]}
        />
        {/* Sharp side silver edge strip */}
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#d8d8de"
          position={[6, 2.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[1.4, 8, 1]}
        />
        {/* Deep crimson rim reflector right-rear */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#c9182e"
          position={[4, 1.8, -6]}
          rotation={[0, Math.PI - 0.35, 0]}
          scale={[10, 2.6, 1]}
        />
        {/* Subtle bright red horizon arc reflector left-rear */}
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#e52b3a"
          position={[-5, 0.6, -4]}
          rotation={[0, Math.PI / 3, 0]}
          scale={5}
        />
        {/* Under-bounce subtle dark crimson glow */}
        <Lightformer
          form="circle"
          intensity={1.9}
          color="#8f0d1e"
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
        />
      </Environment>
    </>
  );
}
