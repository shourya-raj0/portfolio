import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  return (
    <section
      id="stack"
      aria-label="Technical stack"
      className="relative z-10 border-t border-white/[0.06] px-6 py-24 md:px-10 md:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          eyebrow="Technical Stack"
          title="Tools & Foundations."
          subtitle="Technologies actively used across coursework, experiments and engineering projects."
        />

        <div className="reveal-stagger divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {PROFILE.techStack.map((group) => (
            <div
              key={group.category}
              className="group grid grid-cols-1 gap-4 bg-[#080808]/62 py-6 transition-colors hover:bg-[#0e0e0e]/78 md:grid-cols-12 md:items-center md:gap-8 md:px-4"
            >
              <div className="md:col-span-3">
                <h3 className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#E52B3A]">
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-[#B51226] transition-all duration-300 group-hover:w-7"
                  />
                  <span>{group.category}</span>
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 md:col-span-9">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-white/[0.1] bg-[#0f0f0f]/88 px-3.5 py-2 font-mono text-xs tracking-[0.06em] text-[#EAEAEA] transition-colors duration-200 hover:border-[#B51226]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
