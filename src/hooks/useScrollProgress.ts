"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsapRegistered } from "@/lib/animations";
import { clamp01, scrollSceneState } from "@/lib/scrollState";

/**
 * Synchronizes GSAP ScrollTrigger scroll progress into the shared mutable
 * `scrollSceneState` ref so the persistent 3D scene stays at 60fps with zero
 * React re-renders during scroll.
 */
export function useScrollProgress(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const heroEl = document.getElementById("hero-transition");

    const ctx = gsap.context(() => {
      // Full-page normalized scroll progress (0 -> 1)
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: prefersReduced ? false : 0.45,
        onUpdate: (self) => {
          scrollSceneState.pageProgress = clamp01(self.progress);
        },
      });

      // Primary Stage A -> Stage B -> Stage C entry transition through the lotus
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: prefersReduced ? false : 0.65,
          onUpdate: (self) => {
            scrollSceneState.entryProgress = clamp01(self.progress);
          },
        });
      }
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      scrollSceneState.pointerX = nx;
      scrollSceneState.pointerY = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      ctx.revert();
    };
  }, []);
}
