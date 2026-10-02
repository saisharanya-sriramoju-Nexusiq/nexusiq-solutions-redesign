// Decorative, text-free ambient layer for the Hero: faint data-flow lines and drifting particles.
// Hidden on mobile and under prefers-reduced-motion to keep the page light.
const LINES = [
  { top: "22%", delay: "0s" },
  { top: "48%", delay: "3s" },
  { top: "74%", delay: "6s" },
];

// [left %, size px, top %, duration s, delay s, horizontal drift px]
const PARTICLES = [
  [6, 3, 82, 16, 0, 24],
  [14, 2, 64, 13, 2, -18],
  [23, 3, 90, 18, 5, 30],
  [31, 2, 70, 14, 1, -24],
  [42, 3, 86, 17, 7, 16],
  [51, 2, 60, 12, 3, -12],
  [58, 3, 92, 19, 9, 28],
  [66, 2, 74, 15, 4, -20],
  [74, 3, 88, 16, 6, 22],
  [81, 2, 66, 13, 8, -16],
  [88, 3, 84, 18, 2, 26],
  [94, 2, 72, 14, 10, -22],
];

export default function HeroDataFlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden opacity-60 md:block">
      {LINES.map((l) => (
        <span key={l.top} className="nx-flow-line absolute left-0 h-px w-full" style={{ top: l.top, animationDelay: l.delay }} />
      ))}
      {PARTICLES.map(([left, size, top, dur, delay, dx]) => (
        <span
          key={`${left}-${top}`}
          className="nx-particle"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, "--d": `${dur}s`, "--delay": `${delay}s`, "--dx": `${dx}px` }}
        />
      ))}
    </div>
  );
}