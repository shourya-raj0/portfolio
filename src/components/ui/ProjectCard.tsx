"use client";

import { ArrowUpRight } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/lib/projects";
import { ArchitecturePreview } from "./ArchitecturePreview";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col border border-white/[0.09] bg-[#0a0a0a]/78 backdrop-blur-[2px] transition-colors duration-300 hover:border-[#B51226]/75">
      {/* Subtle top crimson hairline accent on hover */}
      <div
        aria-hidden="true"
        className="h-px w-full origin-left scale-x-0 bg-[#E52B3A] transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Left: Core Project Story */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#E52B3A]">
                {project.number}
              </span>
              <span className="h-px w-6 bg-white/[0.18]" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#999999] uppercase sm:text-[11px]">
                {project.category}
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] transition-colors duration-200 group-hover:text-white sm:text-3xl">
              {project.name}
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-[15px]">
              {project.description}
            </p>

            {/* Technology Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/[0.1] bg-[#121212]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#CCCCCC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 border border-[#B51226] bg-[#B51226]/12 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#F5F5F5] uppercase transition-colors hover:bg-[#B51226] hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#E52B3A]"
            >
              <span>View Case Study</span>
              <ArrowUpRight size={14} />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#F5F5F5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#E52B3A]"
            >
              <Github size={14} />
              <span>GitHub</span>
              {project.githubIsPlaceholder && (
                <span className="text-[9px] text-[#666666]">(Placeholder)</span>
              )}
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#F5F5F5]"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>

        {/* Right: Architecture Preview & Key Capabilities */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/[0.07] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <ArchitecturePreview nodes={project.architecture} compact />

          <div>
            <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#777777] uppercase">
              Key Features
            </p>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#B8B8B8]"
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
        </div>
      </div>
    </article>
  );
}
