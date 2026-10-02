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
  children,
}) {
  return (
    <section className="nx-hero-bg relative overflow-hidden pt-[80px] sm:pt-[84px] pb-16">
      <div aria-hidden className="nx-grid-texture pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-nx-accent/10 blur-[110px]" />

      {/* Breadcrumb — left-aligned, sits just below the navbar */}
      {breadcrumb.length > 0 && (
        <div className="page-container relative z-10 mb-6 sm:mb-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-nx-text2">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 text-nx-muted" />}
                {b.href ? (
                  <Link to={b.href} className="transition-colors duration-250 hover:text-nx-accent">{b.label}</Link>
                ) : (
                  <span className="text-nx-text">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        </div>
      )}

      {/* Main content — sized to content, horizontally centered */}
      <div className="page-container relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {eyebrow && (
            <div className="mb-3 sm:mb-4 flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-nx-text2">
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="mx-auto max-w-[900px] font-heading text-page-title font-bold leading-[1.12] tracking-tight text-nx-text text-balance">
            {title}
          </h1>

          {subtitle && (
            <p className="mx-auto mt-4 sm:mt-5 max-w-[720px] text-xs sm:text-sm md:text-base font-normal leading-[1.65] text-nx-text2 text-pretty">
              {subtitle}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              {primaryCta && (
                <Link
                  to={primaryCta.href}
                  className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.href?.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="nx-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium"
                  >
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    to={secondaryCta.href}
                    className="nx-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium"
                  >
                    {secondaryCta.text}
                  </Link>
                )
              )}
            </div>
          )}

          {supportingText && (
            <p className="mx-auto mt-3.5 sm:mt-4 max-w-xl text-[11px] sm:text-xs leading-relaxed text-nx-text2">
              {supportingText}
            </p>
          )}

          {children && (
            <div className="mt-6 sm:mt-8 flex flex-col items-center">
              {children}
            </div>
          )}
        </motion.div>
      </div>

    </section>
  );
}