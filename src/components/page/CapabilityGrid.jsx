import { motion } from "framer-motion";
import PageIcon from "./PageIcon";

const EASE = [0.16, 1, 0.3, 1];

export default function CapabilityGrid({ items = [], columns = 3 }) {
  const colCls =
    columns === 4 ? "md:grid-cols-2 lg:grid-cols-4"
    : columns === 2 ? "md:grid-cols-2"
    : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-4 ${colCls}`}>
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: EASE }}
          className="group relative overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
        >
          <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-nexus-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-nexus-cyan/10" />
          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20 transition-all duration-500 group-hover:bg-nexus-cyan/15">
              <PageIcon name={it.icon} className="h-5 w-5 text-nexus-cyan" />
            </div>
            <h4 className="mt-5 font-heading text-lg md:text-xl lg:text-2xl font-bold text-white">{it.title}</h4>
            {it.description && (
              <p className="mt-2 text-sm md:text-base leading-relaxed text-nexus-subtext">{it.description}</p>
            )}
            {it.deliverable && (
              <p className="mt-4 border-t border-nexus-border/60 pt-3 text-sm md:text-base leading-relaxed text-white/90">
                {it.deliverable}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}