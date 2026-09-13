import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function StatsBand({ items = [] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-nexus-border bg-nexus-border md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: EASE }}
          className="bg-nexus-surface/80 p-6 backdrop-blur-sm"
        >
          <div className="font-heading text-3xl font-semibold text-white">{s.value}</div>
          <div className="mt-1.5 text-xs leading-snug text-nexus-muted">{s.label}</div>
          {s.note && <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-nexus-muted/60">{s.note}</div>}
        </motion.div>
      ))}
    </div>
  );
}