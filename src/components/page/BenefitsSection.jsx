import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function BenefitsSection({ items = [] }) {
  return (
    <div className="space-y-4 max-w-4xl">
      {items.map((it, i) => {
        const isObject = typeof it === "object" && it !== null;
        const text = isObject ? it.description || it.text || it.title : it;
        const hasTitle = isObject && it.title && it.description && it.title !== it.description;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            className="rounded-2xl border border-nexus-border bg-nexus-card p-6 sm:p-7"
          >
            {hasTitle && (
              <h3 className="font-heading text-lg font-semibold text-white mb-2">{it.title}</h3>
            )}
            <p className="text-base leading-relaxed text-nexus-subtext sm:text-lg">{text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}