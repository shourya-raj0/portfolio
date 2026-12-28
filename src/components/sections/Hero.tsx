"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, Download } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/lib/profile";
import { ensureGsapRegistered, scrollToSection } from "@/lib/animations";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";

export function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageCaptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        // Restrained initial editorial entrance
        gsap.from(".hero-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Smooth fade/lift of hero text as the visitor enters the lotus (Stage B)
        if (contentRef.current && wrapperRef.current) {
          gsap.to(contentRef.current, {
            opacity: 0,
            y: -48,
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top top",
              end: "58% top",
              scrub: 0.4,
            },
          });
        }

        // Whisper-quiet threshold label during entry
        if (stageCaptionRef.current && wrapperRef.current) {
          gsap.fromTo(
            stageCaptionRef.current,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: "34% top",
                end: "55% top",
                scrub: 0.4,
              },
            }
          );
          gsap.to(stageCaptionRef.current, {
            opacity: 0,
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "72% top",
              end: "95% top",
              scrub: 0.4,
            },
          });
        }
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={wrapperRef}
      aria-label="Introduction"
      className="relative"
    >
      {/* Extended scroll runway powers the continuous Stage A -> B -> C entry into the 3D lotus */}
      <div id="hero-transition" className="relative h-[175vh] md:h-[195vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-6 pb-10 pt-24 md:px-10 md:pb-12 md:pt-28 lg:px-12">
          {/* Main Hero Editorial Block */}
          <div
            ref={contentRef}
            className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col"
          >
            <div className="max-w-2xl">
              {/* Name & Discipline Tags */}
              <div className="hero-reveal mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="h-px w-8 bg-[#E52B3A]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium tracking-[0.26em] text-[#F5F5F5]">
                  {PROFILE.name}
                </span>
              </div>

              <div className="hero-reveal mb-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] tracking-[0.22em] text-[#999999] sm:text-[11px]">
                {PROFILE.roleTags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-3">
                    <span>{tag}</span>
                    {idx < PROFILE.roleTags.length - 1 && (
                      <span className="text-[#B51226]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* Oversized Headline */}
              <h1 className="hero-reveal font-heading text-[clamp(2.35rem,6vw,5.15rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#F5F5F5]">
                I BUILD SYSTEMS THAT{" "}
                <span className="text-[#E52B3A]">THINK</span>, REASON &amp; ACT.
              </h1>

              {/* Concise Supporting Copy */}
              <p className="hero-reveal mt-6 max-w-lg text-[15px] leading-relaxed text-[#A6A6A6] sm:text-base md:text-[17px]">
                {PROFILE.heroSubtext}
              </p>

              {/* Primary CTAs */}
              <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("work")}
                  className="group inline-flex items-center gap-2.5 border border-[#B51226] bg-[#B51226] px-5 py-3 font-mono text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors duration-200 hover:bg-[#E52B3A] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#E52B3A]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </button>

                <a
                  href={PROFILE.links.resumePath}
                  download="Shourya_Rajput_Resume.pdf"
                  className="inline-flex items-center gap-2 border border-white/[0.16] bg-[#080808]/60 px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-[#F5F5F5] uppercase transition-colors duration-200 hover:border-[#B51226] hover:bg-[#101010]/85 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#E52B3A]"
                >
                  <Download size={13} />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Secondary Social Links */}
              <div className="hero-reveal mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#999999] uppercase transition-colors hover:text-[#F5F5F5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#E52B3A]"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#999999] uppercase transition-colors hover:text-[#F5F5F5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#E52B3A]"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Stage B subtle center threshold caption while entering the lotus */}
          <div
            ref={stageCaptionRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center opacity-0"
          >
            <p className="font-mono text-[10px] tracking-[0.34em] text-[#E52B3A] uppercase">
              Entering Architecture
            </p>
            <p className="mt-2 font-heading text-xl font-medium tracking-[-0.02em] text-[#F5F5F5]/90 sm:text-2xl">
              Inside the Systems
            </p>
          </div>

          {/* Bottom Scroll Indicator Row */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between">
            <ScrollIndicator />
            <p className="hidden font-mono text-[10px] tracking-[0.22em] text-[#666666] uppercase sm:block">
              01 / 07 — CRIMSON
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
