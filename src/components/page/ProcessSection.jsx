import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function ProcessSection({ items = [] }) {
  const cols = items.length === 5 ? "lg:grid-cols-5" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <div className={`grid gap-4 md:grid-cols-2 ${cols}`}>
      {items.map((it, i) => {
        const isObject = typeof it === "object" && it !== null;
        const mainText = isObject ? it.description || it.text || it.title : it;
        const hasSeparateTitle = isObject && it.title && it.description && it.title !== it.description;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            className="relative rounded-2xl border border-nexus-border bg-nexus-card p-6"
          >
            <div className="font-mono text-3xl font-semibold text-nexus-cyan/40 mb-3">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="relative">
              {hasSeparateTitle && (
                <h3 className="font-heading text-base font-semibold text-white mb-1.5">{it.title}</h3>
              )}
              <p className="text-sm leading-relaxed text-nexus-subtext">{mainText}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}