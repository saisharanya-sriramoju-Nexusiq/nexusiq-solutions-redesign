import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function SectionShell({
  kicker = undefined,
  title = undefined,
  subtitle = undefined,
  bg = "bg-nx-base",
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
            className={`mb-8 sm:mb-10 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
          >
            {kicker && <div className="mb-2.5 text-xs uppercase tracking-[0.18em] text-nx-text2">{kicker}</div>}
            {title && (
              <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-balance text-nx-text">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-nx-text2">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}