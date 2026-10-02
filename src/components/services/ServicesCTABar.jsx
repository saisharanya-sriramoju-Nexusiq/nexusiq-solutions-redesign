import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServicesCTABar() {
  return (
    <section className="bg-nx-alt section-pad">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8 lg:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-nx-accent/10 blur-[80px]" />
          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.18em] text-nx-accent">YOUR NEXT STEP</span>
              <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-nx-text md:text-3xl">
                Make your next AI move a meaningful one.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-nx-text2 md:text-base">
                Bring your business challenge. Explore the way forward in a free technical consultation.
              </p>
            </div>
            <Link
              to="/company/contact"
              className="nx-btn-primary group inline-flex shrink-0 items-center gap-2 rounded-xl px-7 py-4 text-sm"
            >
              Discuss Your Priorities
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}