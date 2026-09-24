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
    <section id={id} className={`relative ${bg} py-12 sm:py-16 lg:py-20`}>
      <div className={`page-container ${className}`}>
        {(kicker || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className={`mb-8 sm:mb-10 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
          >
            {kicker && <div className="data-label mb-2.5">{kicker}</div>}
            {title && (
              <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-balance">
                <span className="headline-gradient">{title}</span>
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-gray-300">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}