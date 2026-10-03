import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function SectionShell({
  kicker = undefined,
  title = undefined,
  subtitle = undefined,
  bg = "bg-nexus-bg",
  children = null,
  className = "",
  id = undefined,
  centered = false,
}) {
  return (
    <section id={id} className={`relative ${bg} section-pad border-t border-nexus-border`}>
      <div className={`page-container ${className}`}>
        {(kicker || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`mb-8 sm:mb-10 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
          >
            {kicker && <div className="data-label mb-2.5">{kicker}</div>}
            {title && (
              <h2 className="heading-bar font-heading text-section-title font-semibold tracking-[-0.02em] text-nexus-text text-balance">
                <span>{title}</span>
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}