import { motion, useReducedMotion } from "framer-motion";
import { Gauge, PenLine, Workflow } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";
import { cardEntrance } from "@/lib/homeMotion";
import { EASE, ScanSweep, spotlight } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const PRODUCTS = [
  {
    title: "NexSAA",
    description: "An AI-based assessment tool. Create assessments, review responses, and get a clear view of skills and learning needs. It suits HR and L&D teams who want to see where their people stand.",
    icon: Gauge,
    href: "/products/nexsaa",
  },
  {
    title: "NexEditor",
    description: "A rich text editor that developers can place inside their own apps. Your users get a familiar writing tool, and you can set it up the way you need.",
    icon: PenLine,
    href: "/products/nexeditor",
  },
  {
    title: "FlowGenAI",
    badge: "MVP in development",
    description: "An early product that uses AI to create and run tests for SAP GUI and Fiori workflows.",
    icon: Workflow,
    href: "/products/flowgenai",
  },
];

export default function ProductsSection() {
  const reduce = useReducedMotion();
  return (
    <section id="products" className="relative overflow-x-clip bg-nexus-surface section-pad">
      {/* mascot in the empty side gutter beside the heading (wide screens only) */}
      <MascotAccent pose="inventory" side="right" className="absolute top-20 right-[2.5%] hidden min-[1180px]:block" imgClass="h-[190px]" />
      <div className="page-container">
        <SectionHeading
          kicker="Products By NexusIQ"
          title="Products Built Around the Work You Do"
          subtitle="Beyond services, we build our own tools. As an AI Development Company in India, we put the same care into products as we do into client projects."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p, idx) => (
            <motion.div key={p.title} {...cardEntrance(idx, reduce)}>
              <div
                {...spotlight}
                className="nx-card nx-card-hover nx-spotlight nx-scan group relative flex h-full flex-col overflow-hidden p-7"
              >
                <ScanSweep delay={0.45 + idx * 0.12} />
                <div className="flex items-center justify-between">
                  <div className="nx-icon-tile relative !h-11 !w-11">
                    {/* one ripple as the card arrives */}
                    {!reduce && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg border border-nexus-cyan"
                        initial={{ scale: 1, opacity: 0.8 }}
                        whileInView={{ scale: 2.2, opacity: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 1.2, ease: EASE, delay: 0.5 + idx * 0.12 }}
                      />
                    )}
                    <p.icon className="relative h-5 w-5" strokeWidth={1.75} />
                  </div>
                  {p.badge && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-nexus-blue/30 bg-nexus-tint px-3 py-1 text-[11px] font-medium text-nexus-blue">
                      <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-nexus-orange" />
                      {p.badge}
                    </span>
                  )}
                </div>
                <h4 className="mt-5 font-heading text-lg md:text-xl lg:text-2xl font-semibold text-nexus-text">{p.title}</h4>
                <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
