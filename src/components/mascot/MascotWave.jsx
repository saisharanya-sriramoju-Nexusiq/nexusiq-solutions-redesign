import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { mascot } from "./mascots";

const EASE = [0.16, 1, 0.3, 1];
const SPARKS = [
  { x: -170, y: -70, s: 10, d: 0 },
  { x: 175, y: -100, s: 14, d: 0.6 },
  { x: -190, y: 50, s: 8, d: 1.2 },
  { x: 190, y: 70, s: 11, d: 0.3 },
  { x: -100, y: -170, s: 9, d: 0.9 },
  { x: 110, y: -180, s: 7, d: 1.5 },
];

/**
 * Option A - "Hello": the waving mascot springs in, bobs on a soft shadow, gives a periodic wave-wiggle,
 * tilts in 3D toward the cursor, and is ringed by pulsing light and rising sparks.
 */
export default function MascotWave() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 15 });
  const sy = useSpring(my, { stiffness: 110, damping: 15 });
  const rotateY = useTransform(sx, [-1, 1], [-18, 18]);
  const rotateX = useTransform(sy, [-1, 1], [12, -12]);
  const glowX = useTransform(sx, [-1, 1], [-26, 26]);
  const glowY = useTransform(sy, [-1, 1], [-16, 16]);

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const loop = (duration, delay = 0) => (reduce ? {} : { duration, repeat: Infinity, ease: "easeInOut", delay });

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative flex h-[480px] items-center justify-center overflow-hidden rounded-3xl border border-nexus-border bg-nexus-surface"
    >
      {/* pulsing light rings that drift with the cursor */}
      <motion.div style={{ x: glowX, y: glowY }} className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-nexus-cyan/40"
            style={{ width: 220 + i * 120, height: 220 + i * 120 }}
            animate={reduce ? { opacity: 0.35 } : { scale: [0.94, 1.06, 0.94], opacity: [0.15 + i * 0.05, 0.5 - i * 0.1, 0.15 + i * 0.05] }}
            transition={loop(4 + i * 0.8, i * 0.5)}
          />
        ))}
        <span className="absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgb(var(--nx-cyan-rgb)/0.28),transparent_68%)] blur-2xl" />
      </motion.div>

      {/* rising sparks */}
      {SPARKS.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-nexus-cyan shadow-[0_0_14px_3px_rgb(var(--nx-cyan-rgb)/0.55)]"
          style={{ width: p.s, height: p.s, marginLeft: p.x, marginTop: p.y }}
          animate={reduce ? { opacity: 0.6 } : { y: [0, -30, 0], opacity: [0, 1, 0], scale: [0.5, 1.1, 0.5] }}
          transition={loop(3.2, p.d)}
        />
      ))}

      <div className="relative" style={{ perspective: 900 }}>
        {/* ground shadow that breathes opposite to the bob */}
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-5 left-1/2 h-5 w-44 rounded-full bg-[rgb(var(--nx-navy-rgb)/0.35)] blur-md"
          style={{ x: "-50%" }}
          animate={reduce ? {} : { scaleX: [1, 0.78, 1], opacity: [0.9, 0.5, 0.9] }}
          transition={loop(3.6)}
        />
        <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 90, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 140, damping: 13, mass: 0.9 }}
          >
            <motion.div animate={reduce ? {} : { y: [0, -16, 0] }} transition={loop(3.6)}>
              {/* the wave: a quick wiggle every few seconds */}
              <motion.div
                style={{ transformOrigin: "50% 90%" }}
                animate={reduce ? {} : { rotate: [0, 0, -5, 5, -4, 3, 0, 0], scale: [1, 1, 1.04, 1.04, 1.03, 1.02, 1, 1] }}
                transition={reduce ? {} : { duration: 5.4, times: [0, 0.4, 0.46, 0.53, 0.6, 0.67, 0.75, 1], repeat: Infinity, ease: EASE }}
              >
                <img src={mascot("hi")} alt="NexusIQ mascot waving hello" draggable={false} className="h-[340px] w-auto select-none drop-shadow-[0_18px_28px_rgba(0,22,90,0.22)]" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
