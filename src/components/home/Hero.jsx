import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const HERO_VIDEO_URL = "https://media.base44.com/videos/public/6a7174dcea486fa038959595/479ec6fae_ai-robot.mp4";
const HERO_POSTER_URL = "https://media.base44.com/images/public/6a7174dcea486fa038959595/084a3bc48_download.jpg";

const EASE = [0.16, 1, 0.3, 1];
const AUDIENCE_TAGS = ["Startups", "Mid-sized companies", "Enterprises", "GCCs"];

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const gx = useSpring(mx, { stiffness: 60, damping: 20 });
  const gy = useSpring(my, { stiffness: 60, damping: 20 });
  const glowLeft = useTransform(gx, (v) => `${v}%`);
  const glowTop = useTransform(gy, (v) => `${v}%`);

  const handleMouse = (e) => {
    if (reduce || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  const fade = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouse}
      className="relative overflow-hidden pb-20 pt-[128px] lg:pb-28 lg:pt-[152px]"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Ambient drifting blobs */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "hsl(var(--aurora-cyan) / 0.10)" }}
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute right-10 top-40 h-80 w-80 rounded-full blur-3xl"
            style={{ background: "hsl(var(--aurora-blue) / 0.10)" }}
            animate={{ x: [0, -28, 0], y: [0, 24, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Mouse-follow radial glow */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            left: glowLeft,
            top: glowTop,
            background: "radial-gradient(circle, hsl(var(--aurora-cyan) / 0.14), transparent 70%)",
          }}
        />
      )}

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        {/* Left column */}
        <div>
          <motion.div {...fade(0)} className="mb-5">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-nexus-subtext">
              <Globe className="h-4 w-4" style={{ color: "hsl(var(--cyan))" }} />
              India · United States · Middle East
            </span>
          </motion.div>

          <motion.div {...fade(0.08)} className="data-label mb-4">Enterprise AI transformation</motion.div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight md:text-[3.2rem]">
            <motion.span {...fade(0.1)} className="block text-white">Turn AI ambition into</motion.span>
            <motion.span {...fade(0.2)} className="block">
              <span className="text-gradient">business advantage.</span>
            </motion.span>
          </h1>

          <motion.p
            {...fade(0.3)}
            className="mt-6 max-w-[480px] text-lg leading-relaxed"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Automate information-heavy work. Build intelligent products. Equip your people to deliver. Connect the strategy, skills and technology to make AI work for your business.
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to="/company/contact"
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                style={{ background: "var(--gradient-accent)", color: "hsl(var(--primary-foreground))", boxShadow: "var(--shadow-glow)" }}
              >
                Discuss Your AI Priorities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <Link
              to="/services"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-nexus-subtext transition-colors hover:border-[hsl(var(--cyan))] hover:text-white"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.p {...fade(0.55)} className="mt-5 text-sm text-nexus-subtext">
            Your priorities. Our technical expertise. Start with a free consultation.
          </motion.p>

          <motion.div {...fade(0.65)} className="mt-8 border-t border-nexus-border pt-6">
            <p className="text-sm text-nexus-muted">Ambitious startups. Established enterprises. Your next stage.</p>
            <div className="mt-3 flex flex-wrap gap-2">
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
          <div className="glass relative aspect-square rounded-3xl p-3">
            <div className="relative h-full w-full overflow-hidden rounded-2xl" style={{ background: "hsl(var(--navy))" }}>
              <video src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}