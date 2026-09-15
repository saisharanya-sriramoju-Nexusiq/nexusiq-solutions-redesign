import { useReducedMotion } from "framer-motion";

// Shared entrance-motion presets for the Home page sections.
// Matches the Hero's easing [0.16, 1, 0.3, 1] and respects prefers-reduced-motion
// by collapsing every animation to a near-instant, no-translate state.
export const EASE = [0.16, 1, 0.3, 1];
const VIEWPORT = { once: true, margin: "-100px" };

export function useHomeVariants() {
  const reduce = useReducedMotion();

  if (reduce) {
    return {
      // Section heading + intro: no movement, instant.
      heading: {
        initial: { opacity: 1, y: 0 },
        whileInView: { opacity: 1, y: 0 },
        viewport: VIEWPORT,
        transition: { duration: 0 },
      },
      // Stagger container: start at "show" so children never sit at hidden.
      container: {
        variants: { hidden: {}, show: { transition: { staggerChildren: 0 } } },
        initial: "show",
        whileInView: "show",
        viewport: VIEWPORT,
      },
      // Item: hidden === show (no translate).
      item: {
        variants: { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } },
      },
      // Final CTA: no movement, instant.
      cta: {
        initial: { opacity: 1, y: 0, scale: 1 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: VIEWPORT,
        transition: { duration: 0 },
      },
    };
  }

  return {
    heading: {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: VIEWPORT,
      transition: { duration: 0.6, ease: EASE },
    },
    container: {
      variants: { hidden: {}, show: { transition: { staggerChildren: 0.09 } } },
      initial: "hidden",
      whileInView: "show",
      viewport: VIEWPORT,
    },
    item: {
      variants: {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      },
    },
    cta: {
      initial: { opacity: 0, y: 24, scale: 0.97 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      viewport: VIEWPORT,
      transition: { duration: 0.7, ease: EASE },
    },
  };
}