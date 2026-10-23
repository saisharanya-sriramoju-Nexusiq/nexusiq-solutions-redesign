import { Camera, ScanText, Database, ShieldCheck, Eye, AlertTriangle } from "lucide-react";

const ICONS = { Camera, ScanText, Database, ShieldCheck, Eye, AlertTriangle };

export function Timeline({ steps }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
      <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-nexus-border md:block" aria-hidden />
      <div className="absolute bottom-5 left-5 top-5 w-px bg-nexus-border md:hidden" aria-hidden />
      {steps.map((s, i) => {
        const Icon = ICONS[s.icon] || Camera;
        return (
          <li key={s.title} className="relative flex gap-4 md:block">
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nexus-navy text-sm font-semibold !text-white">
              {i + 1}
            </span>
            <div className="md:mt-4">
              <Icon className="mb-2 h-5 w-5 text-nexus-blue" />
              <h3 className="font-heading text-base font-semibold text-nexus-navy">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-nexus-subtext">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Bento({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((c, i) => {
        const Icon = ICONS[c.icon] || Eye;
        return (
          <div key={c.title} className={`nx-card p-6 ${i === 0 ? "lg:col-span-2" : ""}`}>
            <span className="nx-icon-tile"><Icon className="h-4 w-4" /></span>
            <h3 className="mt-4 font-heading text-base font-semibold text-nexus-navy">{c.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-nexus-subtext">{c.text}</p>
          </div>
        );
      })}
    </div>
  );
}