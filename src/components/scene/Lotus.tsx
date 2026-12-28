"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createPetalRimLineGeometry,
  createSculptedPetalGeometry,
  type PetalShapeOptions,
} from "./lotusGeometry";
import { WaterSurface } from "./WaterSurface";
import { lerp, scrollSceneState, smoothstep } from "@/lib/scrollState";

interface LotusProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

interface TierConfig {
  name: string;
  count: number;
  radius: number;
  yOffset: number;
  phaseOffset: number;
  baseTilt: number; // radians outward from vertical (+Y)
  bloomExpand: number; // additional outward tilt as visitor enters the lotus
  shape: PetalShapeOptions;
}

interface PetalNodeRef {
  pivot: THREE.Group;
  baseTilt: number;
  bloomExpand: number;
}

export function Lotus({ isMobile, reducedMotion }: LotusProps) {
  // Outer group handles scroll position, tilt, and scale.
  const transformGroupRef = useRef<THREE.Group>(null);
  // Inner group handles continuous, independent clockwise rotation.
  const spinGroupRef = useRef<THREE.Group>(null);
  // Architectural ring group gently counter-rotates at whisper speed.
  const haloRingRef = useRef<THREE.Group>(null);

  const petalPivotsRef = useRef<PetalNodeRef[]>([]);
  const smoothedEntryRef = useRef(0);
  const smoothedPageRef = useRef(0);

  const segScale = isMobile ? 0.65 : 1;

  const tiers = useMemo<TierConfig[]>(
    () => [
      {
        name: "inner",
        count: 6,
        radius: 0.42,
        yOffset: 0.08,
        phaseOffset: 0,
        baseTilt: 0.34,
        bloomExpand: 0.48,
        shape: {
          length: 1.52,
          width: 0.88,
          thickness: 0.065,
          cupDepth: 0.22,
          ridgeHeight: 0.045,
          archCurve: 0.14,
          tipCurl: -0.06,
          lengthSegments: Math.round(20 * segScale),
          widthSegments: Math.round(10 * segScale),
        },
      },
      {
        name: "inner-mid",
        count: 8,
        radius: 0.56,
        yOffset: 0.02,
        phaseOffset: Math.PI / 8,
        baseTilt: 0.66,
        bloomExpand: 0.52,
        shape: {
          length: 1.98,
          width: 1.12,
          thickness: 0.068,
          cupDepth: 0.26,
          ridgeHeight: 0.055,
          archCurve: 0.22,
          tipCurl: 0.08,
          lengthSegments: Math.round(22 * segScale),
          widthSegments: Math.round(10 * segScale),
        },
      },
      {
        name: "mid",
        count: 10,
        radius: 0.72,
        yOffset: -0.08,
        phaseOffset: Math.PI / 10 + 0.12,
        baseTilt: 0.98,
        bloomExpand: 0.42,
        shape: {
          length: 2.38,
          width: 1.24,
          thickness: 0.062,
          cupDepth: 0.24,
          ridgeHeight: 0.062,
          archCurve: 0.28,
          tipCurl: 0.18,
          lengthSegments: Math.round(24 * segScale),
          widthSegments: Math.round(10 * segScale),
        },
      },
      {
        name: "outer",
        count: isMobile ? 8 : 12,
        radius: 0.88,
        yOffset: -0.22,
        phaseOffset: 0.28,
        baseTilt: 1.28,
        bloomExpand: 0.28,
        shape: {
          length: 2.66,
          width: 1.32,
          thickness: 0.056,
          cupDepth: 0.2,
          ridgeHeight: 0.066,
          archCurve: 0.34,
          tipCurl: 0.24,
          lengthSegments: Math.round(24 * segScale),
          widthSegments: Math.round(10 * segScale),
        },
      },
    ],
    [isMobile, segScale]
  );

  // Build shared geometries once per tier
  const builtTiers = useMemo(() => {
    return tiers.map((tier) => ({
      tier,
      geometry: createSculptedPetalGeometry(tier.shape),
      rimGeometry: createPetalRimLineGeometry(tier.shape),
    }));
  }, [tiers]);

  // Sculpted materials — black brushed obsidian metal with crimson specular warmth
  const materials = useMemo(() => {
    const outerMetal = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#141416"),
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      reflectivity: 1,
      emissive: new THREE.Color("#2a0409"),
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 1,
      depthWrite: true,
    });

    const innerMetal = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a0c0f"),
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      reflectivity: 1,
      emissive: new THREE.Color("#6b0b18"),
      emissiveIntensity: 0.34,
      transparent: true,
      opacity: 1,
      depthWrite: true,
    });

    const rimLine = new THREE.LineBasicMaterial({
      color: new THREE.Color("#d91e32"),
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    });

    const outerRimLine = new THREE.LineBasicMaterial({
      color: new THREE.Color("#b51226"),
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    const coreBody = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#121214"),
      metalness: 0.96,
      roughness: 0.25,
      clearcoat: 0.7,
      transparent: true,
      opacity: 1,
    });

    const coreGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e52b3a"),
      emissive: new THREE.Color("#e52b3a"),
      emissiveIntensity: 1.5,
      metalness: 0.4,
      roughness: 0.25,
      transparent: true,
      opacity: 0.95,
    });

    const stamenStem = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#3b3b40"),
      metalness: 0.9,
      roughness: 0.28,
      transparent: true,
      opacity: 0.9,
    });

    const haloSteel = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#48484f"),
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });

    const haloCrimson = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#c4192d"),
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });

    return {
      outerMetal,
      innerMetal,
      rimLine,
      outerRimLine,
      coreBody,
      coreGlow,
      stamenStem,
      haloSteel,
      haloCrimson,
    };
  }, []);

  // Precompute stamen transforms
  const stamens = useMemo(() => {
    const count = isMobile ? 14 : 20;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const ringRadius = i % 2 === 0 ? 0.36 : 0.44;
      const height = i % 2 === 0 ? 0.62 : 0.72;
      const tilt = i % 2 === 0 ? 0.32 : 0.48;
      return { angle, ringRadius, height, tilt };
    });
  }, [isMobile]);

  // Precompute concentric core seed nodes
  const seedNodes = useMemo(() => {
    const nodes: { x: number; y: number; z: number }[] = [
      { x: 0, y: 0.36, z: 0 },
    ];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      nodes.push({
        x: Math.cos(a) * 0.16,
        y: 0.33,
        z: Math.sin(a) * 0.16,
      });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.15;
      nodes.push({
        x: Math.cos(a) * 0.28,
        y: 0.27,
        z: Math.sin(a) * 0.28,
      });
    }
    return nodes;
  }, []);

  const materialsRef = useRef<typeof materials>(materials);

  useEffect(() => {
    materialsRef.current = materials;
  }, [materials]);

  // Cleanup GPU resources on unmount
  useEffect(() => {
    return () => {
      builtTiers.forEach(({ geometry, rimGeometry }) => {
        geometry.dispose();
        rimGeometry.dispose();
      });
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [builtTiers, materials]);

  const registerPivot = (
    el: THREE.Group | null,
    baseTilt: number,
    bloomExpand: number
  ) => {
    if (!el) return;
    if (!petalPivotsRef.current.some((item) => item.pivot === el)) {
      petalPivotsRef.current.push({ pivot: el, baseTilt, bloomExpand });
    }
    return () => {
      petalPivotsRef.current = petalPivotsRef.current.filter(
        (item) => item.pivot !== el
      );
    };
  };

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;

    // 1. CONTINUOUS CLOCKWISE ROTATION — strictly independent of scrolling
    if (spinGroupRef.current && !reducedMotion) {
      spinGroupRef.current.rotation.y -= delta * 0.22;
    }

    if (haloRingRef.current && !reducedMotion) {
      haloRingRef.current.rotation.z += delta * 0.045;
    }

    // 2. Smoothly follow scroll progress for cinematic feel
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-delta * 6.5);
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

    // 3. Stage A -> B -> C hybrid transform (scale + center + tilt)
    if (transformGroupRef.current) {
      const heroX = isMobile ? 0 : 1.55;
      const heroY = isMobile ? -0.55 : -0.18;
      const baseScale = isMobile ? 0.68 : 0.96;
      const insideScale = isMobile ? 2.85 : 3.55;

      // Subtle floating breath only in hero, fading smoothly as we enter
      const floatY = reducedMotion
        ? 0
        : Math.sin(elapsed * 0.85) * 0.08 * (1 - entry * 0.7);

      const targetX = lerp(heroX, 0, entry);
      const targetY = lerp(heroY, -0.32, entry) + floatY;
      const targetScale =
        lerp(baseScale, insideScale, Math.pow(entry, 1.08)) +
        Math.sin(page * Math.PI) * 0.25 * entry;

      // Tilt gradually from an angled 3/4 sculptural hero profile toward facing the camera
      const targetTiltX = lerp(isMobile ? 0.56 : 0.42, 1.12, entry);
      const targetTiltZ =
        lerp(-0.08, 0, entry) + scrollSceneState.pointerX * 0.03 * (1 - entry);

      transformGroupRef.current.position.set(targetX, targetY, 0);
      transformGroupRef.current.scale.setScalar(targetScale);
      transformGroupRef.current.rotation.x = targetTiltX;
      transformGroupRef.current.rotation.z = targetTiltZ;
    }

    // 4. Gently bloom petals outward as visitor enters the center
    const pivots = petalPivotsRef.current;
    for (let i = 0; i < pivots.length; i++) {
      const node = pivots[i];
      const breathe = reducedMotion
        ? 0
        : Math.sin(elapsed * 0.7 + i * 0.25) * 0.015;
      node.pivot.rotation.x = node.baseTilt + node.bloomExpand * entry + breathe;
    }

    // 5. Smooth opacity shift so lotus stays unmistakably visible behind content
    //    without hurting foreground text contrast.
    const midSectionDip =
      smoothstep(0.28, 0.52, page) * (1 - smoothstep(0.78, 0.96, page));
    const targetOpacity =
      lerp(1.0, 0.34, smoothstep(0.28, 0.98, smoothedEntryRef.current)) -
      midSectionDip * 0.09;

    const clampedOpacity = Math.max(0.2, Math.min(1, targetOpacity));
    const useDepthWrite = clampedOpacity > 0.78;

    const mats = materialsRef.current;
    mats.outerMetal.opacity = clampedOpacity;
    mats.outerMetal.depthWrite = useDepthWrite;

    mats.innerMetal.opacity = Math.min(1, clampedOpacity * 1.05);
    mats.innerMetal.depthWrite = useDepthWrite;

    mats.innerMetal.emissiveIntensity = lerp(0.32, 0.58, entry);
    mats.outerMetal.emissiveIntensity = lerp(0.2, 0.34, entry);

    mats.rimLine.opacity = lerp(0.56, 0.24, entry) - midSectionDip * 0.05;
    mats.outerRimLine.opacity = lerp(0.36, 0.16, entry);

    mats.coreBody.opacity = Math.max(0.22, clampedOpacity);
    mats.coreGlow.opacity = lerp(0.95, 0.42, entry);
    mats.coreGlow.emissiveIntensity = lerp(1.5, 2.2, entry);
    mats.stamenStem.opacity = lerp(0.9, 0.34, entry);
    mats.haloSteel.opacity = lerp(0.24, 0.14, entry);
    mats.haloCrimson.opacity = lerp(0.42, 0.22, entry);
  });

  return (
    <group ref={transformGroupRef} position={[isMobile ? 0 : 1.55, -0.18, 0]}>
      <group ref={spinGroupRef}>
        {/* Concentric sculpted petal tiers */}
        {builtTiers.map(({ tier, geometry, rimGeometry }, tierIdx) => {
          const isInnerTier = tierIdx <= 1;
          const petalMaterial = isInnerTier
            ? materials.innerMetal
            : materials.outerMetal;
          const edgeMaterial = isInnerTier
            ? materials.rimLine
            : materials.outerRimLine;

          return (
            <group key={tier.name}>
              {Array.from({ length: tier.count }, (_, idx) => {
                const angle =
                  (idx / tier.count) * Math.PI * 2 + tier.phaseOffset;
                return (
                  <group
                    key={`${tier.name}-${idx}`}
                    rotation={[0, angle, 0]}
                    position={[0, tier.yOffset, 0]}
                  >
                    <group
                      position={[0, 0, tier.radius]}
                      ref={(el) =>
                        registerPivot(el, tier.baseTilt, tier.bloomExpand)
                      }
                      rotation={[tier.baseTilt, 0, 0]}
                    >
                      <mesh
                        geometry={geometry}
                        material={petalMaterial}
                        renderOrder={tierIdx}
                      />
                      <lineSegments
                        geometry={rimGeometry}
                        material={edgeMaterial}
                        renderOrder={tierIdx + 5}
                      />
                    </group>
                  </group>
                );
              })}
            </group>
          );
        })}

        {/* Central sculpted receptacle seed-pod */}
        <group position={[0, -0.05, 0]}>
          {/* Dark brushed titanium base dome */}
          <mesh material={materials.coreBody} position={[0, -0.02, 0]}>
            <cylinderGeometry args={[0.38, 0.56, 0.52, 24]} />
          </mesh>
          {/* Upper crown ring */}
          <mesh
            material={materials.coreGlow}
            position={[0, 0.24, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[0.36, 0.018, 12, 48]} />
          </mesh>
          {/* Core crimson seed nodes */}
          {seedNodes.map((pos, idx) => (
            <mesh
              key={`seed-${idx}`}
              material={materials.coreGlow}
              position={[pos.x, pos.y, pos.z]}
            >
              <sphereGeometry args={[idx === 0 ? 0.052 : 0.028, 12, 12]} />
            </mesh>
          ))}
        </group>

        {/* Fine architectural stamen crown */}
        <group position={[0, 0.08, 0]}>
          {stamens.map((s, idx) => (
            <group key={`stamen-${idx}`} rotation={[0, s.angle, 0]}>
              <group position={[0, 0, s.ringRadius]} rotation={[s.tilt, 0, 0]}>
                <mesh
                  material={materials.stamenStem}
                  position={[0, s.height * 0.5, 0]}
                >
                  <cylinderGeometry args={[0.008, 0.014, s.height, 6]} />
                </mesh>
                <mesh
                  material={materials.coreGlow}
                  position={[0, s.height, 0]}
                >
                  <sphereGeometry args={[0.024, 8, 8]} />
                </mesh>
              </group>
            </group>
          ))}
        </group>

        {/* Architectural obsidian pedestal ring underneath */}
        <group
          ref={haloRingRef}
          position={[0, -0.58, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <mesh material={materials.haloSteel}>
            <torusGeometry args={[2.55, 0.009, 8, 96]} />
          </mesh>
          <mesh material={materials.haloCrimson}>
            <torusGeometry args={[2.1, 0.008, 8, 64, Math.PI * 0.65]} />
          </mesh>
          <mesh material={materials.haloCrimson} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[2.1, 0.008, 8, 64, Math.PI * 0.45]} />
          </mesh>
          <mesh material={materials.haloSteel}>
            <torusGeometry args={[1.45, 0.007, 8, 72]} />
          </mesh>
        </group>
      </group>

      {/* Dark reflective water resting beneath the previous metallic lotus */}
      <WaterSurface
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        waterY={-0.6}
      />
    </group>
  );
}
