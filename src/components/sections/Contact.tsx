"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/lib/profile";
import { scrollToSection } from "@/lib/animations";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto link if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative z-10 border-t border-white/[0.08] px-6 pb-12 pt-24 md:px-10 md:pb-16 md:pt-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="reveal-stagger border border-white/[0.1] bg-[#0a0a0a]/82 p-8 sm:p-12 md:p-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#E52B3A]">
              07
            </span>
            <span className="h-px w-10 bg-[#B51226]/70" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#999999] uppercase">
              Contact
            </span>
          </div>

          <h2 className="max-w-3xl font-heading text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl md:text-[58px] md:leading-[1.03]">
            Have Something Worth Building?
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A3A3] md:text-lg">
            Open to interesting engineering opportunities, AI projects and
            collaborations.
          </p>

          {/* Direct Email Action */}
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex items-center gap-2.5 border border-[#B51226] bg-[#B51226] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#E52B3A] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#E52B3A]"
            >
              <Mail size={14} />
              <span>{PROFILE.links.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 border border-white/[0.14] px-5 py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#F5F5F5] uppercase transition-colors hover:border-[#B51226] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#E52B3A]"
            >
              {copied ? <Check size={14} className="text-[#E52B3A]" /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy Email"}</span>
            </button>
          </div>

          {PROFILE.links.emailIsPlaceholder && (
            <p className="mt-3 font-mono text-[10px] text-[#666666]">
              Placeholder contact details — update src/lib/profile.ts before publishing.
            </p>
          )}

          {/* Profile & Resume Links Grid */}
          <div className="mt-12 grid grid-cols-1 gap-px border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-white/[0.08] p-4 transition-colors hover:border-[#B51226]"
            >
              <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#E5E5E5] uppercase">
                <Github size={15} />
                <span>GitHub</span>
              </span>
              <ArrowUpRight
                size={14}
                className="text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E52B3A]"
              />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-white/[0.08] p-4 transition-colors hover:border-[#B51226]"
            >
              <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#E5E5E5] uppercase">
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight
                size={14}
                className="text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E52B3A]"
              />
            </a>

            <a
              href={PROFILE.links.resumePath}
              download="Shourya_Rajput_Resume.pdf"
              className="group flex items-center justify-between border border-white/[0.08] p-4 transition-colors hover:border-[#B51226]"
            >
              <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#E5E5E5] uppercase">
                <Download size={15} />
                <span>Resume PDF</span>
              </span>
              <ArrowUpRight
                size={14}
                className="text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E52B3A]"
              />
            </a>
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#777777] uppercase">
            &copy; 2026 {PROFILE.name} — {PROFILE.brand}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="font-mono text-[10px] tracking-[0.22em] text-[#999999] uppercase transition-colors hover:text-[#E52B3A]"
          >
            Back to top &uarr;
          </button>
        </footer>
      </div>
    </section>
  );
}
