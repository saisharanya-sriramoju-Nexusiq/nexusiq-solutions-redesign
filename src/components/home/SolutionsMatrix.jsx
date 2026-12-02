import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import SolutionsOrbital from "./SolutionsOrbital";
import { DecryptText } from "./starterMotion";

// cyan marker behind the phrase (same look as the stall section)
const Hl = ({ children }) => (
  <mark className="rounded-sm bg-no-repeat px-[0.12em] font-semibold text-nexus-text" style={{ backgroundColor: "transparent", backgroundImage: "linear-gradient(rgb(var(--nx-cyan-rgb) / 0.38), rgb(var(--nx-cyan-rgb) / 0.38))", backgroundSize: "100% 42%", backgroundPosition: "0 90%" }}>
    {children}
  </mark>
);

// The chores from the opening line, each paired with the solution that fixes it.
// NOTE: the pairings are new copy (not in the original text) and need your sign-off.
const CHORES = [
  { t: "Searching old files.", fix: "Generative AI" },
  { t: "Retyping data.", fix: "Intelligent Automation" },
  { t: "Checking the same documents again and again.", fix: "Computer Vision" },
];

/** A chore card that swaps into the solution that fixes it, on a loop. Pauses on hover; static for reduced motion. */
function ChoreFlip() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (reduce || hold) return undefined;
    const id = setInterval(() => setI((x) => (x + 1) % CHORES.length), 3200);
    return () => clearInterval(id);
  }, [reduce, hold]);
  const c = CHORES[i];
  const slide = (d) => ({ initial: reduce ? false : { opacity: 0, x: d * 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: d * -20 }, transition: { duration: 0.3 } });
  return (
    <div className="mt-4 grid max-w-lg items-center gap-2 md:grid-cols-[1fr_auto_1fr]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} aria-live="polite">
      <div className="rounded-xl border border-dashed border-nexus-border px-4 py-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nexus-muted">The chore</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={i} {...slide(-1)} className="mt-1 min-h-[2.6rem] text-[15px] font-semibold leading-snug text-nexus-subtext">{c.t}</motion.p>
        </AnimatePresence>
      </div>
      <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-nexus-cyan text-white shadow-[0_0_0_4px_rgb(var(--nx-cyan-rgb)/0.16)]" aria-hidden="true">
        <ArrowRight className="hidden h-4 w-4 md:block" />
        <ArrowDown className="h-4 w-4 md:hidden" />
      </span>
      <div className="rounded-xl border-2 border-nexus-cyan bg-[var(--nx-white)] px-4 py-3 shadow-[0_18px_36px_-22px_rgb(var(--nx-cyan-rgb)/0.55)]">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nexus-blue">What fixes it</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={i} {...slide(1)} className="mt-1 min-h-[2.6rem] text-[15px] font-semibold leading-snug text-nexus-text">{c.fix}</motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function SolutionsMatrix() {
  const v = useHomeVariants();

  return (
    <section id="solutions" className="relative overflow-hidden bg-nexus-surface py-5">
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left column — eyebrow, heading, subtitle, CTA (unchanged) */}
          <motion.div {...v.heading} className="lg:pr-4">
            <div className="data-label mb-3">Practical AI Solutions</div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-[-0.02em] text-balance">
              <span className="headline-gradient">
                <DecryptText text="AI Solutions That Fix Everyday Work" />
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-lg font-medium leading-[1.5] text-nexus-text">
              Every business has tasks that eat up hours. {CHORES.map((c, k) => (<span key={k}><Hl>{c.t}</Hl>{k < 2 ? " " : ""}</span>))}
            </p>
            <ChoreFlip />
            <p className="mt-4 max-w-lg text-base leading-relaxed text-nexus-subtext">
              As an AI solutions company, we focus on this kind of work first. <b className="font-semibold text-nexus-text">Here is what we build:</b>
            </p>
            <p className="mt-3 max-w-lg border-l-2 border-nexus-cyan/60 pl-4 text-[13px] leading-[1.55] text-nexus-muted">
              You do not need to adopt everything at once. Most teams start with one solution and grow from there. Some begin with AI Integration Services USA to connect AI to the systems they already use. Others start with Machine Learning Consulting USA for forecasting and prediction.
            </p>
          </motion.div>

          {/* Right column — orbital carousel */}
          <SolutionsOrbital />
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, subtitle }) {
  const v = useHomeVariants();
  return (
    <motion.div className="mx-auto max-w-3xl text-center" {...v.heading}>
      {kicker && <div className="data-label mb-4">{kicker}</div>}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-balance">
        <span className="headline-gradient">
          <DecryptText text={title} />
        </span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-nexus-subtext">{subtitle}</p>
      )}
    </motion.div>
  );
}
