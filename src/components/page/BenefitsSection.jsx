import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function BenefitsSection({ items = [] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: EASE }}
          className="flex gap-4 rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-colors hover:border-nexus-cyan/30"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-nexus-highlight" strokeWidth={1.75} />
          <div>
            <h3 className="font-heading text-base font-semibold text-white">{it.title}</h3>
            {it.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-nexus-muted">{it.description}</p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}