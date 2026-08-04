import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

const CASES = [
  {
    tag: "Banking & Financial Services",
    title: "Generative AI risk copilot at scale",
    metric: "−38% analyst time",
    description: "A grounded, governed copilot deployed across 4,000 analysts, cutting research cycles while strengthening compliance.",
    gradient: "from-nexus-brand/50 to-nexus-card",
  },
  {
    tag: "Manufacturing",
    title: "Predictive maintenance & computer vision",
    metric: "+24% uptime",
    description: "Vision-based defect detection and predictive ML reduced unplanned downtime across 12 plants.",
    gradient: "from-nexus-cyan/20 to-nexus-card",
  },
  {
    tag: "Retail & Consumer",
    title: "Agentic supply-chain orchestration",
    metric: "−55% cycle time",
    description: "Multi-agent workflows automated inventory rebalancing across 800 stores and 3 ERP systems.",
    gradient: "from-nexus-brand2/30 to-nexus-card",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="03 // Case Studies"
            title="Proof, not promises"
            subtitle="Empirical evidence of enterprise transformation across functional domains and industry verticals."
          />
          <button className="group hidden items-center gap-2 rounded-lg border border-nexus-border px-5 py-3 text-sm font-medium text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan md:inline-flex">
            Browse all case studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-nexus-border bg-gradient-to-br ${c.gradient} p-7 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40`}
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-nexus-cyan/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="data-label mb-4 text-nexus-cyan">{c.tag}</div>
                <h3 className="font-heading text-xl font-semibold leading-snug text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-nexus-subtext">{c.description}</p>
                <div className="mt-6 flex items-center gap-2 border-t border-nexus-border pt-5">
                  <TrendingUp className="h-4 w-4 text-nexus-highlight" />
                  <span className="font-mono text-sm font-medium text-white">{c.metric}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}