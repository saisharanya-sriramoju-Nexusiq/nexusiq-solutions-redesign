import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];
const D_NODE = 0.45;
const D_LINE = 0.75;

const STEPS = [
  {
    num: "01",
    title: "Understand",
    description:
      "Find the business problem, the workflow friction and the outcome that matters.",
  },
  {
    num: "02",
    title: "Define",
    description:
      "Choose the use case, agree the scope and decide how success will be evaluated.",
  },
  {
    num: "03",
    title: "Deliver",
    description:
      "Build with feedback, validate against the agreed criteria and prepare teams for adoption.",
  },
];

// Staged delays — node appears, then line draws toward the next node, then next node appears.
const DELAYS = [
  { node: 0, line: D_NODE },          // node 1 -> line to node 2
  { node: D_NODE + D_LINE, line: D_NODE + D_LINE }, // node 2 -> line to node 3
  { node: 2 * (D_NODE + D_LINE), line: null },      // node 3 (no outgoing line)
];
const BUTTON_DELAY = 2 * (D_NODE + D_LINE) + D_NODE + 0.15;

export default function ProcessHome() {
  const reduce = useReducedMotion();

  const nodeAnim = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: D_NODE, ease: EASE, delay },
        };

  const cardAnim = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: D_NODE, ease: EASE, delay },
        };

  const lineAnim = (delay) =>
    reduce
      ? { initial: { scaleX: 1 }, whileInView: { scaleX: 1 }, viewport: { once: true } }
      : {
          initial: { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: D_LINE, ease: EASE, delay },
        };

  const fadeUp = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.5, ease: EASE, delay },
        };

  return (
    <section id="process" className="relative overflow-hidden bg-[#03152D] py-28 lg:py-36">
      {/* Abstract organic blob — upper right, behind content, subtle parallax float */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute z-0 -right-[28%] -top-[18%] opacity-40 sm:opacity-60 md:-right-[12%] md:-top-[8%] md:opacity-90"
        animate={reduce ? undefined : { y: [0, -16, 0], x: [0, 8, 0] }}
        transition={reduce ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="660" height="580" viewBox="0 0 660 580" fill="none" className="block">
          <path
            d="M318 38 C436 28 556 92 596 208 C634 322 560 452 438 502 C316 552 174 508 112 406 C52 304 78 158 204 80 C244 56 282 46 318 38 Z"
            fill="#06203F"
          />
          <circle cx="524" cy="184" r="48" fill="#041A33" />
          <circle cx="524" cy="184" r="48" fill="none" stroke="#0a2c52" strokeWidth="1" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            {...fadeUp(0)}
            className="text-xs font-medium uppercase tracking-[0.28em] text-nexus-cyan/70"
          >
            From opportunity to adoption
          </motion.p>

          <motion.h2
            {...fadeUp(0.08)}
            className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Move from possibility to
            <br />
            <span className="text-nexus-cyan">a plan you can act on.</span>
          </motion.h2>

          <motion.p
            {...fadeUp(0.16)}
            className="mx-auto mt-6 max-w-[760px] text-lg leading-relaxed text-nexus-muted md:max-w-[820px]"
          >
            An AI initiative needs more than a compelling demo. Align the business problem, the data and
            the people who will use the solution.
          </motion.p>
        </div>

        {/* Connector timeline + cards */}
        <div className="relative mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:mt-28">
          {/* Connecting lines (desktop/tablet only) — sit behind circles, at circle vertical center (top-8 = 32px) */}
          <motion.div
            aria-hidden
            {...lineAnim(DELAYS[0].line)}
            style={{ transformOrigin: "left center" }}
            className="absolute left-[16.6667%] top-8 hidden h-[1.5px] w-[33.3333%] bg-nexus-cyan/50 md:block"
          />
          <motion.div
            aria-hidden
            {...lineAnim(DELAYS[1].line)}
            style={{ transformOrigin: "left center" }}
            className="absolute left-1/2 top-8 hidden h-[1.5px] w-[33.3333%] bg-nexus-cyan/50 md:block"
          />

          {STEPS.map((s, i) => (
            <div key={s.num} className="flex flex-col items-center md:items-stretch">
              {/* Timeline node */}
              <motion.div
                {...nodeAnim(DELAYS[i].node)}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-nexus-cyan bg-[#03152D] font-mono text-base font-bold text-white"
              >
                {s.num}
              </motion.div>

              {/* Card */}
              <motion.div
                {...cardAnim(DELAYS[i].node)}
                className="mt-6 w-full rounded-[14px] border border-nexus-border bg-nexus-card p-6"
              >
                <h3 className="font-heading text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Our Approach button — centered under all three cards */}
        <motion.div {...fadeUp(BUTTON_DELAY)} className="mt-8 flex justify-center">
          <Link
            to="/why-nexusiq/our-approach"
            className="group inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-all duration-300 hover:border-nexus-cyan hover:shadow-[0_0_24px_-4px_rgba(32,206,228,0.45)]"
          >
            Our Approach
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}