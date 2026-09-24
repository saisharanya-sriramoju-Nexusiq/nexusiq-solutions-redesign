import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function BenefitsSection({ items = [] }) {
  return (
    <div className="space-y-3.5 max-w-3xl">
      {items.map((it, i) => {
        const isObject = typeof it === "object" && it !== null;
        const text = isObject ? it.description || it.text || it.title : it;
        const hasTitle = isObject && it.title && it.description && it.title !== it.description;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
            className="rounded-xl border border-nexus-border bg-nexus-card p-4 sm:p-5"
          >
            {hasTitle && (
              <h4 className="font-heading text-sm sm:text-base md:text-lg font-semibold text-white mb-1.5">{it.title}</h4>
            )}
            <p className="text-xs sm:text-sm font-normal leading-relaxed text-nexus-subtext">{text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
