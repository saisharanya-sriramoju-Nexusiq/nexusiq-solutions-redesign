import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { EASE, DecryptText, spotlight } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const STEPS = [
  {
    num: "01",
    title: "Step 1: Understand.",
    description: "We find the business problem, the workflow pain, and the result that matters most.",
  },
  {
    num: "02",
    title: "Step 2: Plan.",
    description: "We choose the use case, agree on the scope, and decide how success will be measured.",
  },
  {
    num: "03",
    title: "Step 3: Build.",
    description: "We create the solution and test it with the people who will use it.",
  },
  {
    num: "04",
    title: "Step 4: Adopt.",
    description: "We train your team, support the launch, and help the tool become part of daily work.",
  },
];

/** Progress (0..1 along the timeline) at which the line reaches step i. */
const reach = (i) => 0.04 + i * 0.26;

/** One step: its node pops and fills when the drawn line reaches it, then its card rises in. */
function Step({ s, i, progress, reduce }) {
  const t = reach(i);
  const nodeOpacity = useTransform(progress, [t - 0.12, t], [0, 1]);
  const nodeScale = useTransform(progress, [t - 0.12, t], [0.85, 1]);
  const fill = useTransform(progress, [t, t + 0.1], [0, 1]);
  const cardOpacity = useTransform(progress, [t, t + 0.14], [0, 1]);
  const cardY = useTransform(progress, [t, t + 0.14], [24, 0]);

  return (
    <div className="flex flex-col items-center md:items-stretch">
      {/* Timeline node */}
      <motion.div
        style={reduce ? undefined : { opacity: nodeOpacity, scale: nodeScale }}
        className="relative flex h-16 w-16 items-center justify-center rounded-full border border-nexus-cyan bg-nexus-card font-mono text-base font-bold text-nexus-text"
      >
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { opacity: fill }}
          className="absolute inset-0 rounded-full bg-nexus-cyan/15"
        />
        {/* pulse ring that starts once the line has arrived */}
        <motion.span
          aria-hidden="true"
          style={reduce ? { opacity: 0 } : { opacity: fill }}
          className="nx-ping absolute inset-0 rounded-full border border-nexus-cyan"
        />
        <span className="relative">{s.num}</span>
      </motion.div>

      {/* Card */}
      <motion.div
        style={reduce ? undefined : { opacity: cardOpacity, y: cardY }}
        {...spotlight}
        className="nx-card nx-spotlight nx-scan mt-6 w-full overflow-hidden p-6"
      >
        <h3 className="font-heading text-lg font-semibold text-nexus-text md:text-xl">{s.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base">{s.description}</p>
      </motion.div>
    </div>
  );
}

export default function ProcessHome() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);

  // 0 when the timeline top is 78% down the viewport, 1 when its bottom reaches 62%
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 78%", "end 62%"] });
  const lineScale = useTransform(scrollYProgress, [reach(0), reach(3)], [0, 1]);

  const fadeUp = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.5, ease: EASE, delay },
        };

  return (
    <section id="process" className="process-home relative overflow-hidden bg-nexus-bg section-pad">
      {/* mascot in the empty side gutter beside the heading (wide screens only) */}
      <MascotAccent pose="calendar" side="right" className="absolute top-20 right-[2.5%] hidden min-[1180px]:block" imgClass="h-[190px]" />
      <div className="page-container relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-section-title font-semibold tracking-[-0.02em] text-nexus-text">
            <DecryptText text="A Clear Path from" />
            <br />
            <span className="headline-gradient">
              <DecryptText text="First Idea to Daily Use" delay={0.2} />
            </span>
          </h2>

          <motion.p
            {...fadeUp(0.2)}
            className="mx-auto mt-6 max-w-[760px] text-body font-normal leading-relaxed text-nexus-subtext md:max-w-[820px]"
          >
            A good plan matters more than a flashy demo. This is how we work with you:
          </motion.p>
        </div>

        {/* Scroll-drawn connector timeline + cards */}
        <div ref={timelineRef} className="relative mt-20 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8 lg:mt-28">
          {/* base track, always faintly visible (desktop/tablet only) */}
          <div
            aria-hidden="true"
            className="absolute left-8 top-8 hidden h-[1.5px] w-[calc(75%+24px)] bg-nexus-border md:block"
          />
          {/* the line that draws itself as you scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: reduce ? 1 : lineScale, transformOrigin: "left center" }}
            className="absolute left-8 top-8 hidden h-[2px] w-[calc(75%+24px)] bg-gradient-to-r from-nexus-cyan to-nexus-orange md:block"
          />

          {STEPS.map((s, i) => (
            <Step key={s.num} s={s} i={i} progress={scrollYProgress} reduce={reduce} />
          ))}
        </div>

        <motion.p {...fadeUp(0)} className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-nexus-subtext">
          If you are searching for an AI consulting firm in the USA that stays with you after launch, this is the approach we follow.
        </motion.p>

        {/* Our Approach button */}
        <motion.div {...fadeUp(0)} className="mt-8 flex justify-center">
          <Link
            to="/why-nexusiq/our-approach"
            className="btn-outline-navy group inline-flex items-center gap-2 px-8 py-4 text-lg font-medium"
          >
            See Our Approach
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
