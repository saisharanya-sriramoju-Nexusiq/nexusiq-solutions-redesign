import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

// Wraps a primary CTA so it subtly follows the cursor (magnetic) and lifts on
// hover. Disabled entirely under prefers-reduced-motion. Used for the primary
// gradient CTAs across the Home page for consistent interaction.
export default function MagneticButton({
  children,
  className = "",
  scale = 1.03,
  strength = 0.25,
  ...props
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  if (reduce) {
    return (
      <div className={`inline-flex ${className}`} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x: sx, y: sy }}
      whileHover={{ scale }}
      transition={{ scale: { duration: 0.3, ease: EASE } }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}