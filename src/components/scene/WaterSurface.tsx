"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollSceneState, smoothstep } from "@/lib/scrollState";

interface WaterSurfaceProps {
  isMobile: boolean;
  reducedMotion: boolean;
  waterY: number;
}

/**
 * Real-time GLSL dark reflective pond shader placed beneath the floating lotus.
 * Features layered animated waves, concentric ripples around the flower,
 * Fresnel reflection behavior, warm crimson/amber specular glints, and a
 * semi-transparent center window revealing the inverted mirrored lotus below.
 */
export function WaterSurface({
  isMobile,
  reducedMotion,
  waterY,
}: WaterSurfaceProps) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1 },
        uIsMobile: { value: isMobile ? 1.0 : 0.0 },
        uKeyDir: { value: new THREE.Vector3(-0.48, 0.58, 0.65).normalize() },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uIsMobile;
        varying vec3 vLocalPos;
        varying vec3 vWorldPos;

        void main() {
          vec3 pos = position;
          float d = length(pos.xy);
          float ring = sin(d * 5.2 - uTime * 1.05) * 0.008 * exp(-d * 0.35);
          float swell = sin(pos.x * 0.8 + uTime * 0.5) * cos(pos.y * 0.7 - uTime * 0.35) * 0.01;
          pos.z += (ring + swell) * (1.0 - 0.5 * uIsMobile);
          vLocalPos = pos;

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uFade;
        uniform float uIsMobile;
        uniform vec3 uKeyDir;

        varying vec3 vLocalPos;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.5);
          return fract(p.x * p.y);
        }

        float valueNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float waveHeight(vec2 p, float t) {
          float dist = length(p);
          float concentric = sin(dist * 6.2 - t * 1.1) * exp(-dist * 0.34) * 0.036;
          concentric += sin(dist * 11.4 - t * 1.5 + 1.0) * exp(-dist * 0.52) * 0.015;

          float h = concentric;
          h += (valueNoise(p * 0.9 + vec2(t * 0.09, -t * 0.06)) - 0.5) * 0.05;
          h += (valueNoise(p * 2.1 + vec2(-t * 0.14, t * 0.11)) - 0.5) * 0.025;

          if (uIsMobile < 0.5) {
            h += (valueNoise(p * 4.2 + vec2(t * 0.22, t * 0.16)) - 0.5) * 0.014;
            h += (valueNoise(p * 7.8 + vec2(-t * 0.28, -t * 0.2)) - 0.5) * 0.007;
          }
          return h;
        }

        void main() {
          vec2 p = vLocalPos.xy;
          float t = uTime;
          float eps = uIsMobile > 0.5 ? 0.08 : 0.045;

          float hC = waveHeight(p, t);
          float hX = waveHeight(p + vec2(eps, 0.0), t);
          float hZ = waveHeight(p + vec2(0.0, eps), t);

          vec3 N = normalize(vec3(hC - hX, eps * 1.5, hC - hZ));
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 R = reflect(-V, N);

          float NdotV = max(dot(N, V), 0.0);
          float fresnel = 0.04 + 0.96 * pow(1.0 - NdotV, 4.0);

          vec3 deepWater = vec3(0.01, 0.012, 0.017);
          float horizon = smoothstep(-0.08, 0.45, R.y);
          vec3 envCol = mix(vec3(0.065, 0.012, 0.018), vec3(0.014, 0.017, 0.026), horizon);

          float radial = length(p);
          vec3 crimsonRefl = vec3(0.46, 0.032, 0.056) * exp(-radial * radial * 0.19) * 0.72;
          vec3 amberRefl = vec3(0.85, 0.28, 0.06) * exp(-radial * radial * 0.48) * 0.34;

          vec3 Hkey = normalize(uKeyDir + V);
          float specKey = pow(max(dot(N, Hkey), 0.0), 100.0) * 0.8;
          float rippleRing = pow(max(0.0, sin(radial * 6.2 - t * 1.1)), 10.0) * exp(-radial * 0.44) * 0.18;

          vec3 color = mix(deepWater, envCol, clamp(fresnel * 1.15, 0.0, 0.9));
          color += crimsonRefl * (0.45 + 0.55 * fresnel);
          color += amberRefl * (0.42 + 0.58 * fresnel);
          color += vec3(1.0, 0.82, 0.62) * specKey;
          color += vec3(0.92, 0.18, 0.26) * rippleRing;

          float edgeFade = 1.0 - smoothstep(2.6, 5.2, radial);
          color *= edgeFade;

          color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
          color = clamp(color, 0.0, 1.0);
          color = pow(color, vec3(1.0 / 2.2));

          float reflectionWindow = exp(-radial * radial * 0.14);
          float alpha = mix(0.92, 0.52 + fresnel * 0.34, reflectionWindow) * edgeFade * uFade;

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
  }, [isMobile]);

  useEffect(() => {
    materialRef.current = shaderMaterial;
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  useFrame((_, rawDelta) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value += Math.min(rawDelta, 0.05);
    }
    const wFade = 1.0 - smoothstep(0.12, 0.62, scrollSceneState.entryProgress);
    materialRef.current.uniforms.uFade.value = wFade;
  });

  return (
    <mesh
      position={[0, waterY, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      material={shaderMaterial}
      renderOrder={2}
    >
      <planeGeometry
        args={[11, 11, isMobile ? 42 : 76, isMobile ? 42 : 76]}
      />
    </mesh>
  );
}
