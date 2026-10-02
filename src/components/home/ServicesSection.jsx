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
    <section id="services" className="relative bg-nx-alt section-pad">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[5fr_7fr] md:gap-[72px]">
          {/* Left column — eyebrow, headline, body, link */}
          <motion.div {...v.heading} className="md:pt-1">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-[26px] bg-nx-accent" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-nx-text2">
                One partner. Five capabilities.
              </span>
            </div>
            <h2 className="nx-title-line font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance text-nx-text">
              Five ways to move your business forward.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-nx-text2">
              Find the right use case, strengthen your team or build what comes next. Bring together the capabilities your business needs.
            </p>
            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-nx-accent transition-colors duration-200 hover:text-nx-accent-hover"
            >
              Explore all capabilities
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Right column — numbered service cards */}
          <motion.div {...v.container} className="space-y-3">
            {SERVICES.map((s) => (
              <motion.div key={s.title} {...v.item}>
                <Link
                  to={s.href}
                  className="nx-card group flex items-center justify-between gap-6 px-5 py-[14px]"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm tabular-nums text-nx-text2 transition-colors duration-300 group-hover:text-nx-accent">
                      {s.num}
                    </span>
                    <span className="font-heading text-xl sm:text-2xl font-bold text-nx-text">
                      {s.title}
                    </span>
                  </div>
                  <span className="nx-tile h-9 w-9 shrink-0">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}