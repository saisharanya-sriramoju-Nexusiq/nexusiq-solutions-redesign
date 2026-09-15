import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";

const SOLUTIONS = [
  { label: "AI Transformation", href: "/solutions/ai-transformation" },
  { label: "Generative AI", href: "/solutions/generative-ai" },
  { label: "Agentic AI", href: "/solutions/agentic-ai" },
  { label: "Intelligent Automation", href: "/solutions/intelligent-automation" },
  { label: "Predictive AI and Machine Learning", href: "/solutions/predictive-ai-ml" },
  { label: "Computer Vision", href: "/solutions/computer-vision" },
  { label: "Data and Analytics", href: "/solutions/data-analytics" },
  { label: "AI Workforce Transformation", href: "/solutions/ai-workforce-transformation" },
];

export default function SolutionsMatrix() {
  const v = useHomeVariants();
  return (
    <section id="solutions" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="Practical AI solutions"
          title="Put AI to work where it matters."
          subtitle="Find answers buried in documents. Move repetitive workflows forward. Spot patterns in business data. Start with the work you want to improve and build the AI around it."
        />

        <motion.div className="mt-12 flex flex-wrap gap-3" {...v.container}>
          {SOLUTIONS.map((s) => (
            <motion.div key={s.label} {...v.item}>
              <Link
                to={s.href}
                className="inline-flex items-center rounded-full border border-nexus-border bg-nexus-card px-5 py-2.5 text-sm text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
              >
                {s.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10">
          <Link
            to="/solutions"
            className="group inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10"
          >
            Explore all solutions
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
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