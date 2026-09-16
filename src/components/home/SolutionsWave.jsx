import { motion, useReducedMotion } from "framer-motion";

// Layered dotted wave curves — depth via different heights, opacities, and
// dash densities. All flow in the same direction/speed as the original.
const WAVES = [
  { y: 152, amp: 16, dash: "1.5 5",  op: 0.50, color: "hsl(var(--aurora-cyan))" },
  { y: 132, amp: 20, dash: "1.5 6",  op: 0.34, color: "hsl(var(--aurora-cyan))" },
  { y: 112, amp: 14, dash: "1 7",    op: 0.22, color: "hsl(var(--aurora-blue))" },
  { y: 92,  amp: 22, dash: "1 8",    op: 0.16, color: "hsl(var(--aurora-blue))" },
  { y: 72,  amp: 12, dash: "1 9",    op: 0.10, color: "hsl(var(--aurora-cyan))" },
];

// Seeded particle field — denser and brighter toward the bottom-left, fading
// to sparse/near-transparent toward the top-right. Duplicated at +1200 so the
// leftward flow loops seamlessly.
const PARTICLES = (() => {
  const dots = [];
  let seed = 1337;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let i = 0; i < 80; i++) {
    const x = Math.pow(rnd(), 1.7) * 1200;          // bias left
    const y = 180 - Math.pow(rnd(), 1.7) * 170;     // bias bottom
    const xF = x / 1200;
    const yF = y / 180;
    const opacity = Math.max(0.04, Math.pow(1 - xF, 1.5) * Math.pow(yF, 0.7) * 0.9);
    const r = 0.7 + rnd() * 1.5;
    const fill = rnd() > 0.5 ? "hsl(var(--aurora-cyan))" : "hsl(var(--aurora-blue))";
    dots.push({ x, y, opacity, r, fill });
  }
  return dots;
})();

export default function SolutionsWave() {
  const reduce = useReducedMotion();
  const all = PARTICLES.concat(PARTICLES.map((p) => ({ ...p, x: p.x + 1200 })));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40" aria-hidden="true">
      <svg className="absolute bottom-0 h-full w-full" viewBox="0 0 1200 180" preserveAspectRatio="none">
        {/* Layered dotted wave curves */}
        {WAVES.map((w, i) => (
          <motion.path
            key={i}
            d={`M0 ${w.y} Q 150 ${w.y - w.amp} 300 ${w.y} T 600 ${w.y} T 900 ${w.y} T 1200 ${w.y}`}
            fill="none"
            stroke={w.color}
            strokeWidth="2"
            strokeDasharray={w.dash}
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={reduce ? { opacity: w.op } : { opacity: w.op, strokeDashoffset: [0, -48] }}
            transition={
              reduce
                ? { duration: 0.3 }
                : { opacity: { duration: 0.6 }, strokeDashoffset: { duration: 3, repeat: Infinity, ease: "linear" } }
            }
          />
        ))}

        {/* Particle field — dense bottom-left, fading to sparse top-right */}
        <motion.g
          animate={reduce ? {} : { x: [0, -1200] }}
          transition={reduce ? {} : { duration: 12, repeat: Infinity, ease: "linear" }}
        >
          {all.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.fill} opacity={p.opacity} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}