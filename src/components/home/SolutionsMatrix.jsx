import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import SolutionsOrbital from "./SolutionsOrbital";

export default function SolutionsMatrix() {
  const v = useHomeVariants();

  return (
    <section id="solutions" className="relative overflow-hidden bg-nexus-surface section-pad">
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left column — eyebrow, heading, subtitle, CTA (unchanged) */}
          <motion.div {...v.heading} className="lg:pr-4">
            <div className="data-label mb-4">Practical AI solutions</div>
            <h2 className="heading-bar font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-balance">
              <span className="headline-gradient">Put AI to work where it matters.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-nexus-subtext">
              Find answers buried in documents. Move repetitive workflows forward. Spot patterns in business data. Start with the work you want to improve and build the AI around it.
            </p>
            <Link
              to="/solutions"
              className="btn-outline-navy group mt-8 inline-flex items-center gap-2 px-8 py-4 text-lg font-medium"
            >
              Explore all solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Right column — orbital carousel */}
          <SolutionsOrbital />
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, subtitle }) {
  const v = useHomeVariants();
  return (
    <motion.div className="max-w-3xl" {...v.heading}>
      <div className="data-label mb-4">{kicker}</div>
      <h2 className="heading-bar font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-balance">
        <span className="headline-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-nexus-subtext">{subtitle}</p>
      )}
    </motion.div>
  );
}