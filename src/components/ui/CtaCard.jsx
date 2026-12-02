/* Shared closing-CTA card: navy card that wraps only the content, sized by its text. */
export default function CtaCard({ eyebrow, title, subtitle, headingRef, subtitleRef, children }) {
  return (
    <div
      className="cta-card mx-auto flex w-fit max-w-full flex-col items-center rounded-[20px] bg-nexus-navy text-center shadow-[0_12px_32px_rgba(0,22,90,0.12)]"
      style={{
        padding: "clamp(1.75rem, 1.1rem + 2.6vw, 4rem) clamp(1.25rem, 0.6rem + 3.2vw, 4.5rem)",
        border: "1px solid rgb(var(--nx-cyan-rgb) / 0.25)",
      }}
    >
      {eyebrow && (
        <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-md border border-white/20 px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-nexus-cyan" />
          <span className="data-label !text-nexus-on-navy">{eyebrow}</span>
        </div>
      )}
      <h2
        ref={headingRef}
        className="max-w-2xl break-words font-heading text-section-title font-semibold leading-tight tracking-[-0.02em] text-white text-balance"
      >
        {title}
      </h2>
      {subtitle && (
        <p ref={subtitleRef} className="mt-5 max-w-xl break-words text-body font-normal leading-relaxed text-nexus-on-navy">
          {subtitle}
        </p>
      )}
      <div className="mt-8 flex max-w-full flex-wrap items-center justify-center gap-4">{children}</div>
    </div>
  );
}
