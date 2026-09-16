import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, Pause, Play,
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users,
} from "lucide-react";

// Ring radius as a percentage of the cluster's own width — scales with the
// cluster, never a fixed pixel value.
const R = 37;
const STEP_MS = 4000;
const EASE = [0.16, 1, 0.3, 1];

// 8 solutions at fixed clock positions (angle in degrees, 0° = right, 90° = down).
const SOLUTIONS = [
  { label: "AI Transformation", tagline: "From vision to real business impact.", href: "/solutions/ai-transformation", icon: Brain, angle: 270 },
  { label: "Generative AI", tagline: "Create. Innovate. Scale.", href: "/solutions/generative-ai", icon: Sparkles, angle: 315 },
  { label: "Agentic AI", tagline: "Autonomous agents for real impact.", href: "/solutions/agentic-ai", icon: Bot, angle: 0 },
  { label: "Predictive AI and Machine Learning", tagline: "Forecast. Detect. Decide.", href: "/solutions/predictive-ai-ml", icon: LineChart, angle: 45 },
  { label: "AI Workforce Transformation", tagline: "Empower people with AI.", href: "/solutions/ai-workforce-transformation", icon: Users, angle: 90 },
  { label: "Data and Analytics", tagline: "Turn data into decisions.", href: "/solutions/data-analytics", icon: Database, angle: 135 },
  { label: "Computer Vision", tagline: "See more. Do more.", href: "/solutions/computer-vision", icon: Eye, angle: 180 },
  { label: "Intelligent Automation", tagline: "Automate. Optimize. Scale.", href: "/solutions/intelligent-automation", icon: Workflow, angle: 225 },
];

const pos = (angle) => {
  const rad = (angle * Math.PI) / 180;
  return { left: 50 + R * Math.cos(rad), top: 50 + R * Math.sin(rad) };
};

export default function SolutionsOrbital() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(!reduce);
  const [hoverPaused, setHoverPaused] = useState(false);

  // Auto-rotate the active highlight; paused on hover or via the toggle.
  useEffect(() => {
    if (!autoPlay || hoverPaused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % SOLUTIONS.length), STEP_MS);
    return () => clearInterval(id);
  }, [autoPlay, hoverPaused]);

  const prev = () => setActive((a) => (a - 1 + SOLUTIONS.length) % SOLUTIONS.length);
  const next = () => setActive((a) => (a + 1) % SOLUTIONS.length);
  const goTo = (i) => setActive(i);

  const cardTransition = reduce ? { duration: 0 } : { duration: 0.6, ease: EASE };

  return (
    <div onMouseEnter={() => setHoverPaused(true)} onMouseLeave={() => setHoverPaused(false)}>
      <div className="flex items-center justify-center gap-3">
        {/* Left navigation arrow */}
        <button
          onClick={prev}
          aria-label="Previous solution"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nexus-border bg-nexus-card/90 text-nexus-subtext backdrop-blur-sm transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Cluster — square, grows to fit its column, no clipping or fixed cap */}
        <div className="relative aspect-square min-w-0 flex-1">
          {/* Radiating lines + nodes (behind cards, covered by center globe & cards at the ends) */}
          <svg className="absolute inset-0 z-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {SOLUTIONS.map((s, i) => {
              const p = pos(s.angle);
              const isActive = i === active;
              return (
                <g key={s.label}>
                  <line
                    x1="50" y1="50" x2={p.left} y2={p.top}
                    stroke="hsl(var(--aurora-cyan))"
                    strokeWidth={isActive ? 0.4 : 0.25}
                    strokeOpacity={isActive ? 0.55 : 0.18}
                  />
                  <circle cx={p.left} cy={p.top} r={isActive ? 1 : 0.7} fill="hsl(var(--aurora-cyan))" fillOpacity={isActive ? 0.7 : 0.3} />
                </g>
              );
            })}
          </svg>

          {/* Cards at fixed positions */}
          {SOLUTIONS.map((s, i) => {
            const p = pos(s.angle);
            const isActive = i === active;
            return (
              <div
                key={s.label}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.left}%`, top: `${p.top}%` }}
              >
                <motion.div
                  animate={{ scale: isActive ? 1.04 : 1, opacity: isActive ? 1 : 0.78 }}
                  transition={cardTransition}
                >
                  <Link
                    to={s.href}
                    className={
                      "group block w-[140px] rounded-2xl border bg-nexus-card/95 p-4 text-center backdrop-blur-sm transition-colors duration-300 " +
                      (isActive
                        ? "border-nexus-cyan/60 shadow-[0_0_36px_rgba(31,202,227,0.28)]"
                        : "border-nexus-border shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] hover:border-nexus-cyan/40")
                    }
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-nexus-cyan/15">
                      <s.icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="text-sm font-semibold leading-tight text-white">{s.label}</div>
                    <div className="mt-1 text-[11px] leading-tight text-nexus-muted">{s.tagline}</div>
                  </Link>
                </motion.div>
              </div>
            );
          })}

          {/* Central globe — "AI" / "NEXUSIQ SOLUTIONS" in a glowing ring */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={reduce ? {} : { scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-[150px] w-[150px] flex-col items-center justify-center rounded-full border border-nexus-cyan/40 bg-nexus-card"
            >
              <div className="absolute inset-0 rounded-full bg-nexus-cyan/15 blur-2xl" />
              <span className="relative font-heading text-2xl font-bold text-white">AI</span>
              <span className="relative mt-1 text-[7px] font-medium tracking-[0.15em] text-nexus-cyan">NEXUSIQ SOLUTIONS</span>
            </motion.div>
          </div>
        </div>

        {/* Right navigation arrow */}
        <button
          onClick={next}
          aria-label="Next solution"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nexus-border bg-nexus-card/90 text-nexus-subtext backdrop-blur-sm transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination dots + auto-rotate control */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {SOLUTIONS.map((s, i) => (
            <button
              key={s.label}
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.label}`}
              className={"h-2 rounded-full transition-all duration-300 " + (i === active ? "w-6 bg-nexus-cyan" : "w-2 bg-nexus-border hover:bg-nexus-muted")}
            />
          ))}
        </div>
        <button
          onClick={() => setAutoPlay((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full border border-nexus-border bg-nexus-card px-3 py-1.5 text-xs font-medium text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
        >
          {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          Auto rotate
        </button>
      </div>
    </div>
  );
}