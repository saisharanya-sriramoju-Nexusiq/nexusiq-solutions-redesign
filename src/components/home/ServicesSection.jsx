import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";

const SERVICES = [
  { num: "01", title: "AI Consulting", href: "/services/ai-consulting" },
  { num: "02", title: "Corporate Training", href: "/services/corporate-ai-training" },
  { num: "03", title: "AI Talent Deployment", href: "/services/ai-talent-deployment" },
  { num: "04", title: "Product Development", href: "/services/ai-product-development" },
  { num: "05", title: "Technology Consulting", href: "/services/technology-consulting" },
];

export default function ServicesSection() {
  const v = useHomeVariants();
  return (
    <section id="services" className="relative bg-nexus-bg section-pad">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[5fr_7fr] md:gap-[72px]">
          {/* Left column — eyebrow, headline, body, link */}
          <motion.div {...v.heading} className="md:pt-1">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-[26px] bg-nexus-cyan" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-nexus-muted">
                One partner. Five capabilities.
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-balance text-nexus-text">
              Five ways to move your business forward.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-nexus-subtext">
              Find the right use case, strengthen your team or build what comes next. Bring together the capabilities your business needs.
            </p>
            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-blue hover:underline"
            >
              Explore all capabilities
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Right column — numbered hairline list */}
          <motion.div {...v.container}>
            {SERVICES.map((s) => (
              <motion.div key={s.title} {...v.item} className="border-t border-nexus-border last:border-b">
                <Link
                  to={s.href}
                  className="group flex items-center justify-between gap-6 py-[14px] transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm tabular-nums text-nexus-muted transition-colors duration-300 group-hover:text-nexus-blue">
                      {s.num}
                    </span>
                    <span className="font-heading text-xl sm:text-2xl font-semibold text-nexus-text transition-colors duration-300 group-hover:text-nexus-blue">
                      {s.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-nexus-muted transition-colors duration-300 group-hover:text-nexus-blue" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}