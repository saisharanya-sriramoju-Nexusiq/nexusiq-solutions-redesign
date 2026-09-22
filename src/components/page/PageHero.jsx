import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb = [],
  primaryCta,
  secondaryCta,
  supportingText,
}) {
  return (
    <section className="hero-bg relative overflow-hidden pt-[140px] pb-16 lg:pt-[168px] lg:pb-24">
      <div className="page-container relative">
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

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryCta && (
                <Link
                  to={primaryCta.href}
                  className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.href?.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full border border-nexus-border bg-nexus-card px-6 py-3 text-sm font-medium text-white transition-colors hover:border-nexus-cyan/30"
                  >
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    to={secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full border border-nexus-border bg-nexus-card px-6 py-3 text-sm font-medium text-white transition-colors hover:border-nexus-cyan/30"
                  >
                    {secondaryCta.text}
                  </Link>
                )
              )}
            </div>
          )}
          {supportingText && (
            <p className="mt-3 text-xs text-nexus-muted">
              {supportingText}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}