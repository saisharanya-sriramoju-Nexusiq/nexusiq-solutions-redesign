import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Layers, Gauge } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Responsible AI by design",
    description: "Governance, safety, and compliance engineered into every layer — from data lineage to model monitoring.",
  },
  {
    icon: Layers,
    title: "Strategy to execution",
    description: "One partner across the full lifecycle — advisory, product development, talent, and managed operations.",
  },
  {
    icon: Cpu,
    title: "Frontier technology ecosystem",
    description: "A curated stack spanning hyperscaler, open-source, and frontier-model platforms — selected for your context.",
  },
  {
    icon: Gauge,
    title: "Measured outcomes",
    description: "Every engagement is tied to business KPIs — ROI, cycle time, adoption — tracked and proven.",
  },
];

export default function WhyNexusIQ() {
  return (
    <section id="why" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="page-container relative">
        <SectionHeading
          kicker="02 // Why NexusIQ"
          title="The enterprise AI partner of record"
          subtitle="Sovereign, analytical, and indisputable — we turn AI ambition into durable, governed capability."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-nexus-border bg-nexus-border md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-nexus-card p-8 transition-colors hover:bg-nexus-elevated"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <p.icon className="h-5 w-5 text-nexus-cyan" strokeWidth={1.75} />
              </div>
              <h4 className="mt-6 font-heading text-lg md:text-xl lg:text-2xl font-bold text-white">{p.title}</h4>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-muted">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}