import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Engineering() {
  return (
    <section
      id="engineering"
      aria-label="Engineering approach"
      className="relative z-10 border-t border-white/[0.06] px-6 py-24 md:px-10 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Engineering Approach"
          title="Beyond Building. Understanding Systems."
          subtitle="Disciplined foundations across agent orchestration, retrieval pipelines, APIs, applied ML and reproducible infrastructure."
        />

        <div className="reveal-stagger grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {PROFILE.engineeringAreas.map((area, idx) => (
            <article
              key={area.index}
              className={`group flex flex-col justify-between bg-[#0a0a0a]/82 p-7 transition-colors duration-300 hover:bg-[#101010]/90 sm:p-8 ${
                idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#E52B3A]">
                    {area.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-white/[0.12] transition-colors duration-300 group-hover:bg-[#B51226]"
                  />
                </div>

                <h3 className="font-heading text-xl font-medium tracking-[-0.015em] text-[#F5F5F5] sm:text-2xl">
                  {area.title}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#999999]">
                  {area.summary}
                </p>
              </div>

              <ul
                className={`mt-7 border-t border-white/[0.07] pt-5 ${
                  idx === 4
                    ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    : "space-y-2.5"
                }`}
              >
                {area.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.04em] text-[#C8C8C8]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 bg-[#B51226]"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
