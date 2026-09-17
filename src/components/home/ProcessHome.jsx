import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useInView, useAnimationControls } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];
const D_NODE = 0.5;
const D_CARD = 0.5;
const D_LINE = 0.7;
const HOLD = 1.5;

const HIDDEN_NODE = { opacity: 0, y: 14, scale: 0.9 };
const SHOWN_NODE = { opacity: 1, y: 0, scale: 1 };
const HIDDEN_CARD = { opacity: 0, y: 18 };
const SHOWN_CARD = { opacity: 1, y: 0 };
const HIDDEN_LINE = { scaleX: 0 };
const SHOWN_LINE = { scaleX: 1 };
const HIDDEN_BTN = { opacity: 0, y: 16 };
const SHOWN_BTN = { opacity: 1, y: 0 };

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

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const raf2 = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

export default function ProcessHome() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });

  const nodeC = [useAnimationControls(), useAnimationControls(), useAnimationControls()];
  const cardC = [useAnimationControls(), useAnimationControls(), useAnimationControls()];
  const lineC = [useAnimationControls(), useAnimationControls()];
  const btnC = useAnimationControls();
  const buttonShown = useRef(false);

  useEffect(() => {
    // Reduced motion: show the finished state once, no looping.
    if (reduce) {
      nodeC.forEach((c) => c.set(SHOWN_NODE));
      cardC.forEach((c) => c.set(SHOWN_CARD));
      lineC.forEach((c) => c.set(SHOWN_LINE));
      btnC.set(SHOWN_BTN);
      buttonShown.current = true;
      return;
    }

    // Scrolled out of view: reset the looping elements to their hidden start,
    // so re-entering replays from the beginning. The button is left untouched.
    if (!inView) {
      nodeC.forEach((c) => c.set(HIDDEN_NODE));
      cardC.forEach((c) => c.set(HIDDEN_CARD));
      lineC.forEach((c) => c.set(HIDDEN_LINE));
      return;
    }

    let cancelled = false;

    const playOnce = async () => {
      // Instant, invisible reset: set hidden with no transition, force a reflow,
      // then re-enable transitions before replaying.
      await Promise.all([
        ...nodeC.map((c) => c.set(HIDDEN_NODE)),
        ...cardC.map((c) => c.set(HIDDEN_CARD)),
        ...lineC.map((c) => c.set(HIDDEN_LINE)),
      ]);
      await raf2();

      // Step 1 — node 1 + card 1 appear, line begins drawing toward node 2.
      nodeC[0].start({ ...SHOWN_NODE, transition: { duration: D_NODE, ease: EASE } });
      cardC[0].start({ ...SHOWN_CARD, transition: { duration: D_CARD, ease: EASE } });
      lineC[0].start({ ...SHOWN_LINE, transition: { duration: D_LINE, ease: EASE } });
      await wait(D_LINE * 1000); // line reaches node 2

      // Step 2 — node 2 + card 2 appear, line continues toward node 3 (continuous handoff).
      nodeC[1].start({ ...SHOWN_NODE, transition: { duration: D_NODE, ease: EASE } });
      cardC[1].start({ ...SHOWN_CARD, transition: { duration: D_CARD, ease: EASE } });
      lineC[1].start({ ...SHOWN_LINE, transition: { duration: D_LINE, ease: EASE } });
      await wait(D_LINE * 1000); // line reaches node 3

      // Step 3 — node 3 + card 3 appear; button reveals once, then stays permanently.
      nodeC[2].start({ ...SHOWN_NODE, transition: { duration: D_NODE, ease: EASE } });
      cardC[2].start({ ...SHOWN_CARD, transition: { duration: D_CARD, ease: EASE } });
      if (!buttonShown.current) {
        btnC.start({ ...SHOWN_BTN, transition: { duration: 0.5, ease: EASE } });
        buttonShown.current = true;
      }
      await wait(Math.max(D_NODE, D_CARD) * 1000); // let the step settle
      await wait(HOLD * 1000); // hold the fully-revealed state
    };

    (async () => {
      while (!cancelled) await playOnce();
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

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
    <section
      ref={ref}
      id="process"
      className="relative overflow-hidden bg-[#03152D] py-28 lg:py-36"
    >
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
            initial={HIDDEN_LINE}
            animate={lineC[0]}
            style={{ transformOrigin: "left center", willChange: "transform, opacity" }}
            className="absolute left-8 top-8 hidden h-[1.5px] w-[calc(33.3333%+10.67px)] bg-nexus-cyan/50 md:block"
          />
          <motion.div
            aria-hidden
            initial={HIDDEN_LINE}
            animate={lineC[1]}
            style={{ transformOrigin: "left center", willChange: "transform, opacity" }}
            className="absolute left-[calc(33.3333%+42.67px)] top-8 hidden h-[1.5px] w-[calc(33.3333%+10.67px)] bg-nexus-cyan/50 md:block"
          />

          {STEPS.map((s, i) => (
            <div key={s.num} className="flex flex-col items-center md:items-stretch">
              {/* Timeline node */}
              <motion.div
                initial={HIDDEN_NODE}
                animate={nodeC[i]}
                style={{ willChange: "transform, opacity" }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-nexus-cyan bg-[#03152D] font-mono text-base font-bold text-white"
              >
                {s.num}
              </motion.div>

              {/* Card */}
              <motion.div
                initial={HIDDEN_CARD}
                animate={cardC[i]}
                style={{ willChange: "transform, opacity" }}
                className="mt-6 w-full rounded-[14px] border border-nexus-border bg-nexus-card p-6"
              >
                <h3 className="font-heading text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Our Approach button — centered under all three cards */}
        <motion.div
          initial={HIDDEN_BTN}
          animate={btnC}
          style={{ willChange: "transform, opacity" }}
          className="mt-8 flex justify-center"
        >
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