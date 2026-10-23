export default function CaseTimeline({ section }) {
  return (
    <section className="bg-nexus-surface section-pad">
      <div className="page-container">
        <h2 className="heading-bar font-heading text-section-title font-bold text-nexus-navy text-balance">
          {section.heading}
        </h2>
        <ol className="relative mt-8 max-w-3xl space-y-6 border-l-2 border-nexus-cyan/40 pl-8">
          {section.items.map((t, i) => (
            <li key={t} className="relative rounded-2xl border border-nexus-border bg-nexus-card p-5 shadow-[0_1px_2px_rgba(0,22,90,0.06)]">
              <span className="absolute -left-[49px] top-4 flex h-9 w-9 items-center justify-center rounded-full bg-nexus-navy text-xs font-bold text-white ring-4 ring-nexus-surface">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-nexus-subtext md:text-base">{t}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}