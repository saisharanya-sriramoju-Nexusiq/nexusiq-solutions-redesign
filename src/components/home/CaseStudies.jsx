import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";
import { cardEntrance } from "@/lib/homeMotion";

const CASES = [
  {
    tag: "Document AI",
    title: "Turning complex invoices into usable information.",
    description: "Turn varied supplier invoices into structured information for downstream processing.",
    href: "/case-studies/invoice-processing",
    gradient: "from-nexus-brand/50 to-nexus-card",
  },
  {
    tag: "Data Quality",
    title: "Making material records easier to trust and use.",
    description: "Find duplicate records and reconcile inconsistent material descriptions across business data.",
    href: "/case-studies/material-data-harmonisation",
    gradient: "from-nexus-cyan/20 to-nexus-card",
  },
  {
    tag: "Computer Vision",
    title: "Finding equipment information inside field photographs.",
    description: "Read equipment identifiers from field photographs using vision-assisted analysis.",
    href: "/case-studies/equipment-image-analysis",
    gradient: "from-nexus-brand2/30 to-nexus-card",
  },
];

export default function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <section id="case-studies" className="relative overflow-x-clip bg-nexus-bg pb-24 pt-12 lg:pb-32 lg:pt-16">
      <div className="page-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading kicker="Selected experience" title="See the work behind the possibilities." />
          <Link
            to="/case-studies"
            className="group hidden items-center gap-2 rounded-lg border border-nexus-border px-5 py-3 text-sm font-medium text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan md:inline-flex"
          >
            Explore our work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {CASES.map((c, idx) => (
            <motion.div key={c.title} {...cardEntrance(idx, reduce)}>
              <Link
                to={c.href}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-nexus-border bg-gradient-to-br ${c.gradient} p-7 transition-all duration-[280ms] ease-out hover:-translate-y-1.5 hover:scale-[1.01] hover:border-nexus-cyan/50 hover:shadow-[0_10px_40px_-12px_rgba(31,202,227,0.22)]`}
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-nexus-cyan/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <div className="data-label mb-4 text-nexus-cyan transition-colors duration-300 group-hover:text-white">{c.tag}</div>
                  <h4 className="font-heading text-lg md:text-xl lg:text-2xl font-bold leading-snug text-white">{c.title}</h4>
                  <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 border-t border-nexus-border pt-5 text-sm font-medium text-nexus-cyan">
                    Read case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-nexus-muted">
          Explore the challenge, the solution and the delivered scope. Client identities remain confidential.
        </p>
      </div>
    </section>
  );
}