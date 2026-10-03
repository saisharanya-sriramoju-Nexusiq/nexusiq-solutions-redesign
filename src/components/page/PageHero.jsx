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
      {/* Breadcrumb — left-aligned, sits just below the navbar */}
      {breadcrumb.length > 0 && (
        <div className="page-container relative z-10 mb-6 sm:mb-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 text-nexus-muted" />}
                {b.href ? (
                  <Link to={b.href} className="transition-colors hover:text-nexus-blue hover:underline">{b.label}</Link>
                ) : (
                  <span className="text-nexus-text">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        </div>
      )}

      {/* Main content — left-aligned */}
      <div className="page-container relative z-10 w-full text-left">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {eyebrow && (
            <div className="mb-3 sm:mb-4 flex items-center justify-start gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-nexus-muted">
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="heading-bar max-w-[900px] font-heading text-page-title font-semibold leading-[1.12] tracking-[-0.02em] text-nexus-text text-balance">
            {typeof title === "string" ? <span>{title}</span> : title}
          </h1>

          {subtitle && (
            <p className="mt-4 sm:mt-5 max-w-[720px] text-sm md:text-base font-normal leading-[1.65] text-nexus-subtext text-pretty">
              {subtitle}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-start gap-3.5 sm:gap-4">
              {primaryCta && (
                <Link
                  to={primaryCta.href}
                  className="btn-aurora inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.href?.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="btn-outline-navy inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium"
                  >
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    to={secondaryCta.href}
                    className="btn-outline-navy inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium"
                  >
                    {secondaryCta.text}
                  </Link>
                )
              )}
            </div>
          )}

          {supportingText && (
            <p className="mt-3.5 sm:mt-4 max-w-xl text-[11px] sm:text-xs leading-relaxed text-nexus-muted">
              {supportingText}
            </p>
          )}

          {children && (
            <div className="mt-6 sm:mt-8 flex flex-col items-start">
              {children}
            </div>
          )}
        </motion.div>
      </div>

    </section>
  );
}