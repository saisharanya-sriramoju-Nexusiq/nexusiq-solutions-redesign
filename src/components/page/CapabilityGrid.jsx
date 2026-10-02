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
          className="nx-card group p-6"
        >
          <div className="relative">
            <div className="nx-tile h-11 w-11">
              <PageIcon name={it.icon} className="h-5 w-5" />
            </div>
            <h4 className="mt-5 font-heading text-lg md:text-xl lg:text-2xl font-bold text-nx-text">{it.title}</h4>
            {it.description && (
              <p className="mt-2 text-sm md:text-base leading-relaxed text-nx-text2">{it.description}</p>
            )}
            {it.deliverable && (
              <p className="mt-4 border-t border-nx-accent/[0.16] pt-3 text-sm md:text-base leading-relaxed text-nx-text">
                {it.deliverable}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}