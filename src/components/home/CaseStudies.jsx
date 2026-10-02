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
  },
  {
    tag: "Data Quality",
    title: "Making material records easier to trust and use.",
    description: "Find duplicate records and reconcile inconsistent material descriptions across business data.",
    href: "/case-studies/material-data-harmonisation",
  },
  {
    tag: "Computer Vision",
    title: "Finding equipment information inside field photographs.",
    description: "Read equipment identifiers from field photographs using vision-assisted analysis.",
    href: "/case-studies/equipment-image-analysis",
  },
];

export default function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <section id="case-studies" className="relative overflow-x-clip bg-nx-alt section-pad">
      <div className="page-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading kicker="Selected experience" title="See the work behind the possibilities." />
          <Link
            to="/case-studies"
            className="nx-btn-secondary group hidden items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium md:inline-flex"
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
                className="nx-card group flex h-full flex-col p-7"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-nx-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <div className="mb-4 text-xs uppercase tracking-[0.18em] text-nx-accent">{c.tag}</div>
                  <h4 className="font-heading text-lg md:text-xl lg:text-2xl font-bold leading-snug text-nx-text">{c.title}</h4>
                  <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nx-text2">{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 border-t border-nx-accent/[0.16] pt-5 text-sm font-medium text-nx-accent">
                    Read case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-nx-text2">
          Explore the challenge, the solution and the delivered scope. Client identities remain confidential.
        </p>
      </div>
    </section>
  );
}