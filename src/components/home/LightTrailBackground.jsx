import { motion, useReducedMotion } from "framer-motion";

// Bold, flowing ribbon-like light streaks (gentle S-curves) sweeping
// diagonally across the full section width, plus a scatter of faint glowing
// dots. Purely decorative — sits behind the CTA content, never receives
// pointer events. A central radial scrim keeps the text legible over the
// bright ribbons.

// gradientUnits=userSpaceOnUse so the bright-center/fade-ends mapping spans
// the full horizontal sweep of each ribbon consistently.
const RIBBONS = [
  { d: "M -90 120 C 260 210 500 70 780 210 S 1090 270 1290 175", grad: "lt-cyan", coreW: 7, glowW: 24, haloW: 56, op: 0.95, glowOp: 0.42, haloOp: 0.16 },
  { d: "M -90 365 C 300 255 540 445 820 320 S 1145 405 1290 445", grad: "lt-blue", coreW: 6, glowW: 20, haloW: 50, op: 0.9, glowOp: 0.38, haloOp: 0.14 },
  { d: "M -90 515 C 330 395 560 535 870 305 S 1155 215 1290 160", grad: "lt-cyan", coreW: 5, glowW: 18, haloW: 44, op: 0.82, glowOp: 0.34, haloOp: 0.12 },
];

const DOTS = [
  { cx: 120, cy: 150, r: 1.8, tw: true, dur: 7 },
  { cx: 980, cy: 185, r: 2.1, tw: true, dur: 9 },
  { cx: 540, cy: 95, r: 1.4, tw: false },
  { cx: 770, cy: 425, r: 1.6, tw: true, dur: 8.5 },
  { cx: 300, cy: 385, r: 1.5, tw: false },
  { cx: 1110, cy: 365, r: 1.8, tw: true, dur: 6.5 },
  { cx: 65, cy: 310, r: 1.3, tw: false },
  { cx: 645, cy: 310, r: 2, tw: true, dur: 11 },
  { cx: 430, cy: 250, r: 1.2, tw: false },
  { cx: 880, cy: 110, r: 1.5, tw: true, dur: 9.5 },
];

export default function LightTrailBackground() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="lt-cyan" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0%" stopColor="#20CEE4" stopOpacity="0" />
            <stop offset="42%" stopColor="#20CEE4" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#7EECF7" stopOpacity="1" />
            <stop offset="58%" stopColor="#20CEE4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#20CEE4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lt-blue" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0%" stopColor="#2389E2" stopOpacity="0" />
            <stop offset="42%" stopColor="#2389E2" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#6BB6F0" stopOpacity="1" />
            <stop offset="58%" stopColor="#2389E2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2389E2" stopOpacity="0" />
          </linearGradient>
          {/* soft halo (wide, heavy blur) */}
          <filter id="lt-halo" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          {/* mid glow (medium blur) */}
          <filter id="lt-glow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          {/* core thread (light blur for soft edge) */}
          <filter id="lt-core" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
          <filter id="lt-dot" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          {/* central legibility scrim — darkens behind the text column only */}
          <radialGradient id="lt-scrim" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#030B24" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#030B24" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#030B24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outermost soft halos — widest, faintest, most blurred */}
        <g filter="url(#lt-halo)">
          {RIBBONS.map((r, i) => (
            <path key={`h${i}`} d={r.d} stroke={`url(#${r.grad})`} strokeWidth={r.haloW} strokeLinecap="round" opacity={r.haloOp} />
          ))}
        </g>

        {/* Mid glow halos */}
        <g filter="url(#lt-glow)">
          {RIBBONS.map((r, i) => (
            <path key={`g${i}`} d={r.d} stroke={`url(#${r.grad})`} strokeWidth={r.glowW} strokeLinecap="round" opacity={r.glowOp} />
          ))}
        </g>

        {/* Bright core threads — the visible ribbon line */}
        <g filter="url(#lt-core)">
          {RIBBONS.map((r, i) => (
            <path key={`c${i}`} d={r.d} stroke={`url(#${r.grad})`} strokeWidth={r.coreW} strokeLinecap="round" opacity={r.op} />
          ))}
        </g>

        {/* Scattered glowing dots (secondary) — a few twinkle very slowly */}
        <g>
          {DOTS.map((d, i) => (
            <motion.circle
              key={i}
              cx={d.cx}
              cy={d.cy}
              r={d.r}
              fill="#A7ECF6"
              filter="url(#lt-dot)"
              opacity={0.6}
              animate={d.tw && !reduce ? { opacity: [0.2, 0.7, 0.2] } : undefined}
              transition={
                d.tw && !reduce
                  ? { duration: d.dur, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
            />
          ))}
        </g>

        {/* Central legibility scrim */}
        <ellipse cx="600" cy="300" rx="520" ry="260" fill="url(#lt-scrim)" />
      </svg>
    </div>
  );
}