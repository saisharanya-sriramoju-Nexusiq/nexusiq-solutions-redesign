import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function ProcessSection({ items = [] }) {
  const cols = items.length === 5 ? "lg:grid-cols-5" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <div className={`grid gap-3.5 sm:gap-4 md:grid-cols-2 ${cols}`}>
      {items.map((it, i) => {
        const isObject = typeof it === "object" && it !== null;
        const mainText = isObject ? it.description || it.text || it.title : it;
        const hasSeparateTitle = isObject && it.title && it.description && it.title !== it.description;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
            className="relative rounded-xl border border-nexus-border bg-nexus-card p-4 sm:p-5"
          >
            <div className="font-mono text-xl sm:text-2xl font-semibold text-nexus-cyan/40 mb-2">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="relative">
              {hasSeparateTitle && (
                <h4 className="font-heading text-sm sm:text-base font-semibold text-white mb-1">{it.title}</h4>
              )}
              <p className="text-xs sm:text-sm leading-relaxed text-nexus-subtext">{mainText}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}