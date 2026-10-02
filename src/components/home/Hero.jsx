import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import HeroDataFlow from "@/components/home/HeroDataFlow";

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
    <section className="nx-hero-bg relative overflow-hidden pb-20 pt-[80px] sm:pt-[84px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pb-0">
      <div aria-hidden className="nx-grid-texture pointer-events-none absolute inset-0" />
      <HeroDataFlow />

      <div className="page-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        {/* Left column */}
        <div>
          <motion.div {...fade(0)} className="mb-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-nx-accent/[0.16] bg-nx-surface/70 px-4 py-1.5 text-sm text-nx-text2">
              <Globe className="h-4 w-4 text-nx-accent" />
              India · United States · Middle East
            </span>
          </motion.div>

          <motion.div {...fade(0.08)} className="mb-2 text-xs uppercase tracking-[0.18em] text-nx-text2">Enterprise AI transformation</motion.div>

          <h1 className="font-display text-hero-title font-bold leading-tight tracking-tight">
            <motion.span {...fade(0.1)} className="block text-nx-text">Turn AI ambition into</motion.span>
            <motion.span {...fade(0.2)} className="block">
              <span className="nx-gradient-text">business advantage.</span>
            </motion.span>
          </h1>

          <motion.p
            {...fade(0.3)}
            className="mt-3 max-w-[580px] lg:max-w-[640px] text-[15px] md:text-base font-normal leading-[1.55] text-nx-text2"
          >
            Automate information-heavy work. Build intelligent products. Equip your people to deliver. Connect the strategy, skills and technology to make AI work for your business.
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-4 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to="/company/contact"
                className="nx-btn-primary group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg"
              >
                Discuss Your AI Priorities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <Link
              to="/services"
              className="nx-btn-secondary inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-medium"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.p {...fade(0.55)} className="mt-4 text-sm md:text-base font-normal leading-relaxed text-nx-text2">
            Your priorities. Our technical expertise. Start with a free consultation.
          </motion.p>

        </div>

        {/* Right column — framed hero video with soft cyan glow */}
        <motion.div {...fade(0.35)} className="relative">
          <div
            aria-hidden
            className="nx-glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] rounded-full bg-nx-accent/25 blur-[90px]"
          />
          <div className="relative mx-auto aspect-square w-full max-w-[400px] rounded-2xl border border-nx-accent/[0.16] bg-nx-surface/60 p-3 shadow-nx-glow lg:max-h-[70svh] lg:max-w-[70svh]">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-nx-base">
              <video src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} autoPlay muted loop playsInline className="h-full w-full object-contain" />
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-nx-brand/40 via-transparent to-nx-base/60" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}