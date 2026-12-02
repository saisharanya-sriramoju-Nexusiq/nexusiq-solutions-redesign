import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { mascot } from "./mascots";

// squash-and-stretch hop, and a waving wobble pivoting at the feet
const HOP = { y: [0, -26, 0, -9, 0], scaleY: [1, 1.07, 0.93, 1.02, 1], scaleX: [1, 0.96, 1.05, 0.99, 1], transition: { duration: 0.9, ease: "easeOut" } };
const WAVE = { rotate: [0, -7, 7, -6, 5, -3, 0], transition: { duration: 1.3, ease: "easeInOut" } };
const SPARKS = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return { x: Math.cos(a) * 70, y: Math.sin(a) * 60 - 30 };
});

/**
 * A NexusIQ mascot pose used as a page accent. It:
 *  - slides in once as it scrolls into view (from its own `side`, or rising from below)
 *  - floats gently, drifts slightly with scroll (parallax) and leans toward the cursor in 3D
 *  - does a small `gesture` (hop or wave) every few seconds, hops on hover and bursts sparkles on click
 * Decorative by default (empty alt); pass `alt` when the pose carries meaning.
 * Reduced motion: static image, no float, lean, parallax or gestures.
 * `className` positions the wrapper, `imgClass` sizes the image.
 */
export default function MascotAccent({ pose, alt = "", className = "", imgClass = "h-[260px]", delay = 0, flip = false, float = true, side = null, gesture = "hop" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-10% 0px -10% 0px" });
  const controls = useAnimationControls();
  const busy = useRef(false);
  const [bursts, setBursts] = useState(0);

  // scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const py = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [34, -34]);

  // lean toward the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 14 });
  const sy = useSpring(my, { stiffness: 90, damping: 14 });
  const rotateY = useTransform(sx, [-1, 1], [-16, 16]);
  const rotateX = useTransform(sy, [-1, 1], [9, -9]);
  const lean = useTransform(sx, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (reduce || !inView) return undefined;
    const move = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / Math.max(window.innerWidth * 0.5, 1);
      const dy = (e.clientY - (r.top + r.height / 2)) / Math.max(window.innerHeight * 0.5, 1);
      mx.set(Math.max(-1, Math.min(1, dx * 1.4)));
      my.set(Math.max(-1, Math.min(1, dy * 1.4)));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, inView, mx, my]);

  const play = (kind) => {
    if (reduce || busy.current) return;
    busy.current = true;
    controls.start(kind === "wave" ? WAVE : HOP).then(() => {
      busy.current = false;
    });
  };

  // a gesture every few seconds (random timing so the robots never move in sync)
  useEffect(() => {
    if (reduce || !inView || gesture === "none") return undefined;
    let t;
    const schedule = (first) => {
      t = setTimeout(() => {
        play(gesture);
        schedule(false);
      }, first ? 1500 + delay * 1000 + Math.random() * 1500 : 4500 + Math.random() * 4500);
    };
    schedule(true);
    return () => clearTimeout(t);
    // play only touches refs and the stable controls object
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, inView, gesture, delay]);

  const off = side === "left" ? { x: -90, y: 20 } : side === "right" ? { x: 90, y: 20 } : { x: 0, y: 60 };

  return (
    <motion.div
      ref={ref}
      aria-hidden={alt ? undefined : true}
      className={`pointer-events-none select-none ${className}`}
      initial={reduce ? false : { opacity: 0, ...off, scale: 0.85 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 120, damping: 13, delay }}
    >
      <motion.div style={{ y: py }}>
        <motion.div style={{ rotateY, rotateX, x: lean, transformPerspective: 800 }}>
          <motion.div
            animate={controls}
            style={{ transformOrigin: "50% 92%" }}
            className="pointer-events-auto relative cursor-pointer"
            onPointerEnter={() => play(gesture === "wave" ? "wave" : "hop")}
            onClick={() => {
              play("hop");
              if (!reduce) setBursts((b) => b + 1);
            }}
          >
            <div className={flip ? "-scale-x-100" : ""}>
              <motion.img
                src={mascot(pose)}
                alt={alt}
                draggable={false}
                className={`w-auto max-w-none ${imgClass} drop-shadow-[0_16px_24px_rgba(0,22,90,0.22)]`}
                animate={reduce || !float ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay }}
              />
            </div>
            {bursts > 0 && !reduce && (
              <span key={bursts} className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
                {SPARKS.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-nexus-cyan shadow-[0_0_10px_2px_rgb(var(--nx-cyan-rgb)/0.6)]"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.2 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}
              </span>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
