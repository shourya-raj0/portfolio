"use client";

/**
 * Graceful non-WebGL architectural fallback visual rendered when WebGL is
 * unavailable or loses context. Preserves the obsidian-and-crimson lotus identity.
 */
export function SceneFallback() {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_48%,rgba(181,18,38,0.16),transparent_48%)]" />
      <div className="absolute left-[68%] top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-55 md:h-[620px] md:w-[620px] h-[360px] w-[360px]">
        <div className="relative h-full w-full animate-[spin_48s_linear_infinite]">
          {outerPetals.map((deg) => (
            <div
              key={`outer-${deg}`}
              className="absolute left-1/2 top-1/2 h-[44%] w-[18%] origin-bottom -translate-x-1/2 -translate-y-full rounded-t-full border border-[#b51226]/35 bg-gradient-to-t from-[#101010] via-[#1a0a0d]/80 to-[#b51226]/10"
              style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }}
            />
          ))}
          {innerPetals.map((deg) => (
            <div
              key={`inner-${deg}`}
              className="absolute left-1/2 top-1/2 h-[30%] w-[15%] origin-bottom -translate-x-1/2 -translate-y-full rounded-t-full border border-[#e52b3a]/40 bg-gradient-to-t from-[#14070a] via-[#1d080c]/75 to-transparent"
              style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }}
            />
          ))}
          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e52b3a]/50 bg-[radial-gradient(circle,rgba(229,43,58,0.55),rgba(18,18,18,0.9)_65%)]" />
        </div>
      </div>
    </div>
  );
}
