import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CtaCard from "@/components/ui/CtaCard";

export default function ServicesCTABar() {
  return (
    <section className="bg-white section-pad">
      <div className="page-container">
        <CtaCard
          eyebrow="YOUR NEXT STEP"
          title="Make your next AI move a meaningful one."
          subtitle="Bring your business challenge. Explore the way forward in a free technical consultation."
        >
          <Link
            to="/company/contact"
            className="btn-cyan group inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold"
          >
            Discuss Your Priorities
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </CtaCard>
      </div>
    </section>
  );
}