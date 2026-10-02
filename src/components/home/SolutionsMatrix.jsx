import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import SolutionsOrbital from "./SolutionsOrbital";

export default function SolutionsMatrix() {
  const v = useHomeVariants();

  return (
    <section id="solutions" className="relative overflow-hidden bg-nx-base section-pad">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-nx-accent/10 blur-[110px]" />
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left column — eyebrow, heading, subtitle, CTA */}
          <motion.div {...v.heading} className="lg:pr-4">
            <div className="mb-4 text-xs uppercase tracking-[0.18em] text-nx-text2">Practical AI solutions</div>
            <h2 className="nx-title-line font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
              <span className="text-nx-text">Put AI to work where it matters.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-nx-text2">
              Find answers buried in documents. Move repetitive workflows forward. Spot patterns in business data. Start with the work you want to improve and build the AI around it.
            </p>
            <Link
              to="/solutions"
              className="nx-btn-secondary group mt-8 inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-medium"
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
      <div className="mb-4 text-xs uppercase tracking-[0.18em] text-nx-text2">{kicker}</div>
      <h2 className="nx-title-line font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
        <span className="text-nx-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-nx-text2">{subtitle}</p>
      )}
    </motion.div>
  );
}