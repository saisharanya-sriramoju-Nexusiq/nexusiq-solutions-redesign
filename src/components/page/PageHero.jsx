import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function PageHero({ eyebrow, title, subtitle, breadcrumb = [] }) {
  return (
    <section className="relative overflow-hidden bg-nexus-bg pt-[140px] pb-16 lg:pt-[168px] lg:pb-24">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute left-1/2 top-24 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-nexus-brand/20 blur-[140px]" />
      <div className="absolute left-1/2 top-40 h-56 w-56 -translate-x-1/2 rounded-full bg-nexus-cyan/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
        {breadcrumb.length > 0 && (
          <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 text-nexus-muted/60" />}
                {b.href ? (
                  <Link to={b.href} className="transition-colors hover:text-nexus-cyan">{b.label}</Link>
                ) : (
                  <span className="text-nexus-subtext">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {eyebrow && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-nexus-highlight animate-breathe" />
              <span className="data-label !text-nexus-cyan">{eyebrow}</span>
            </div>
          )}
          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-5xl lg:text-6xl">
            <span className="headline-gradient">{title}</span>
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-nexus-subtext">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}