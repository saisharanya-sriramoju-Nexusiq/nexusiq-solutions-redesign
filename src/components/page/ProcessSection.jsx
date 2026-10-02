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
            className="nx-card p-4 sm:p-5"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-nx-accent bg-nx-base font-mono text-sm font-bold text-nx-text shadow-nx-glow">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="relative">
              {hasSeparateTitle && (
                <h4 className="font-heading text-sm sm:text-base font-semibold text-nx-text mb-1">{it.title}</h4>
              )}
              <p className="text-xs sm:text-sm leading-relaxed text-nx-text2">{mainText}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}