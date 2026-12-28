"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lerp, scrollSceneState, smoothstep } from "@/lib/scrollState";

interface CameraRigProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Scroll-driven camera controller creating the continuous journey from
 * Stage A (outside the lotus in Hero) through Stage B (flying forward as
 * petals part around the viewport) into Stage C (settled inside the lotus).
 */
export function CameraRig({ isMobile, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const smoothedEntryRef = useRef(0);
  const smoothedPageRef = useRef(0);
  const targetPos = useRef(new THREE.Vector3());
  const lookAtVec = useRef(new THREE.Vector3());

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-delta * 5.2);

    smoothedEntryRef.current = lerp(
      smoothedEntryRef.current,
      scrollSceneState.entryProgress,
      lerpFactor
    );
    smoothedPageRef.current = lerp(
      smoothedPageRef.current,
      scrollSceneState.pageProgress,
      lerpFactor
    );

    const entry = smoothstep(0, 1, smoothedEntryRef.current);
    const page = smoothedPageRef.current;

    // Gentle cursor parallax (stronger outside, restrained inside for readability)
    const parallaxStrength = reducedMotion ? 0 : lerp(0.28, 0.1, entry);
    const px = scrollSceneState.pointerX * parallaxStrength;
    const py = -scrollSceneState.pointerY * parallaxStrength * 0.7;

    // Stage A -> Stage B -> Stage C camera flight
    const startZ = isMobile ? 9.6 : 8.1;
    const insideZ = isMobile ? 3.9 : 3.25;
    const startY = isMobile ? 1.55 : 1.25;
    const insideY = isMobile ? 1.1 : 0.78;

    // Very subtle drift as the visitor continues reading through Projects -> Contact
    const deepDriftZ = Math.sin(page * Math.PI * 1.4) * 0.25 * entry;

    targetPos.current.set(
      px,
      lerp(startY, insideY, entry) + py,
      lerp(startZ, insideZ, entry) + deepDriftZ
    );

    camera.position.lerp(targetPos.current, lerpFactor);

    const lookStartX = isMobile ? 0 : 0.25;
    const lookStartY = isMobile ? -0.15 : 0.12;

    lookAtVec.current.set(
      lerp(lookStartX, 0, entry),
      lerp(lookStartY, -0.08, entry),
      lerp(0, -1.6, entry)
    );

    camera.lookAt(lookAtVec.current);
  });

  return null;
}
