interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-14 md:mb-20">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#E52B3A]">
          {index}
        </span>
        <span className="h-px w-10 bg-[#B51226]/70" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#999999] uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-heading text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[1.05]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#999999] md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
