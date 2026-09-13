import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageIcon from "./PageIcon";

const EASE = [0.16, 1, 0.3, 1];

export default function RelatedLinks({ items = [], title = "Related" }) {
  return (
    <div>
      <div className="data-label mb-5">{title}</div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
          >
            <Link
              to={it.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                  <PageIcon name={it.icon || "Lightbulb"} className="h-4 w-4 text-nexus-cyan" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-white transition-colors group-hover:text-nexus-cyan">{it.label}</h3>
                {it.description && (
                  <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{it.description}</p>
                )}
              </div>
              <div className="mt-5 flex items-center gap-1 text-xs font-medium text-nexus-subtext">
                Explore
                <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}