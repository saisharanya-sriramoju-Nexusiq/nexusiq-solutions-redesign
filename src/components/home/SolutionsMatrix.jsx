import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";

const SOLUTIONS = [
  { label: "Generative AI", href: "/solutions/generative-ai" },
  { label: "Agentic AI", href: "/solutions/agentic-ai" },
  { label: "Intelligent Automation", href: "/solutions/intelligent-automation" },
  { label: "Predictive AI and ML", href: "/solutions/predictive-ai-ml" },
  { label: "Computer Vision", href: "/solutions/computer-vision" },
  { label: "Data and Analytics", href: "/solutions/data-analytics" },
];

export default function SolutionsMatrix() {
  const v = useHomeVariants();
  return (
    <section id="solutions" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading kicker="Practical AI solutions" title="Put AI to work where it matters." />
          <motion.div {...v.container}>
            <div className="grid grid-cols-2 border-t border-nexus-border">
              {SOLUTIONS.map((s) => (
                <motion.div key={s.label} {...v.item}>
                  <Link
                    to={s.href}
                    className="group flex items-center justify-between border-b border-nexus-border px-6 py-5 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="text-sm text-nexus-subtext transition-colors group-hover:text-nexus-cyan">
                      {s.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-nexus-cyan opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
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