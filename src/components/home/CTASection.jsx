import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTASection({
  eyebrow = "Your next step",
  title = "Make your next AI move a meaningful one.",
  subtitle = "Bring your business challenge. Explore the way forward in a free technical consultation.",
  buttonText = "Discuss Your Priorities",
  buttonHref = "/company/contact",
}) {
  const v = useHomeVariants();
  return (
    <section className="relative overflow-hidden bg-nexus-navy section-pad">
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.div {...v.cta}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-nexus-cyan" />
            <span className="data-label !text-nexus-on-navy">{eyebrow}</span>
          </div>
          <h2 className="font-heading text-section-title font-semibold leading-tight tracking-[-0.02em] text-white text-balance">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body font-normal leading-relaxed text-nexus-on-navy">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                to={buttonHref}
                className="btn-cyan group inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold"
              >
                {buttonText}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}