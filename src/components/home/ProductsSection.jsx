import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Gauge, PenLine, Workflow } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";
import { cardEntrance } from "@/lib/homeMotion";

const PRODUCTS = [
  {
    label: "AI assessments",
    title: "NexSAA",
    description: "Build assessments, evaluate responses and turn results into a clearer view of skills and learning needs.",
    icon: Gauge,
    href: "/products/nexsaa",
  },
  {
    label: "Developer tools",
    title: "NexEditor",
    description: "Give your users a configurable rich text editor inside the applications they already use.",
    icon: PenLine,
    href: "/products/nexeditor",
  },
  {
    label: "SAP test automation",
    title: "FlowGenAI",
    badge: "MVP in development",
    description: "Explore an MVP bringing AI into test generation and automation for SAP GUI and Fiori workflows.",
    icon: Workflow,
    href: "/products/flowgenai",
  },
];

export default function ProductsSection() {
  const reduce = useReducedMotion();
  return (
    <section id="products" className="relative overflow-x-clip bg-nx-base section-pad">
      <div className="page-container">
        <SectionHeading
          kicker="Products by NexusIQ"
          title="Products built around the work you do."
          subtitle="Create assessments, embed rich content editing and explore AI-assisted SAP testing."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p, idx) => (
            <motion.div key={p.title} {...cardEntrance(idx, reduce)}>
              <Link
                to={p.href}
                className="nx-card group flex h-full flex-col p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="nx-tile h-11 w-11">
                    <p.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  {p.badge && (
                    <span className="rounded-full border border-nx-accent/30 bg-nx-accent/10 px-3 py-1 text-[11px] font-medium text-nx-accent">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="mt-5 text-xs uppercase tracking-[0.18em] text-nx-text2">{p.label}</div>
                <h4 className="mt-2 font-heading text-lg md:text-xl lg:text-2xl font-bold text-nx-text">{p.title}</h4>
                <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nx-text2">{p.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-nx-accent">
                  Explore {p.title}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}