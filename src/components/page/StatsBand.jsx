import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function StatsBand({ items = [] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: EASE }}
          className="nx-card p-6"
        >
          <div className="font-heading text-3xl font-semibold text-nx-accent">{s.value}</div>
          <div className="mt-1.5 text-xs leading-snug text-nx-text2">{s.label}</div>
          {s.note && <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-nx-muted">{s.note}</div>}
        </motion.div>
      ))}
    </div>
  );
}