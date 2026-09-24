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
    <section className="relative overflow-hidden aurora-glow py-28 lg:py-36">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.div {...v.cta}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-nexus-highlight animate-breathe" />
            <span className="data-label !text-nexus-cyan">{eyebrow}</span>
          </div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold leading-tight tracking-tight text-balance">
            <span className="headline-gradient">{title}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg md:text-xl font-normal leading-relaxed text-gray-300">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                to={buttonHref}
                className="btn-aurora group inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-medium"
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