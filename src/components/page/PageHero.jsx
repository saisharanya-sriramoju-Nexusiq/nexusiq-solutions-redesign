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
    <section className="hero-bg relative overflow-hidden pt-[80px] sm:pt-[84px] pb-16">
      {/* Ambient background glow accents and dot texture */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 -z-10" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-nexus-cyan/10 blur-[110px] animate-hero-glow -z-10" />
      <div className="pointer-events-none absolute left-1/4 -top-20 h-[300px] w-[300px] rounded-full bg-nexus-brand/15 blur-[100px] -z-10" />

      {/* Breadcrumb — left-aligned, sits just below the navbar */}
      {breadcrumb.length > 0 && (
        <div className="page-container relative z-10 mb-6 sm:mb-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 text-nexus-faint" aria-hidden="true" />}
                {b.href ? (
                  <Link to={b.href} className="transition-colors hover:text-nexus-cyan">{b.label}</Link>
                ) : (
                  <span className="text-nexus-subtext" aria-current="page">{b.label}</span>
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
            <div className="mb-3 sm:mb-4 flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-nexus-cyan">
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="mx-auto max-w-[900px] font-heading text-page-title font-semibold text-nexus-text text-balance">
            {typeof title === "string" ? (
              <span className="headline-gradient">{title}</span>
            ) : (
              title
            )}
          </h1>

          {subtitle && (
            <p className="mx-auto mt-4 sm:mt-5 max-w-[720px] text-base md:text-lg font-normal leading-[1.6] text-nexus-muted text-pretty">
              {subtitle}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              {primaryCta && (
                <Link
                  to={primaryCta.href}
                  className="btn-primary px-6 py-3 text-sm"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.href?.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="btn-secondary px-6 py-3 text-sm"
                  >
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    to={secondaryCta.href}
                    className="btn-secondary px-6 py-3 text-sm"
                  >
                    {secondaryCta.text}
                  </Link>
                )
              )}
            </div>
          )}

          {supportingText && (
            <p className="mx-auto mt-4 max-w-xl text-xs sm:text-sm leading-relaxed text-nexus-muted">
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