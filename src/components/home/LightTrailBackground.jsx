import { motion, useReducedMotion } from "framer-motion";

// Flowing ribbon-like light streaks (gentle S-curves) + a scatter of faint
// glowing dots. Purely decorative — sits behind the CTA content, never
// receives pointer events. Static/ambient; a few dots twinkle very slowly.
const STREAKS = [
  { d: "M -60 205 C 240 110 470 330 720 225 S 1060 185 1260 270", grad: "g1", op: 0.6, w: 3 },
  { d: "M -60 375 C 300 285 520 450 820 330 S 1120 395 1260 315", grad: "g2", op: 0.5, w: 3 },
  { d: "M -60 115 C 360 215 620 75 920 195 S 1160 135 1260 215", grad: "g1", op: 0.42, w: 2.5 },
  { d: "M -60 300 C 320 380 560 240 860 360 S 1130 300 1260 360", grad: "g2", op: 0.38, w: 2.5 },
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
          <linearGradient id="lt-g1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#20CEE4" stopOpacity="0" />
            <stop offset="50%" stopColor="#20CEE4" stopOpacity="1" />
            <stop offset="100%" stopColor="#20CEE4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lt-g2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2389E2" stopOpacity="0" />
            <stop offset="50%" stopColor="#2389E2" stopOpacity="1" />
            <stop offset="100%" stopColor="#2389E2" stopOpacity="0" />
          </linearGradient>
          <filter id="lt-blur" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="lt-dot" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        {/* Flowing light ribbons — wide faint halo + bright core, blurred for glow */}
        <g filter="url(#lt-blur)">
          {STREAKS.map((s, i) => (
            <g key={i} opacity={s.op}>
              <path d={s.d} stroke={`url(#lt-${s.grad})`} strokeWidth={s.w * 3.5} strokeLinecap="round" opacity="0.16" />
              <path d={s.d} stroke={`url(#lt-${s.grad})`} strokeWidth={s.w} strokeLinecap="round" />
            </g>
          ))}
        </g>

        {/* Scattered glowing dots — a few twinkle very slowly */}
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
      </svg>
    </div>
  );
}