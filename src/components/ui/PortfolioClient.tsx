"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsapRegistered } from "@/lib/animations";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Engineering } from "@/components/sections/Engineering";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

const PortfolioScene = dynamic(
  () => import("@/components/scene/PortfolioScene"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#080808]"
      />
    ),
  }
);

export function PortfolioClient() {
  const rootRef = useRef<HTMLDivElement>(null);

  useScrollProgress();

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const groups = gsap.utils.toArray<HTMLElement>(".reveal-stagger");
      groups.forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[];
        if (!children.length) return;

        gsap.from(children, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#080808] text-[#F5F5F5]">
      {/* Persistent 3D Lotus Environment across the entire portfolio */}
      <PortfolioScene />

      {/* Minimal Fixed Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main id="main-content" className="relative z-10">
        <Hero />
        {/* Stage C begins cleanly inside the translucent rotating lotus */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-transparent to-[#080808]/25"
          />
          <Projects />
          <Engineering />
          <TechStack />
          <About />
          <Experience />
          <Contact />
        </div>
      </main>
    </div>
  );
}
