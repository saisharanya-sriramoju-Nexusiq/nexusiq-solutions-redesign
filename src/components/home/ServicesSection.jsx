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
  const reduceMotion = useReducedMotion();

const v = {
  heading: {
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
  container: {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.2 },
    variants: {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.08,
          delayChildren: 0.1,
        },
      },
    },
  },
  item: {
    variants: {
      hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      },
    },
  },
};
  return (
    <section id="services" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[5fr_7fr] md:gap-[72px]">
          {/* Left column — eyebrow, headline, body, link */}
          <motion.div {...v.heading} className="md:pt-1">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-[26px] bg-nexus-cyan" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-nexus-muted">
                One partner. Five capabilities.
              </span>
            </div>
            <h2 className="font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-balance text-white md:text-[42px]">
              Five ways to move your business forward.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-nexus-muted">
              Find the right use case, strengthen your team or build what comes next. Bring together the capabilities your business needs.
            </p>
            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan"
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
                  className="group flex items-center justify-between gap-6 py-[26px] transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm tabular-nums text-nexus-muted transition-colors duration-300 group-hover:text-nexus-cyan">
                      {s.num}
                    </span>
                    <span className="font-heading text-[21px] font-medium text-nexus-text transition-colors duration-300 group-hover:text-nexus-cyan">
                      {s.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-nexus-muted transition-colors duration-300 group-hover:text-nexus-cyan" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}