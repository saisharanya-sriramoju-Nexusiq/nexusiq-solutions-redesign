import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";
import { cardEntrance } from "@/lib/homeMotion";
import { ScanSweep, spotlight } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const CASES = [
  {
    title: "Turning invoices into usable data",
    description: "Suppliers send invoices in many different formats. We built a way to turn them into structured information, ready for the next step in processing. Your team stops retyping.",
    href: "/case-studies/invoice-processing",
    gradient: "from-nexus-brand/50 to-nexus-card",
  },
  {
    title: "Cleaning up material records",
    description: "When the same item appears under different names, costs rise, and reports go wrong. We found duplicate records and matched inconsistent descriptions across business data.",
    href: "/case-studies/material-data-harmonisation",
    gradient: "from-nexus-cyan/20 to-nexus-card",
  },
  {
    title: "Reading equipment details from field photos",
    description: "Field teams take many photos of equipment. Using computer vision, we help read equipment identifiers straight from those images.",
    href: "/case-studies/equipment-image-analysis",
    gradient: "from-nexus-brand2/30 to-nexus-card",
  },
];

export default function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <section id="case-studies" className="relative overflow-x-clip bg-nexus-bg section-pad">
      {/* mascot in the empty side gutter beside the heading (wide screens only) */}
      <MascotAccent pose="checklist" side="left" className="absolute top-20 left-[2.5%] hidden min-[1180px]:block" imgClass="h-[190px]" />
      <div className="page-container">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading title="Real Problems We Have Solved" subtitle="Here are three examples of our work. Client names stay private, but the problems and results are real." />
          <Link
            to="/case-studies"
            className="btn-outline-navy group hidden items-center gap-2 px-5 py-3 text-sm font-medium md:inline-flex"
          >
            Read Our Case Studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {CASES.map((c, idx) => (
            <motion.div key={c.title} {...cardEntrance(idx, reduce)}>
              <Link
                to={c.href}
                {...spotlight}
                className="nx-card nx-card-hover nx-spotlight nx-scan group relative flex h-full flex-col overflow-hidden p-7"
              >
                <ScanSweep delay={0.45 + idx * 0.12} />
                <div className="relative flex h-full flex-col">
                  <h4 className="font-heading text-lg md:text-xl lg:text-2xl font-semibold leading-snug text-nexus-text">{c.title}</h4>
                  <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 border-t border-nexus-border pt-5 text-sm font-medium text-nexus-blue">
                    Read Our Case Studies
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-nexus-muted">
          Each case study explains the challenge, the solution, and what we delivered.
        </p>
      </div>
    </section>
  );
}
