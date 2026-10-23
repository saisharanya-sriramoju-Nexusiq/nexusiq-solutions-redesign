import { CheckCircle2 } from "lucide-react";

export default function CaseOutcomes({ section }) {
  return (
    <section className="bg-nexus-navy section-pad">
      <div className="page-container">
        <h2 className="font-heading text-section-title font-bold text-white text-balance">{section.heading}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {section.items.map((t) => (
            <div key={t} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <CheckCircle2 className="h-6 w-6 text-nexus-cyan" />
              <p className="mt-4 text-sm leading-relaxed text-nexus-on-navy md:text-base">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}