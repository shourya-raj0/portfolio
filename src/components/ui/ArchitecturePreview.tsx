import { ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/lib/projects";

interface ArchitecturePreviewProps {
  nodes: ArchitectureNode[];
  compact?: boolean;
}

export function ArchitecturePreview({
  nodes,
  compact = false,
}: ArchitecturePreviewProps) {
  return (
    <div className="w-full">
      <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#777777] uppercase">
        System Flow
      </p>
      <div
        className={`flex flex-wrap items-center ${
          compact ? "gap-y-2 gap-x-1.5" : "gap-y-3 gap-x-2"
        }`}
      >
        {nodes.map((node, index) => (
          <div key={node.id} className="flex items-center gap-1.5 sm:gap-2">
            <div
              className={`border px-2.5 py-1.5 transition-colors ${
                node.highlight
                  ? "border-[#B51226]/75 bg-[#B51226]/[0.12] text-[#F5F5F5]"
                  : "border-white/[0.1] bg-[#0d0d0d]/90 text-[#D4D4D4]"
              }`}
            >
              <div className="font-mono text-[10px] font-medium tracking-[0.06em] whitespace-nowrap">
                {node.label}
              </div>
              {node.sublabel && !compact && (
                <div className="mt-0.5 text-[10px] text-[#888888] whitespace-nowrap">
                  {node.sublabel}
                </div>
              )}
            </div>
            {index < nodes.length - 1 && (
              <ArrowRight
                size={12}
                className="shrink-0 text-[#B51226]/80"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
