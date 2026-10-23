export default function CaseChallenge({ section }) {
  return (
    <section className="bg-nexus-bg section-pad">
      <div className="page-container grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 className="heading-bar font-heading text-section-title font-bold text-nexus-navy text-balance">
          {section.heading}
        </h2>
        <div className="space-y-4 rounded-2xl border border-nexus-border bg-nexus-surface p-6 sm:p-8">
          {section.items.map((t) => (
            <p key={t} className="text-base leading-relaxed text-nexus-subtext md:text-lg">{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}