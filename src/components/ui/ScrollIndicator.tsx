"use client";

import { scrollToSection } from "@/lib/animations";

export function ScrollIndicator() {
  return (
    <button
      type="button"
      onClick={() => scrollToSection("work")}
      className="group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-[#999999] transition-colors hover:text-[#F5F5F5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#E52B3A]"
      aria-label="Scroll to selected work"
    >
      <span className="relative h-9 w-px overflow-hidden bg-white/[0.18]">
        <span className="absolute inset-x-0 top-0 h-4 bg-[#E52B3A] animate-[scrollCue_2.2s_ease-in-out_infinite]" />
      </span>
      <span className="uppercase">Scroll to enter</span>
    </button>
  );
}
