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
            transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: EASE }}
          >
            <Link
              to={it.href}
              className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                  <PageIcon name={it.icon || "Boxes"} className="h-4 w-4 text-nexus-cyan" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-nexus-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-nexus-cyan group-hover:opacity-100" />
              </div>
              <h4 className="mt-4 font-heading text-lg md:text-xl lg:text-2xl font-bold text-white transition-colors group-hover:text-nexus-cyan">{it.label}</h4>
              {it.description && (
                <p className="mt-2 text-sm md:text-base leading-relaxed text-nexus-muted">{it.description}</p>
              )}
              <div className="mt-auto pt-4 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-nexus-cyan transition-colors group-hover:text-white">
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