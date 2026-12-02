import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import { DecryptText } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const EASE = [0.16, 1, 0.3, 1];

// Same words as before. `s: true` marks the phrases that carry the point; a cyan marker is drawn behind them.
const LEAD = [{ t: "Most companies have tried AI by now. A small test here. A pilot there. Then daily work looks the same as before." }];
const CAUSE = [
  { t: "The reason is simple. The tool was " },
  { t: "never tied to a real business problem", s: true },
  { t: ", and the people who had to use it were " },
  { t: "never trained", s: true },
  { t: "." },
];
const ANSWER = [
  { t: "NexusIQ Solutions was built to " },
  { t: "close that gap", s: true },
  { t: ". As an AI consulting company in India and beyond, we bring strategy, skills, and technology together, so AI becomes part of how your teams work every day." },
];
const CLOSING = [{ t: "You might lead a business unit. You might run learning and development. Or you might want to build a career in AI. Either way, this page will show you where we can help." }];

/** A cyan marker that draws itself behind the phrase as it scrolls into view. */
function Mark({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.mark
      className="rounded-sm bg-no-repeat font-semibold text-nexus-text"
      style={{
        backgroundColor: "transparent", // <mark> is yellow by default
        backgroundImage: "linear-gradient(rgb(var(--nx-cyan-rgb) / 0.38), rgb(var(--nx-cyan-rgb) / 0.38))",
        backgroundPosition: "0 90%",
        padding: "0 0.12em",
      }}
      initial={{ backgroundSize: reduce ? "100% 42%" : "0% 42%" }}
      whileInView={{ backgroundSize: "100% 42%" }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.7, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.mark>
  );
}

function Rich({ parts, delay = 0.5 }) {
  let n = 0;
  return parts.map((p, i) =>
    p.s ? (
      <Mark key={i} delay={delay + n++ * 0.6}>
        {p.t}
      </Mark>
    ) : (
      <span key={i}>{p.t}</span>
    )
  );
}

const Chip = ({ children, on }) => (
  <span
    className={`mb-2 inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] ${
      on ? "border-nexus-cyan bg-[rgb(var(--nx-cyan-rgb)/0.12)] text-nexus-blue" : "border-nexus-border text-nexus-muted"
    }`}
  >
    {children}
  </span>
);

export default function AiStall() {
  const v = useHomeVariants();
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section className="audience-strip relative bg-nexus-surface py-8">
      <div className="page-container">
        <motion.div {...v.heading} className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-2xl text-nexus-text sm:text-3xl md:text-[34px]">
            <DecryptText text="Why Many AI Projects Stall," />{" "}
            <span className="headline-gradient">
              <DecryptText text="and How We Fix That" delay={0.15} />
            </span>
          </h2>
        </motion.div>

        {/* one block: the robot on the left; on the right its speech bubble, then the before / after cards */}
        <div className="mx-auto mt-4 grid max-w-[1100px] items-end gap-3 md:grid-cols-[minmax(150px,210px)_1fr] md:gap-x-6 md:gap-y-3">
          <MascotAccent pose="inspection" side="left" className="mx-auto md:row-span-2 md:mx-0 md:self-end" imgClass="h-[180px] md:h-[clamp(190px,36svh,270px)]" />

          <motion.div
            {...rise(0.25)}
            className="relative rounded-3xl border border-nexus-border bg-[var(--nx-white)] px-6 py-3 shadow-[0_18px_40px_-24px_rgba(0,22,90,0.4)] md:px-7"
          >
            <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-nexus-border bg-[var(--nx-white)] md:hidden" />
            <span aria-hidden="true" className="absolute -left-2 bottom-8 hidden h-4 w-4 rotate-45 border-b border-l border-nexus-border bg-[var(--nx-white)] md:block" />
            <p className="text-balance text-lg font-medium leading-[1.4] text-nexus-text md:text-[19px]">
              <Rich parts={LEAD} />
            </p>
          </motion.div>

          <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <motion.div {...rise(0)} className="rounded-2xl border border-dashed border-nexus-border bg-[rgb(var(--nx-card-rgb)/0.5)] p-4">
              <Chip>Before</Chip>
              <p className="text-[15px] leading-[1.6] text-nexus-subtext">
                <Rich parts={CAUSE} />
              </p>
            </motion.div>

            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-nexus-cyan text-white shadow-[0_0_0_5px_rgb(var(--nx-cyan-rgb)/0.16)]">
                <ArrowRight className="hidden h-5 w-5 md:block" />
                <ArrowDown className="h-5 w-5 md:hidden" />
              </span>
            </div>

            <motion.div
              {...rise(0.12)}
              className="rounded-2xl border-2 border-nexus-cyan bg-[var(--nx-white)] p-4 shadow-[0_22px_46px_-22px_rgb(var(--nx-cyan-rgb)/0.55)]"
            >
              <Chip on>After</Chip>
              <p className="text-[15px] leading-[1.6] text-nexus-subtext">
                <Rich parts={ANSWER} delay={0.7} />
              </p>
            </motion.div>
          </div>
        </div>

        {/* closing line */}
        <motion.p
          {...rise(0)}
          className="mx-auto mt-4 max-w-[760px] text-balance border-t border-nexus-border pt-3 text-center text-sm leading-[1.6] text-nexus-muted md:text-[15px]"
        >
          <Rich parts={CLOSING} />
        </motion.p>
      </div>
    </section>
  );
}
