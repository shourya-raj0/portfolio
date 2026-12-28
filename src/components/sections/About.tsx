import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-label="About"
      className="relative z-10 border-t border-white/[0.06] px-6 py-24 md:px-10 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          eyebrow="About"
          title={PROFILE.about.heading}
        />

        <div className="reveal-stagger grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative */}
          <div className="space-y-5 lg:col-span-7">
            {PROFILE.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`leading-relaxed ${
                  idx === 0
                    ? "text-lg text-[#EDEDED] sm:text-xl"
                    : "text-[15px] text-[#A3A3A3] sm:text-base"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-6 pt-6">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-white/[0.2] pb-1 font-mono text-[11px] tracking-[0.2em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E52B3A] hover:text-[#E52B3A]"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-white/[0.2] pb-1 font-mono text-[11px] tracking-[0.2em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E52B3A] hover:text-[#E52B3A]"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Structured Specs */}
          <div className="divide-y divide-white/[0.08] border border-white/[0.09] bg-[#0a0a0a]/80 lg:col-span-5">
            {PROFILE.about.details.map((detail) => (
              <div key={detail.label} className="p-6">
                <p className="mb-2 font-mono text-[10px] tracking-[0.24em] text-[#E52B3A]">
                  {detail.label}
                </p>
                <p className="text-sm leading-relaxed text-[#E5E5E5] sm:text-[15px]">
                  {detail.value}
                </p>
                {"note" in detail && detail.note && (
                  <p className="mt-1.5 font-mono text-[10px] text-[#666666]">
                    {detail.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
