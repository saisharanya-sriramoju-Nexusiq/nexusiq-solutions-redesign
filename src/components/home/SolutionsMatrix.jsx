import { motion } from "framer-motion";
import {
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users, ArrowUpRight,
} from "lucide-react";

const SOLUTIONS = [
  {
    label: "AI Transformation",
    description: "Re-architect the enterprise around intelligence — strategy, operating model, and execution as one motion.",
    icon: Brain,
    kpi: "AVG ROI: 42%",
    span: "lg:col-span-2",
  },
  {
    label: "Generative AI",
    description: "Enterprise copilots, RAG knowledge systems, and LLM applications — grounded, governed, production-grade.",
    icon: Sparkles,
    kpi: "TIME-TO-VALUE: 6W",
    span: "",
  },
  {
    label: "Agentic AI",
    description: "Autonomous agents and multi-agent workflows that execute complex, multi-step business processes.",
    icon: Bot,
    kpi: "AUTOMATION: 70%",
    span: "",
  },
  {
    label: "Intelligent Automation",
    description: "End-to-end orchestration of knowledge work across every function and system of record.",
    icon: Workflow,
    kpi: "CYCLE -55%",
    span: "lg:col-span-2",
  },
  {
    label: "Predictive AI & ML",
    description: "Forecast, optimize, and decide with confidence.",
    icon: LineChart,
    kpi: "ACC: +18%",
    span: "",
  },
  {
    label: "Computer Vision",
    description: "Perception systems for the physical world.",
    icon: Eye,
    kpi: "INSIGHTS 24/7",
    span: "",
  },
  {
    label: "Data & Analytics",
    description: "The data foundation that powers every intelligent system.",
    icon: Database,
    kpi: "1 SOURCE",
    span: "",
  },
  {
    label: "AI Workforce Transformation",
    description: "Reshape roles, skills, and operating models for an AI-native organization.",
    icon: Users,
    kpi: "ADOPTION: 3X",
    span: "",
  },
];

export default function SolutionsMatrix() {
  return (
    <section id="solutions" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="01 // Solutions"
          title="The Solution Matrix"
          subtitle="Categorized AI offerings engineered as high-value modules — from strategic pillars to applied intelligence."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)] ${s.span}`}
            >
              <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-wider text-nexus-muted/60">
                {s.kpi}
              </div>
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-nexus-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-nexus-cyan/10" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20 transition-all duration-500 group-hover:bg-nexus-cyan/15">
                  <s.icon className="h-5 w-5 text-nexus-cyan animate-pulse-glow rounded-full" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white">{s.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
              </div>

              <div className="relative mt-6 flex items-center gap-1 text-sm font-medium text-nexus-subtext opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Explore
                <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <div className="data-label mb-4">{kicker}</div>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        <span className="headline-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-nexus-muted">{subtitle}</p>
      )}
    </div>
  );
}