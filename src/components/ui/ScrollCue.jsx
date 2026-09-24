import React from "react";

export default function ScrollCue({ text = "Scroll to reveal", className = "" }) {
  return (
    <div className={`relative z-10 flex flex-col items-center justify-center pt-10 pb-16 bg-nexus-bg select-none ${className}`}>
      <div className="flex flex-col items-center gap-3">
        {/* Animated Mouse Body */}
        <div className="relative flex h-10 w-6 items-start justify-center rounded-full border-2 border-nexus-cyan/40 bg-nexus-surface/50 p-1.5 shadow-[0_0_15px_rgba(31,202,227,0.15)] transition-all duration-300 hover:border-nexus-cyan">
          {/* Scroll Wheel Indicator */}
          <div className="h-2 w-1 rounded-full bg-nexus-cyan animate-[bounce_1.5s_infinite]" />
        </div>

        {/* Text Prompt */}
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-nexus-cyan/80 animate-pulse">
          {text}
        </span>

        {/* Downward guiding ray */}
        <div className="h-10 w-[1px] bg-gradient-to-b from-nexus-cyan/50 to-transparent" />
      </div>
    </div>
  );
}
