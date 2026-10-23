import { Target, Settings, TrendingUp, Lightbulb } from "lucide-react";

const ICONS = [Target, Settings, TrendingUp, Lightbulb];

export default function CaseSections({ sections }) {
  return (
    <section className="bg-nexus-bg section-pad">
      <div className="page-container space-y-4">
        {sections.map((s, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div key={s.heading} className="flex gap-5 rounded-2xl border border-nexus-border bg-nexus-card p-5 shadow-[0_1px_2px_rgba(0,22,90,0.06)] sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-nexus-tint text-nexus-blue">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold text-nexus-navy md:text-xl">{s.heading}</h2>
                <div className="mt-2 space-y-2 text-sm leading-relaxed text-nexus-subtext md:text-base">
                  {s.items.map((t) => <p key={t}>{t}</p>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}