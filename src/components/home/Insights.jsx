import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

const INSIGHTS = [
  {
    type: "Perspective",
    title: "The agentic enterprise: from copilots to autonomous workflows",
    read: "8 min read",
  },
  {
    type: "Research Report",
    title: "Enterprise AI readiness index 2026 — benchmarking the Fortune 500",
    read: "Full report",
  },
  {
    type: "Guide",
    title: "A practical playbook for governed RAG in regulated industries",
    read: "12 min read",
  },
];

export default function Insights() {
  return (
    <section id="insights" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="page-container">
        <SectionHeading
          kicker="04 // Insights"
          title="Thought leadership from the frontier"
          subtitle="Perspectives, research, and playbooks from our practitioners — built for AI leaders."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {INSIGHTS.map((it, i) => (
            <motion.a
              key={it.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl border border-nexus-border bg-nexus-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="data-label !text-nexus-cyan">{it.type}</span>
                  <Calendar className="h-4 w-4 text-nexus-muted" />
                </div>
                <h4 className="font-heading text-lg md:text-xl lg:text-2xl font-semibold leading-snug text-white transition-colors group-hover:text-nexus-cyan">
                  {it.title}
                </h4>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-nexus-border pt-5">
                <span className="text-xs sm:text-sm text-muted-foreground">{it.read}</span>
                <ArrowRight className="h-4 w-4 text-nexus-cyan transition-transform group-hover:translate-x-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}