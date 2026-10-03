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
          transition={{ duration: 0.4, delay: (i % 4) * 0.06, ease: EASE }}
          className="nx-card nx-card-hover group relative overflow-hidden p-6"
        >
          <div className="relative">
            <div className="nx-icon-tile">
              <PageIcon name={it.icon} className="h-5 w-5 text-nexus-blue" />
            </div>
            <h4 className="mt-5 font-heading text-lg md:text-xl font-semibold text-nexus-text">{it.title}</h4>
            {it.description && (
              <p className="mt-2 text-sm md:text-base leading-relaxed text-nexus-subtext">{it.description}</p>
            )}
            {it.deliverable && (
              <p className="mt-4 border-t border-nexus-border pt-3 text-sm md:text-base leading-relaxed text-nexus-text">
                {it.deliverable}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}