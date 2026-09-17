import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

const STEPS = [
  {
    num: "01",
    title: "Understand and frame",
    description:
      "Clarify the business problem, the stakeholders, constraints and outcomes that matter.",
  },
  {
    num: "02",
    title: "Define",
    description:
      "Choose the right use case, align the scope and decide how success will be measured.",
  },
  {
    num: "03",
    title: "Deliver",
    description:
      "Build with feedback to validate the solution, establish governance and prepare teams for adoption.",
  },
];

export default function ProcessHome() {
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  const stepIn = (i) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.75, ease: EASE, delay: 0.15 + i * 0.18 },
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

        {/* Floating 3-step process — no cards, spread across width, lower portion */}
        <div className="mt-24 grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-12 lg:mt-32 lg:gap-24">
          {STEPS.map((s, i) => (
            <motion.div key={s.num} {...stepIn(i)} className="flex flex-col">
              <div className="font-mono text-sm font-medium tracking-[0.2em] text-nexus-cyan/70">
                {s.num}
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-nexus-muted">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Our Approach button — bottom left */}
        <motion.div {...fadeUp(0.3)} className="mt-16 lg:mt-24">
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