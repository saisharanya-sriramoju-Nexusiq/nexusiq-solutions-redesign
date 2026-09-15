import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Play } from "lucide-react";

const HERO_VIDEO_URL = "https://media.base44.com/videos/public/6a7174dcea486fa038959595/479ec6fae_ai-robot.mp4";
const HERO_POSTER_URL = "https://media.base44.com/images/public/6a7174dcea486fa038959595/084a3bc48_download.jpg";

const EASE = [0.16, 1, 0.3, 1];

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
          <motion.div {...fade(0)} className="mb-7">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-nexus-subtext">
              <Sparkles className="h-4 w-4" style={{ color: "hsl(var(--cyan))" }} />
              Enterprise AI · Cloud · Digital Engineering
            </span>
          </motion.div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight md:text-[3.2rem]">
            <motion.span {...fade(0.1)} className="block text-white">Engineering</motion.span>
            <motion.span {...fade(0.2)} className="block text-white">
              <span className="text-gradient">Intelligent</span> Digital
            </motion.span>
            <motion.span {...fade(0.3)} className="block text-white">Transformation.</motion.span>
          </h1>

          <motion.p
            {...fade(0.4)}
            className="mt-6 max-w-[460px] text-lg leading-relaxed"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Helping enterprises accelerate innovation through AI, Cloud, Data Engineering, Digital Products, Automation, and Emerging Technologies.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/company/contact"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              style={{ background: "var(--gradient-accent)", color: "hsl(var(--primary-foreground))", boxShadow: "var(--shadow-glow)" }}
            >
              Start Your Transformation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-nexus-subtext transition-colors hover:border-[hsl(var(--cyan))] hover:text-white"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Right column — glass panel with hero media + floating stat card */}
        <motion.div {...fade(0.35)} className="relative">
          <div className="glass relative aspect-square rounded-3xl p-3">
            <div className="relative h-full w-full overflow-hidden rounded-2xl" style={{ background: "hsl(var(--navy))" }}>
              {HERO_VIDEO_URL ? (
                <video src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} autoPlay muted loop playsInline className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center">
                  <Play className="h-10 w-10" style={{ color: "hsl(var(--cyan) / 0.7)" }} />
                  <p className="mt-3 max-w-[220px] text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                    Upload your hero video to replace this preview
                  </p>
                </div>
              )}
            </div>

            {/* Floating stat card */}
            <motion.div
              className="glass absolute -bottom-6 -left-6 rounded-2xl p-4"
              animate={reduce ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="font-display text-3xl font-bold text-white">99.9%</div>
              <div className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                Platform availability
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}