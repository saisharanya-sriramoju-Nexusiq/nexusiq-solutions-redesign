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
    <section id={id} className={`relative ${bg} section-pad`}>
      <div className={`page-container ${className}`}>
        {(kicker || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className={`mb-10 sm:mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
          >
            {kicker && <div className="data-label mb-3 !text-nexus-cyan">{kicker}</div>}
            {title && (
              <h2 className="font-heading text-section-title font-semibold text-balance">
                <span className="headline-gradient">{title}</span>
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base md:text-lg leading-relaxed text-nexus-muted">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}