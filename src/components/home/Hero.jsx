import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const HERO_VIDEO_URL = "https://media.base44.com/videos/public/6a7174dcea486fa038959595/479ec6fae_ai-robot.mp4";
const HERO_POSTER_URL = "https://media.base44.com/images/public/6a7174dcea486fa038959595/084a3bc48_download.jpg";

const EASE = [0.16, 1, 0.3, 1];
const AUDIENCE_TAGS = ["Enterprises", "GCCs", "Mid-sized companies", "Startups"];

export default function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } };

  return (
    <section className="hero-bg relative overflow-hidden pb-28 pt-[150px] lg:pb-36 lg:pt-[176px]">
      <div className="page-container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Left column */}
        <div className="lg:-translate-y-4">
          <motion.div {...fade(0)} className="mb-6">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-nexus-subtext">
              <Globe className="h-4 w-4" style={{ color: "var(--cyan)" }} />
              India · United States · Middle East
            </span>
          </motion.div>

          <motion.div {...fade(0.08)} className="data-label mb-5">Enterprise AI transformation</motion.div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
            <motion.span {...fade(0.1)} className="block text-white">Turn AI ambition into</motion.span>
            <motion.span {...fade(0.2)} className="block">
              <span className="text-gradient">business advantage.</span>
            </motion.span>
          </h1>

          <motion.p
            {...fade(0.3)}
            className="mt-8 max-w-[580px] lg:max-w-[640px] text-lg md:text-xl font-normal leading-relaxed text-gray-300"
          >
            Automate information-heavy work. Build intelligent products. Equip your people to deliver. Connect the strategy, skills and technology to make AI work for your business.
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to="/company/contact"
                className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-medium"
                style={{ background: "var(--gradient-accent)", color: "var(--primary-foreground)", boxShadow: "var(--shadow-glow)" }}
              >
                Discuss Your AI Priorities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <Link
              to="/services"
              className="glass inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-medium text-nexus-subtext transition-colors hover:border-[color:var(--cyan)] hover:text-white"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.p {...fade(0.55)} className="mt-8 text-sm md:text-base font-normal leading-relaxed text-nexus-subtext">
            Your priorities. Our technical expertise. Start with a free consultation.
          </motion.p>

          <motion.div {...fade(0.65)} className="mt-8 border-t border-nexus-border pt-6">
            <p className="text-sm md:text-base font-normal leading-relaxed text-nexus-muted">Ambitious startups. Established enterprises. Your next stage.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {AUDIENCE_TAGS.map((t) => (
                <span key={t} className="rounded-full border border-nexus-border bg-nexus-card px-3 py-1 text-xs text-nexus-subtext">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right column — glass panel with hero video */}
        <motion.div {...fade(0.35)} className="relative">
          <div className="glass relative aspect-square rounded-3xl p-3 scale-[0.94]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl" style={{ background: "var(--navy)" }}>
              <video src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}