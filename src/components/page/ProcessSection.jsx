import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function ProcessSection({ items = [] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
          className="relative rounded-2xl border border-nexus-border bg-nexus-card p-6"
        >
          <div className="absolute right-5 top-5 font-mono text-5xl font-semibold text-nexus-border">
            {String(i + 1).padStart(2, "0")}
          </div>
          <div className="relative">
            <h3 className="font-heading text-base font-semibold text-white pr-10">{it.title}</h3>
            {it.description && (
              <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{it.description}</p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}