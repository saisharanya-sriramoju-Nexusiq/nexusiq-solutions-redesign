import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageIcon from "./PageIcon";

const EASE = [0.16, 1, 0.3, 1];

export default function RelatedLinks({ items = [], title = "Related" }) {
  return (
    <div>
      <div className="mb-3.5 text-xs uppercase tracking-[0.18em] text-nx-text2">{title}</div>
      <div className="grid gap-3.5 sm:gap-4 md:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
          >
            <Link to={it.href} className="nx-card group flex h-full flex-col justify-between p-4 sm:p-5">
              <div>
                <div className="nx-tile h-8 w-8 !rounded-lg">
                  <PageIcon name={it.icon || "Lightbulb"} className="h-3.5 w-3.5" />
                </div>
                <h4 className="mt-3 font-heading text-base sm:text-lg font-bold text-nx-text">{it.label}</h4>
                {it.description && (
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-nx-text2">{it.description}</p>
                )}
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-nx-text2">
                Explore
                <ArrowUpRight className="h-3 w-3 text-nx-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}