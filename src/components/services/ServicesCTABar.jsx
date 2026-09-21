import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServicesCTABar() {
  return (
    <section className="bg-nexus-bg px-6 pb-24 lg:px-10">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card p-8 lg:p-12">
        {/* Subtle decorative curved line + glowing dots */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full text-nexus-cyan/30"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0 168 C 260 120, 460 196, 720 138 S 1080 96, 1200 122"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="320" cy="134" r="9" className="fill-nexus-cyan/15" />
          <circle cx="320" cy="134" r="3" className="fill-nexus-cyan" />
          <circle cx="940" cy="116" r="9" className="fill-nexus-cyan/15" />
          <circle cx="940" cy="116" r="3" className="fill-nexus-cyan" />
        </svg>

        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="data-label !text-nexus-cyan">YOUR NEXT STEP</span>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-white md:text-3xl">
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
    </section>
  );
}