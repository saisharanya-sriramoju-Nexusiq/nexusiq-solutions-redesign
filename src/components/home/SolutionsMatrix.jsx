import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Brain, Sparkles, Bot, Workflow, LineChart, Users, Eye, Database,
} from "lucide-react";
import { useHomeVariants, EASE } from "@/lib/homeMotion";

// 8 solutions arranged clockwise from top around the orbital.
const SOLUTIONS = [
  { label: "AI Transformation", href: "/solutions/ai-transformation", icon: Brain },
  { label: "Generative AI", href: "/solutions/generative-ai", icon: Sparkles },
  { label: "Agentic AI", href: "/solutions/agentic-ai", icon: Bot },
  { label: "Predictive AI and Machine Learning", href: "/solutions/predictive-ai-ml", icon: LineChart },
  { label: "AI Workforce Transformation", href: "/solutions/ai-workforce-transformation", icon: Users },
  { label: "Data and Analytics", href: "/solutions/data-analytics", icon: Database },
  { label: "Computer Vision", href: "/solutions/computer-vision", icon: Eye },
  { label: "Intelligent Automation", href: "/solutions/intelligent-automation", icon: Workflow },
];

// Precompute each node's position on the ring (viewBox 0–100 coordinates).
const RADIUS = 36;
const positioned = SOLUTIONS.map((s, i) => {
  const theta = (i * 45 * Math.PI) / 180; // clockwise from 12 o'clock
  return { ...s, x: 50 + RADIUS * Math.sin(theta), y: 50 - RADIUS * Math.cos(theta) };
});

export default function SolutionsMatrix() {
  const v = useHomeVariants();
  const reduce = useReducedMotion();

  // Nodes fade in (opacity only) so the Tailwind centering transform is never
  // overridden by Framer. Collapses to instant under reduced-motion.
  const nodeFade = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, ease: EASE } } };

  return (
    <section id="solutions" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left column — eyebrow, heading, subtitle, CTA */}
          <motion.div {...v.heading} className="lg:pr-4">
            <div className="data-label mb-4">Practical AI solutions</div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              <span className="headline-gradient">Put AI to work where it matters.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-nexus-muted">
              Find answers buried in documents. Move repetitive workflows forward. Spot patterns in business data. Start with the work you want to improve and build the AI around it.
            </p>
            <Link
              to="/solutions"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10"
            >
              Explore all solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Right column — orbital layout */}
          <motion.div
            {...v.container}
            className="relative mx-auto aspect-square w-full max-w-[540px]"
          >
            {/* Connector lines + dot markers + faint orbit ring */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="hsl(var(--navy-border))" strokeWidth="0.3" strokeDasharray="1.5 1.5" opacity="0.6" />
              {positioned.map((s) => (
                <g key={s.label}>
                  <line x1="50" y1="50" x2={s.x} y2={s.y} stroke="hsl(var(--navy-border))" strokeWidth="0.4" />
                  <circle cx={50 + 0.5 * (s.x - 50)} cy={50 + 0.5 * (s.y - 50)} r="0.9" fill="hsl(var(--aurora-cyan))" />
                </g>
              ))}
            </svg>

            {/* Central globe */}
            <div className="absolute left-1/2 top-1/2 z-20 flex h-[20%] w-[20%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-nexus-cyan/20 blur-2xl" />
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-nexus-cyan/40 bg-nexus-card">
                <span className="font-heading text-2xl font-bold text-nexus-cyan">AI</span>
              </div>
            </div>

            {/* Orbital nodes */}
            {positioned.map((s) => (
              <motion.div
                key={s.label}
                variants={nodeFade}
                className="absolute z-10 w-[26%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                <Link
                  to={s.href}
                  className="group flex w-full flex-col items-center gap-1 rounded-xl border border-nexus-border bg-nexus-card/95 px-2 py-2 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-nexus-cyan/60 hover:bg-nexus-cyan/10 hover:shadow-[0_0_22px_rgba(31,202,227,0.28)]"
                >
                  <s.icon className="h-4 w-4 text-nexus-cyan transition-all duration-300 group-hover:scale-110" strokeWidth={1.75} />
                  <span className="text-[10px] font-medium leading-tight text-nexus-subtext transition-colors group-hover:text-nexus-cyan">
                    {s.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, subtitle }) {
  const v = useHomeVariants();
  return (
    <motion.div className="max-w-3xl" {...v.heading}>
      <div className="data-label mb-4">{kicker}</div>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        <span className="headline-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-nexus-muted">{subtitle}</p>
      )}
    </motion.div>
  );
}