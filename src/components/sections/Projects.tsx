"use client";

import { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 px-6 py-24 md:px-10 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div id="work-heading">
          <SectionHeading
            index="02"
            eyebrow="Selected Work"
            title="Selected Engineering Work."
            subtitle="Systems built to solve real problems."
          />
        </div>

        <div className="reveal-stagger flex flex-col gap-6 md:gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
