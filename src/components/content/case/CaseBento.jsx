import { Layers, Building2, Briefcase, Lightbulb } from "lucide-react";

function Tile({ icon: Icon, label, value, className = "" }) {
  return (
    <div className={`rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all hover:border-nexus-cyan/40 hover:shadow-[0_8px_24px_rgba(0,22,90,0.08)] ${className}`}>
      <span className="nx-icon-tile"><Icon className="h-4 w-4" /></span>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-nexus-muted">{label}</p>
      <p className="mt-1 font-heading text-lg font-bold text-nexus-navy">{value}</p>
    </div>
  );
}

export default function CaseBento({ study, section }) {
  const domains = (study.domains || "").split(";").map((d) => d.trim()).filter(Boolean);
  return (
    <section className="bg-nexus-bg section-pad">
      <div className="page-container grid gap-4 md:grid-cols-3">
        {section && (
          <div className="rounded-2xl border border-nexus-cyan/30 bg-nexus-tint/60 p-6 sm:p-8 md:col-span-3">
            <span className="nx-icon-tile bg-nexus-card"><Lightbulb className="h-4 w-4" /></span>
            <h2 className="mt-4 font-heading text-xl font-bold text-nexus-navy sm:text-2xl">{section.heading}</h2>
            <ul className="mt-4 space-y-3">
              {section.items.map((t) => (
                <li key={t} className="flex gap-3 text-sm leading-relaxed text-nexus-subtext md:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-nexus-cyan" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
        {domains.map((d) => <Tile key={d} icon={Layers} label="Domain" value={d} />)}
        {study.industry && <Tile icon={Building2} label="Industry" value={study.industry} />}
        {study.client_name && <Tile icon={Briefcase} label="Client" value={study.client_name} />}
      </div>
    </section>
  );
}