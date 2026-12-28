"use client";

import { Component, Suspense, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { Lotus } from "./Lotus";
import { ParticleField } from "./ParticleField";
import { SceneFallback } from "./SceneFallback";
import { SceneLighting } from "./SceneLighting";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Fallback renders gracefully without crashing the portfolio UI
  }

  render() {
    if (this.state.hasError) {
      return <SceneFallback />;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function PortfolioScene() {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const supported = detectWebGLSupport();
    // Schedule state update asynchronously outside sync effect body
    const frame = requestAnimationFrame(() => setWebglReady(supported));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (webglReady === false || contextLost) {
    return <SceneFallback />;
  }

  return (
    <SceneErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden bg-[#080808]"
      >
        {webglReady && (
          <Canvas
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            camera={{ fov: isMobile ? 48 : 42, near: 0.1, far: 45, position: [0, 1.25, 8.1] }}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
            }}
            onCreated={({ gl }) => {
              const dom = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              dom.addEventListener("webglcontextlost", onLost, false);
              dom.addEventListener("webglcontextrestored", onRestored, false);
            }}
          >
            <Suspense fallback={null}>
              <SceneLighting />
              <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />
              <Lotus isMobile={isMobile} reducedMotion={reducedMotion} />
              <ParticleField
                count={isMobile ? 55 : 135}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </Canvas>
        )}

        {/* Restrained atmospheric vignette to anchor contrast without obscuring the lotus */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(8,8,8,0.62)_100%)]" />
        {/* Subtle left-side scrim in hero for crisp headline legibility */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#080808]/80 via-[#080808]/25 to-transparent md:w-[58%]" />
      </div>
    </SceneErrorBoundary>
  );
}
