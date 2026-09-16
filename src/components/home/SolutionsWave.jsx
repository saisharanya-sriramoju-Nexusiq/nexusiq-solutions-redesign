import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Dense particle-field wave: 5 overlapping S-curve layers of glowing dots,
// ~167 particles, bright/dense at the bottom fading to faint/sparse at the top,
// with a slow seamless left-to-right drift.

const VB_W = 1800;
const VB_H = 140;
const WL = 400; // shared wavelength → seamless drift by exactly one period

// Layers top → bottom; lower layers are denser (more dots per wavelength).
// dots per layer = 4.5 * N (VB_W spans 4.5 wavelengths), so N must be even.
const LAYERS = [
  { baseY: 64, amp: 12, phase: 3.4, r: 1.3, N: 6 },   // 27 dots
  { baseY: 78, amp: 16, phase: 2.3, r: 1.4, N: 6 },   // 27 dots
  { baseY: 92, amp: 20, phase: 1.1, r: 1.5, N: 8 },   // 36 dots
  { baseY: 106, amp: 16, phase: 0.6, r: 1.6, N: 8 },  // 36 dots
  { baseY: 120, amp: 12, phase: 0.0, r: 1.7, N: 10 }, // 45 dots
];
// total ≈ 171 particles

export default function SolutionsWave() {
  const reduce = useReducedMotion();

  const dots = useMemo(() => {
    const out = [];
    LAYERS.forEach((L, li) => {
      const step = WL / L.N;
      const count = Math.round((VB_W / WL) * L.N); // 4.5 * N
      for (let k = 0; k < count; k++) {
        const x = k * step;
        const y = L.baseY + L.amp * Math.sin((2 * Math.PI * x) / WL + L.phase);
        // vertical opacity gradient: bottom bright (~0.6), top faint (~0.06)
        const yNorm = Math.max(0, Math.min(1, (y - 50) / 82));
        const op = 0.06 + 0.54 * yNorm;
        // deep blue at the top → bright cyan at the bottom
        const fill = yNorm > 0.5 ? "hsl(var(--aurora-cyan))" : "hsl(var(--aurora-glow-core))";
        out.push({ x, y, r: L.r, op, fill, key: `${li}-${k}` });
      }
    });
    return out;
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[140px] overflow-hidden" aria-hidden="true">
      <motion.svg
        width={VB_W}
        height={VB_H}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="absolute bottom-0"
        style={{ left: 0 }}
        animate={reduce ? {} : { x: [-WL, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {dots.map((d) => (
          <circle key={d.key} cx={d.x} cy={d.y} r={d.r} fill={d.fill} opacity={d.op} />
        ))}
      </motion.svg>
    </div>
  );
}