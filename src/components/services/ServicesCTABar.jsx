import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServicesCTABar() {
  return (
    <section className="bg-nexus-bg section-pad">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card p-8 lg:p-12">
        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="data-label !text-nexus-blue">YOUR NEXT STEP</span>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-nexus-navy md:text-3xl">
              Make your next AI move a meaningful one.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-nexus-muted md:text-base">
              Bring your business challenge. Explore the way forward in a free technical consultation.
            </p>
          </div>
          <Link
            to="/company/contact"
            className="btn-aurora group inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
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