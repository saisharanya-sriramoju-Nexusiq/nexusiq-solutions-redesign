import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import MagneticButton from "@/components/ui/MagneticButton";
import CtaCard from "@/components/ui/CtaCard";
import { DecryptText } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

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
      <MascotAccent pose="success" side="right" delay={0.2} className="absolute bottom-10 right-[2.5%] z-20 hidden min-[1180px]:block" imgClass="h-[230px]" />
      <div className="page-container">
        <motion.div {...v.cta}>
          <CtaCard eyebrow={eyebrow} title={<DecryptText text={title} />} subtitle={subtitle}>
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