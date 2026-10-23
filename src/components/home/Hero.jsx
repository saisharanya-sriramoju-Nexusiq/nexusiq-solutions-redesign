import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const HERO_VIDEO_URL = "https://media.base44.com/videos/public/6a7174dcea486fa038959595/479ec6fae_ai-robot.mp4";
const HERO_POSTER_URL = "https://media.base44.com/images/public/6a7174dcea486fa038959595/084a3bc48_download.jpg";

const EASE = [0.16, 1, 0.3, 1];
export default function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } };

  return (
    <section className="hero-bg !border-b-0 relative overflow-hidden pb-20 pt-[80px] sm:pt-[84px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pb-0">
      <div className="page-container relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        {/* Left column */}
        <div>
          <motion.div {...fade(0)} className="mb-3">
            <span className="inline-flex items-center gap-2 rounded-md border border-nexus-border bg-white px-4 py-1.5 text-sm text-nexus-subtext">
              <Globe className="h-4 w-4 text-nexus-blue" />
              India · United States · Middle East
            </span>
          </motion.div>

          <motion.div {...fade(0.08)} className="data-label mb-2">Enterprise AI transformation</motion.div>

          <h1 className="heading-bar font-display text-hero-title font-semibold leading-[1.12] tracking-[-0.02em]">
            <motion.span {...fade(0.1)} className="block text-nexus-text">Turn AI ambition into</motion.span>
            <motion.span {...fade(0.2)} className="block">
              <span className="text-gradient">business advantage.</span>
            </motion.span>
          </h1>

          <motion.p
            {...fade(0.3)}
            className="mt-3 max-w-[580px] lg:max-w-[640px] text-[15px] md:text-base font-normal leading-[1.55] text-nexus-subtext"
          >
            Automate information-heavy work. Build intelligent products. Equip your people to deliver. Connect the strategy, skills and technology to make AI work for your business.
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-4 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to="/company/contact"
                className="btn-aurora hero-cta-primary group inline-flex items-center gap-2 px-8 py-4 text-lg font-medium"
              >
                Discuss Your AI Priorities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <Link
              to="/services"
              className="btn-outline-navy hero-cta-secondary inline-flex items-center gap-2 px-8 py-4 text-lg font-medium"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.p {...fade(0.55)} className="mt-4 text-sm md:text-base font-normal leading-relaxed text-nexus-muted">
            Your priorities. Our technical expertise. Start with a free consultation.
          </motion.p>

        </div>

        {/* Right column — card with hero video */}
        <motion.div {...fade(0.35)} className="relative">
          <div className="nx-card relative aspect-square p-3 mx-auto w-full max-w-[400px] lg:max-w-[70svh] lg:max-h-[70svh]">
            <div className="relative h-full w-full overflow-hidden rounded-lg" style={{ background: "var(--navy)" }}>
              <video src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} autoPlay muted loop playsInline className="h-full w-full object-contain" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}