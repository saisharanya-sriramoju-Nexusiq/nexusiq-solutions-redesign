import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CaseCta({ cta }) {
  return (
    <section className="bg-nexus-surface section-pad">
      <div className="page-container">
        <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-nexus-cyan/30 bg-nexus-card p-8 text-center sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-nexus-navy">{cta.title}</h2>
          <p className="text-sm leading-relaxed text-nexus-subtext md:text-base">{cta.description}</p>
          <Link to={cta.buttonHref} className="btn-aurora inline-flex items-center gap-2 px-6 py-3 text-sm font-medium !text-white">
            {cta.buttonText}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {cta.supportingText && <p className="text-xs text-nexus-muted">{cta.supportingText}</p>}
        </div>
      </div>
    </section>
  );
}