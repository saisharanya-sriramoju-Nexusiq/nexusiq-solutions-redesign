import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import MagneticButton from "@/components/ui/MagneticButton";
import CtaCard from "@/components/ui/CtaCard";

export default function CTASection({
  eyebrow = "Your next step",
  title = "Make your next AI move a meaningful one.",
  subtitle = "Bring your business challenge. Explore the way forward in a free technical consultation.",
  buttonText = "Discuss Your Priorities",
  buttonHref = "/company/contact",
}) {
  const v = useHomeVariants();
  return (
    <section className="relative bg-white section-pad">
      <div className="page-container">
        <motion.div {...v.cta}>
          <CtaCard eyebrow={eyebrow} title={title} subtitle={subtitle}>
            <MagneticButton>
              <Link
                to={buttonHref}
                className="btn-cyan group inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold"
              >
                {buttonText}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
          </CtaCard>
        </motion.div>
      </div>
    </section>
  );
}