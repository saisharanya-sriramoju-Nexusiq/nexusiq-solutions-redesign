import { motion, useReducedMotion } from "framer-motion";

// 5 overlapping gentle S-curve (ocean-swell) layers, clustered toward the bottom
// of the band. Each curve is rendered as a field of small circular particles
// sampled along its path — not a continuous line.
const LAYERS = [
  { baseY: 150, amp: 16, period: 620, phase: 0.0, baseOp: 1.00 },
  { baseY: 134, amp: 20, period: 540, phase: 1.1, baseOp: 0.85 },
  { baseY: 118, amp: 14, period: 680, phase: 2.2, baseOp: 0.70 },
  { baseY: 102, amp: 22, period: 500, phase: 3.3, baseOp: 0.55 },
  { baseY: 86,  amp: 12, period: 640, phase: 4.4, baseOp: 0.42 },
];

// Particles sampled along each curve. Diagonal fade: bright/dense bottom-left
// (~0.55–0.65) → faint/sparse top-right (~0.05–0.10). ~170 dots total.
const PARTICLES = (() => {
  const out = [];
  let seed = 2024;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  LAYERS.forEach((L) => {
    const N = 34;
    for (let k = 0; k < N; k++) {
      const x = (k / (N - 1)) * 1200;
      const y = L.baseY + L.amp * Math.sin((x / L.period) * Math.PI * 2 + L.phase);
      const xF = x / 1200;           // 0 left → 1 right
      const yF = y / 180;           // 0 top → 1 bottom
      let op = (0.05 + 0.6 * Math.pow(1 - xF, 1.3) * Math.pow(yF, 0.7)) * L.baseOp;
      op = Math.max(0.04, Math.min(0.65, op));
      const r = 1.0 + op * 1.8 + rnd() * 0.4;
      const fill = rnd() > 0.45 ? "hsl(var(--aurora-cyan))" : "hsl(var(--aurora-blue))";
      out.push({ x: x + (rnd() - 0.5) * 3, y: y + (rnd() - 0.5) * 4, r, fill, op });
    }
  });
  return out;
})();

export default function SolutionsWave() {
  const reduce = useReducedMotion();
  // Duplicate at +1200 so the left-to-right drift loops seamlessly.
  const all = PARTICLES.concat(PARTICLES.map((p) => ({ ...p, x: p.x + 1200 })));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40" aria-hidden="true">
      <svg className="absolute bottom-0 h-full w-full" viewBox="0 0 1200 180" preserveAspectRatio="none">
        <motion.g
          animate={reduce ? {} : { x: [-1200, 0] }}
          transition={reduce ? {} : { duration: 12, repeat: Infinity, ease: "linear" }}
        >
          {all.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.fill} opacity={p.op} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}