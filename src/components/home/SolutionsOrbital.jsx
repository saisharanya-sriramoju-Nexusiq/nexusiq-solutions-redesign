import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, Pause, Play,
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users,
} from "lucide-react";
import { EASE } from "@/lib/homeMotion";

// 8 solutions arranged clockwise from top; AI Transformation is the featured
// card at the 12 o'clock position (active by default).
const SOLUTIONS = [
  { label: "AI Transformation", tagline: "From vision to real business impact.", href: "/solutions/ai-transformation", icon: Brain },
  { label: "Generative AI", tagline: "Create. Innovate. Scale.", href: "/solutions/generative-ai", icon: Sparkles },
  { label: "Agentic AI", tagline: "Autonomous agents for real impact.", href: "/solutions/agentic-ai", icon: Bot },
  { label: "Intelligent Automation", tagline: "Automate. Optimize. Scale.", href: "/solutions/intelligent-automation", icon: Workflow },
  { label: "Predictive AI and Machine Learning", tagline: "Forecast. Detect. Decide.", href: "/solutions/predictive-ai-ml", icon: LineChart },
  { label: "Computer Vision", tagline: "See more. Do more.", href: "/solutions/computer-vision", icon: Eye },
  { label: "Data and Analytics", tagline: "Turn data into decisions.", href: "/solutions/data-analytics", icon: Database },
  { label: "AI Workforce Transformation", tagline: "Empower people with AI.", href: "/solutions/ai-workforce-transformation", icon: Users },
];

const STEP_MS = 4000;
const ROTATION = 0.9; // seconds per step — "slow orbit rotation"

// Ring distance between two card indices (shortest way around the 8-node ring).
const ringDistance = (a, b, n) => {
  const d = Math.abs(a - b) % n;
  return Math.min(d, n - d);
};
// Focus opacity tiers: active 1.0, nearest 0.5, next ring 0.25, farthest ~0.1.
const tierOpacity = (d) => (d === 0 ? 1 : d === 1 ? 0.5 : d === 2 ? 0.25 : d === 3 ? 0.12 : 0.1);

export default function SolutionsOrbital() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(!reduce);
  const [hovered, setHovered] = useState(null); // hovered card index, or null
  const containerRef = useRef(null);
  const [size, setSize] = useState(520);

  const active = ((step % SOLUTIONS.length) + SOLUTIONS.length) % SOLUTIONS.length;
  // Focused card = hovered card (when hovering) or the top-position card.
  const focus = hovered ?? active;

  // Measure container so the ring radius scales responsively.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setSize(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-rotate, paused on hover or when the toggle is off.
  useEffect(() => {
    if (!autoPlay || hovered !== null) return;
    const id = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(id);
  }, [autoPlay, hovered]);

  const radius = size * 0.32;
  const transition = reduce ? { duration: 0 } : { duration: ROTATION, ease: EASE };

  const prev = () => setStep((s) => s - 1);
  const next = () => setStep((s) => s + 1);
  const goTo = (i) =>
    setStep((s) => {
      const cur = ((s % SOLUTIONS.length) + SOLUTIONS.length) % SOLUTIONS.length;
      let delta = (i - cur + SOLUTIONS.length) % SOLUTIONS.length;
      if (delta > SOLUTIONS.length / 2) delta -= SOLUTIONS.length; // shortest path
      return s + delta;
    });

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        {/* Left navigation arrow */}
        <button
          onClick={prev}
          aria-label="Previous solution"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nexus-border bg-nexus-card/90 text-nexus-subtext backdrop-blur-sm transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Orbital cluster */}
        <div
          ref={containerRef}
          className="relative aspect-square w-full max-w-[520px]"
        >
          {/* Rotating ring of cards */}
          <motion.div className="absolute inset-0" animate={{ rotate: -step * 45 }} transition={transition}>
            {SOLUTIONS.map((s, i) => {
              const angle = i * 45;
              const dist = ringDistance(i, focus, SOLUTIONS.length);
              const isFocus = dist === 0;
              return (
                <div
                  key={s.label}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${angle}deg) translateY(${-radius}px) rotate(${-angle}deg) translate(-50%, -50%)`, zIndex: isFocus ? 10 : 1 }}
                >
                  {/* Counter-rotate so cards stay upright as the ring spins */}
                  <motion.div animate={{ rotate: step * 45 }} transition={transition}>
                    <motion.div
                      animate={{ scale: isFocus ? 1.08 : 1, opacity: tierOpacity(dist) }}
                      transition={{ duration: 0.8, ease: EASE }}
                    >
                      <Link
                        to={s.href}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        className={
                          "group block w-[140px] rounded-2xl border bg-nexus-card/95 p-4 text-center backdrop-blur-sm transition-[box-shadow,border-color] duration-[800ms] ease-out " +
                          (isFocus
                            ? "border-nexus-cyan/70 shadow-[0_0_40px_rgba(31,202,227,0.5),0_0_80px_rgba(31,202,227,0.18)]"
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
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Central globe — "AI" + "NEXUSIQ SOLUTIONS" inside a glowing ring */}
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