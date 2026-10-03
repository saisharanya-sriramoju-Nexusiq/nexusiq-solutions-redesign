import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageIcon from "./PageIcon";

const EASE = [0.16, 1, 0.3, 1];

export default function SubPageGrid({ items = [], title = "Explore this section", columns = 3 }) {
  const colCls =
    columns === 4 ? "md:grid-cols-2 lg:grid-cols-4"
    : columns === 2 ? "md:grid-cols-2"
    : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      {title && <div className="data-label mb-5">{title}</div>}
      <div className={`grid gap-4 ${colCls}`}>
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.06, ease: EASE }}
          >
            <Link
              to={it.href}
              className="nx-card nx-card-hover group flex h-full flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <div className="nx-icon-tile">
                  <PageIcon name={it.icon || "Boxes"} className="h-4 w-4 text-nexus-blue" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-nexus-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-nexus-blue group-hover:opacity-100" />
              </div>
              <h4 className="mt-4 font-heading text-lg md:text-xl font-semibold text-nexus-text">{it.label}</h4>
              {it.description && (
                <p className="mt-2 text-sm md:text-base leading-relaxed text-nexus-muted">{it.description}</p>
              )}
              <div className="mt-auto pt-4 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-nexus-blue group-hover:underline">
                <span>{it.ctaText || `Explore ${it.label}`}</span>
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}