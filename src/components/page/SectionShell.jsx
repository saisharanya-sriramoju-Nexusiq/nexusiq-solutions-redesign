import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function SectionShell({
  kicker, title, subtitle, bg = "bg-nexus-bg", children, className = "", id,
  centered = false,
}) {
  return (
    <section id={id} className={`relative ${bg} py-20 lg:py-28`}>
      <div className={`mx-auto max-w-[1200px] px-6 lg:px-10 ${className}`}>
        {(kicker || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}
          >
            {kicker && <div className="data-label mb-4">{kicker}</div>}
            {title && (
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                <span className="headline-gradient">{title}</span>
              </h2>
            )}
            {subtitle && (
              <p className="mt-5 text-lg leading-relaxed text-nexus-muted">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}