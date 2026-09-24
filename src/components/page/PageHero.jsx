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
  showScrollIndicator = true,
}) {
  const handleScrollDown = () => {
    window.scrollBy({
      top: window.innerHeight * 0.88,
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-bg relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-[72px] sm:pt-[80px] lg:pt-[88px]">
      {/* Ambient background glow accents */}
      <div className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[110px] -z-10" />
      <div className="pointer-events-none absolute left-1/4 -top-20 h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[100px] -z-10" />

      {/* Main content centered vertically in available viewport height */}
      <div className="page-container relative z-10 my-auto w-full py-5 sm:py-7 lg:py-9">
        {breadcrumb.length > 0 && (
          <nav className="mb-4 sm:mb-5 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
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
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {eyebrow && (
            <div className="mb-3 sm:mb-4 flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-nexus-muted">
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="max-w-3xl lg:max-w-4xl font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight text-white text-balance">
            {typeof title === "string" ? (
              <span className="headline-gradient">{title}</span>
            ) : (
              title
            )}
          </h1>

          {subtitle && (
            <p className="mt-4 sm:mt-5 max-w-2xl text-xs sm:text-sm md:text-base font-normal leading-[1.65] text-nexus-subtext text-pretty">
              {subtitle}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {primaryCta && (
                <Link
                  to={primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-nexus-brand px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium text-white transition-all shadow-[0_0_18px_rgba(31,202,227,0.25)] hover:shadow-[0_0_24px_rgba(31,202,227,0.4)] hover:scale-[1.02]"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.href?.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-nexus-border bg-nexus-card/80 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium text-white transition-all hover:bg-nexus-surface hover:border-nexus-cyan/40 hover:scale-[1.02]"
                  >
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    to={secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-nexus-border bg-nexus-card/80 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium text-white transition-all hover:bg-nexus-surface hover:border-nexus-cyan/40 hover:scale-[1.02]"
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
            <div className="mt-6 sm:mt-8">
              {children}
            </div>
          )}
        </motion.div>
      </div>

      {/* Deliberate 100vh Scroll Indicator */}
      {showScrollIndicator && (
        <div className="relative z-10 flex justify-center pb-6 pt-2 select-none">
          <button
            onClick={handleScrollDown}
            type="button"
            className="group inline-flex flex-col items-center gap-2 text-nexus-muted transition-colors hover:text-nexus-cyan focus:outline-none"
            aria-label="Scroll to explore page content"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-nexus-muted/80 transition-colors group-hover:text-nexus-cyan">
              Scroll to explore
            </span>
            <div className="relative flex h-8 w-5 items-start justify-center rounded-full border border-nexus-border/80 bg-nexus-card/60 p-1 backdrop-blur-sm transition-all duration-300 group-hover:border-nexus-cyan/60 group-hover:shadow-[0_0_15px_rgba(31,202,227,0.25)]">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-1 rounded-full bg-nexus-cyan shadow-[0_0_6px_rgba(31,202,227,0.8)]"
              />
            </div>
          </button>
        </div>
      )}
    </section>
  );
}