import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience and journey"
      className="relative z-10 border-t border-white/[0.06] px-6 py-24 md:px-10 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="06"
          eyebrow="Experience & Journey"
          title="Building Through Practice."
          subtitle="Verified academic focus and project milestones. Structured to easily add internships, hackathons, certifications and open-source contributions."
        />

        <div className="reveal-stagger relative ml-2 border-l border-white/[0.12] pl-8 sm:ml-4 sm:pl-12">
          {PROFILE.timeline.map((entry) => (
            <article
              key={entry.id}
              className="group relative pb-12 last:pb-0"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 border border-[#E52B3A] bg-[#080808] transition-colors duration-300 group-hover:bg-[#E52B3A] sm:-left-[53px]"
              />

              <div className="border border-white/[0.08] bg-[#0a0a0a]/78 p-6 transition-colors duration-300 hover:border-[#B51226]/70 sm:p-7">
                <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                  <span className="text-[#E52B3A]">{entry.type}</span>
                  <span className="text-[#555555]">/</span>
                  <span className="text-[#999999]">{entry.period}</span>
                  {entry.isPlaceholder && (
                    <span className="border border-white/[0.1] px-2 py-0.5 text-[9px] text-[#777777]">
                      Configurable
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-medium tracking-[-0.015em] text-[#F5F5F5] sm:text-2xl">
                  {entry.title}
                </h3>

                <p className="mt-1 font-mono text-xs text-[#999999]">
                  {entry.organization}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A6A6A6]">
                  {entry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
