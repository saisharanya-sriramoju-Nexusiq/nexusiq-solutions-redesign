import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Gauge, PenLine, Workflow } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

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
  return (
    <section id="products" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="Products by NexusIQ"
          title="Products built around the work you do."
          subtitle="Create assessments, embed rich content editing and explore AI-assisted SAP testing."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={p.href}
                className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                    <p.icon className="h-5 w-5 text-nexus-cyan" strokeWidth={1.75} />
                  </div>
                  {p.badge && (
                    <span className="rounded-full border border-nexus-cyan/30 bg-nexus-cyan/10 px-3 py-1 text-[11px] font-medium text-nexus-cyan">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="data-label mt-5">{p.label}</div>
                <h3 className="mt-2 font-heading text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-nexus-muted">{p.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan">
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