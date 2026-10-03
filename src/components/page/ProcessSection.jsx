import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function ProcessSection({ items = [] }) {
  const cols = items.length === 5 ? "lg:grid-cols-5" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <div className={`grid gap-6 sm:gap-8 md:grid-cols-2 ${cols}`}>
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
            transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
            className="relative border-t border-nexus-border pr-4 pt-6"
          >
            <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-nexus-cyan" aria-hidden="true" />
            <div className="mb-2 font-mono text-xl font-semibold text-nexus-blue sm:text-2xl">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="relative">
              {hasSeparateTitle && (
                <h4 className="font-heading text-sm sm:text-base font-semibold text-nexus-text mb-1">{it.title}</h4>
              )}
              <p className="text-sm leading-relaxed text-nexus-subtext">{mainText}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}