import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, Pause, Play,
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users,
} from "lucide-react";
import { EASE } from "@/lib/homeMotion";

// Clockwise from top (per spec):
// 0 top: AI Transformation · 45 top-right: Generative AI · 90 right: Agentic AI
// 135 bottom-right: Predictive AI and Machine Learning · 180 bottom: AI Workforce Transformation
// 225 bottom-left: Data and Analytics · 270 left: Computer Vision · 315 top-left: Intelligent Automation
const SOLUTIONS = [
  { label: "AI Transformation", tagline: "From vision to real business impact.", href: "/solutions/ai-transformation", icon: Brain },
  { label: "Generative AI", tagline: "Create. Innovate. Scale.", href: "/solutions/generative-ai", icon: Sparkles },
  { label: "Agentic AI", tagline: "Autonomous agents for real impact.", href: "/solutions/agentic-ai", icon: Bot },
  { label: "Predictive AI and Machine Learning", tagline: "Forecast. Detect. Decide.", href: "/solutions/predictive-ai-ml", icon: LineChart },
  { label: "AI Workforce Transformation", tagline: "Empower people with AI.", href: "/solutions/ai-workforce-transformation", icon: Users },
  { label: "Data and Analytics", tagline: "Turn data into decisions.", href: "/solutions/data-analytics", icon: Database },
  { label: "Computer Vision", tagline: "See more. Do more.", href: "/solutions/computer-vision", icon: Eye },
  { label: "Intelligent Automation", tagline: "Automate. Optimize. Scale.", href: "/solutions/intelligent-automation", icon: Workflow },
];

// Exact geometry — radius chosen so no card bounding box intersects the center
// circle or a neighbor (min neighbor gap ≈ 26px ≥ 24px requirement).
const R = 310;
const CARD_W = 150;
const CARD_H = 148;
const ORBITAL_W = 2 * R + CARD_W;            // 650
const ORBITAL_H = 2 * R + CARD_H;            // 648
const ARROW = 36;
const ARROW_GAP = 12;
const DESIGN_W = ORBITAL_W + 2 * (ARROW + ARROW_GAP); // 746
const DESIGN_H = ORBITAL_H;
const ORBITAL_LEFT = ARROW + ARROW_GAP;      // 48
const ORBITAL_CX = ORBITAL_LEFT + ORBITAL_W / 2; // 373
const ORBITAL_CY = DESIGN_H / 2;             // 324

const STEP_MS = 4000;
const ROTATION = 0.9;

export default function SolutionsOrbital() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(!reduce);
  const [hoverPaused, setHoverPaused] = useState(false);
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(1);

  const active = ((step % SOLUTIONS.length) + SOLUTIONS.length) % SOLUTIONS.length;

  // Scale the fixed-size design to fit the available column width (responsive).
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / DESIGN_W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || hoverPaused) return;
    const id = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(id);
  }, [autoPlay, hoverPaused]);

  const transition = reduce ? { duration: 0 } : { duration: ROTATION, ease: EASE };
  const prev = () => setStep((s) => s - 1);
  const next = () => setStep((s) => s + 1);
  const goTo = (i) =>
    setStep((s) => {
      const cur = ((s % SOLUTIONS.length) + SOLUTIONS.length) % SOLUTIONS.length;
      let delta = (i - cur + SOLUTIONS.length) % SOLUTIONS.length;
      if (delta > SOLUTIONS.length / 2) delta -= SOLUTIONS.length;
      return s + delta;
    });

  return (
    <div>
      {/* Fixed-size design scaled to fit — exact px positioning preserved */}
      <div ref={wrapperRef} className="relative w-full" style={{ height: DESIGN_H * scale }}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        <div
          className="absolute left-0 top-0"
          style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          {/* Left navigation arrow */}
          <button
            onClick={prev}
            aria-label="Previous solution"
            className="absolute left-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-nexus-border bg-nexus-card/90 text-nexus-subtext backdrop-blur-sm transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right navigation arrow */}
          <button
            onClick={next}
            aria-label="Next solution"
            className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-nexus-border bg-nexus-card/90 text-nexus-subtext backdrop-blur-sm transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Rotating ring — each card placed via exact sin/cos of its angle */}
          <motion.div
            className="absolute"
            style={{ left: ORBITAL_LEFT, top: 0, width: ORBITAL_W, height: ORBITAL_H }}
            animate={{ rotate: -step * 45 }}
            transition={transition}
          >
            {SOLUTIONS.map((s, i) => {
              const rad = (i * 45 * Math.PI) / 180;
              const x = ORBITAL_W / 2 + R * Math.sin(rad);
              const y = ORBITAL_H / 2 - R * Math.cos(rad);
              const isActive = i === active;
              return (
                <div key={s.label} className="absolute" style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}>
                  {/* Counter-rotate so cards stay upright as the ring spins */}
                  <motion.div animate={{ rotate: step * 45 }} transition={transition}>
                    <Link
                      to={s.href}
                      style={{ width: CARD_W, height: CARD_H }}
                      className={
                        "group flex flex-col items-center justify-center rounded-2xl border bg-nexus-card/95 p-4 text-center backdrop-blur-sm transition-colors duration-300 " +
                        (isActive
                          ? "border-nexus-cyan/60 shadow-[0_0_36px_rgba(31,202,227,0.28)]"
                          : "border-nexus-border shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] hover:border-nexus-cyan/40")
                      }
                    >
                      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-nexus-cyan/15">
                        <s.icon className="h-4 w-4" strokeWidth={1.75} />
                      </div>
                      <div className="text-sm font-semibold leading-tight text-white">{s.label}</div>
                      <div className="mt-1 text-[11px] leading-tight text-nexus-muted">{s.tagline}</div>
                    </Link>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Central globe — fixed at orbital center, does not rotate */}
          <div className="pointer-events-none absolute z-20" style={{ left: ORBITAL_CX, top: ORBITAL_CY, transform: "translate(-50%, -50%)" }}>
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
      </div>

      {/* Pagination dots + auto-rotate (unchanged) */}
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