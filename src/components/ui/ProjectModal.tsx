"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/lib/projects";
import { ArchitecturePreview } from "./ArchitecturePreview";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080808]/88 p-4 backdrop-blur-sm sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/[0.12] bg-[#0d0d0d] text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-px w-full bg-[#B51226]" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] p-6 sm:p-8">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em]">
              <span className="text-[#E52B3A]">CASE STUDY {project.number}</span>
              <span className="text-[#555555]">/</span>
              <span className="text-[#999999] uppercase">{project.category}</span>
            </div>
            <h3
              id="case-study-title"
              className="font-heading text-2xl font-medium tracking-[-0.02em] sm:text-3xl md:text-4xl"
            >
              {project.name}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.12] text-[#CCCCCC] transition-colors hover:border-[#E52B3A] hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#E52B3A]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.22em] text-[#E52B3A] uppercase">
                Problem Context
              </p>
              <p className="text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.22em] text-[#E52B3A] uppercase">
                Engineering Approach
              </p>
              <p className="text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="border border-white/[0.08] bg-[#080808]/80 p-5 sm:p-6">
            <ArchitecturePreview nodes={project.architecture} />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#888888] uppercase">
                Key Capabilities
              </p>
              <ul className="space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-[#E52B3A]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#888888] uppercase">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/[0.12] bg-[#141414] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#E0E0E0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] text-[#666666]">
                {project.statusNote}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#B51226] bg-[#B51226] px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#E52B3A]"
            >
              <Github size={14} />
              <span>
                View Repository
                {project.githubIsPlaceholder ? " (Placeholder)" : ""}
              </span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/[0.14] px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#F5F5F5] uppercase transition-colors hover:border-[#B51226]"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] tracking-[0.18em] text-[#999999] uppercase transition-colors hover:text-[#F5F5F5]"
          >
            Close [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
