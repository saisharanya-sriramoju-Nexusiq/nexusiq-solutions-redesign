import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import useTheme from "@/lib/useTheme";
import usePalette, { PALETTES } from "@/lib/usePalette";

// Light-theme only: choose between logo-based colour combinations.
export default function PalettePicker({ className = "" }) {
  const { theme } = useTheme();
  const { palette, choose } = usePalette();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (theme === "dark") return null;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choose colour combination"
        aria-haspopup="true"
        aria-expanded={open}
        title="Colour combinations"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-nexus-subtext transition-colors hover:bg-nexus-surface hover:text-nexus-blue"
      >
        <Palette className="h-[18px] w-[18px]" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-[70] mt-2 max-h-[70vh] w-56 overflow-y-auto rounded-xl border border-nexus-border bg-nexus-card p-2 shadow-xl"
        >
          <p className="px-2 pb-1 pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-nexus-muted">
            Colour combination
          </p>
          {PALETTES.map((p) => {
            const active = palette === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => { choose(p.id); setOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-nexus-text transition-colors hover:bg-nexus-surface ${active ? "bg-nexus-surface font-semibold" : ""}`}
              >
                <span className="flex -space-x-1">
                  {p.swatch.map((c, i) => (
                    <span key={i} className="h-4 w-4 rounded-full border border-black/15" style={{ backgroundColor: c }} />
                  ))}
                </span>
                <span className="flex-1">{p.label}</span>
                {active && <span aria-hidden="true" className="text-nexus-blue">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
