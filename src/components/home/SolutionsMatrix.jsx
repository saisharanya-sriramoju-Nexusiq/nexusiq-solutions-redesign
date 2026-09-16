import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import SolutionsOrbital from "./SolutionsOrbital";

export default function SolutionsMatrix() {
  const v = useHomeVariants();
  const reduce = useReducedMotion();

  return (
    <section id="solutions" className="relative overflow-hidden bg-nexus-bg py-24 lg:py-32">
      {/* Flowing dotted wave background graphic */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 opacity-50" aria-hidden="true">
        <svg className="absolute bottom-0 h-full w-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0 70 Q 150 30 300 70 T 600 70 T 900 70 T 1200 70"
            fill="none"
            stroke="hsl(var(--aurora-cyan))"
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
            animate={reduce ? {} : { strokeDashoffset: [0, -48] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left column — eyebrow, heading, subtitle, CTA (unchanged) */}
          <motion.div {...v.heading} className="lg:pr-4">
            <div className="data-label mb-4">Practical AI solutions</div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              <span className="headline-gradient">Put AI to work where it matters.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-nexus-muted">
              Find answers buried in documents. Move repetitive workflows forward. Spot patterns in business data. Start with the work you want to improve and build the AI around it.
            </p>
            <Link
              to="/solutions"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10"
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
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        <span className="headline-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-nexus-muted">{subtitle}</p>
      )}
    </motion.div>
  );
}