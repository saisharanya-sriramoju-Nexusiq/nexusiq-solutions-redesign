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
    <section className="nx-cta-bg relative overflow-hidden section-pad">
      <div aria-hidden className="nx-grid-texture pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-nx-accent/15 blur-[110px]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.div {...v.cta}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nx-accent/20 bg-nx-accent/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-nx-accent animate-breathe" />
            <span className="text-xs uppercase tracking-[0.18em] text-nx-accent">{eyebrow}</span>
          </div>
          <h2 className="nx-title-line font-heading text-section-title font-bold leading-tight tracking-tight text-balance">
            <span className="text-nx-text">{title}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body font-normal leading-relaxed text-nx-text2">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                to={buttonHref}
                className="nx-btn-primary group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg"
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