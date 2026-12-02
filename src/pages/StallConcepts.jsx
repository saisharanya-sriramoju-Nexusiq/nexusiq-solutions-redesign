import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { mascot } from "@/components/mascot/mascots";

/* DISPLAY PREVIEW ONLY: six ways to lay out the "Why Many AI Projects Stall" text.
   The paragraphs are word-for-word the live section. Small labels (Before/After, tab names, step numbers) are placeholders. */

const EASE = [0.16, 1, 0.3, 1];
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

function Rich({ parts, strong = "font-semibold text-nexus-text" }) {
  return parts.map((p, i) =>
    p.s ? (
      <b key={i} className={strong}>
        {p.t}
      </b>
    ) : (
      <span key={i}>{p.t}</span>
    )
  );
}

function Frame({ children }) {
  return (
    <div className="rounded-3xl border border-nexus-border bg-nexus-surface px-6 py-12 md:px-12 md:py-16">
      <h3 className="mx-auto max-w-3xl text-balance text-center font-display text-2xl font-bold uppercase leading-[1.15] tracking-[-0.01em] text-nexus-text md:text-4xl">
        Why Many AI Projects Stall, <span className="headline-gradient">and How We Fix That</span>
      </h3>
      <div className="mt-10">{children}</div>
    </div>
  );
}

const Closing = () => (
  <p className="mx-auto mt-12 max-w-[640px] text-balance border-t border-nexus-border pt-8 text-center text-[15px] leading-[1.7] text-nexus-muted md:text-base">
    <Rich parts={CLOSING} />
  </p>
);

const Chip = ({ children, on }) => (
  <span className={`mb-4 inline-block rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${on ? "border-nexus-cyan bg-[rgb(var(--nx-cyan-rgb)/0.12)] text-nexus-blue" : "border-nexus-border text-nexus-muted"}`}>
    {children}
  </span>
);

/* 1 · Problem → Cause → Answer rail */
function Rail() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 3200);
    return () => clearInterval(id);
  }, [hold]);
  const steps = [
    { n: "01", parts: LEAD },
    { n: "02", parts: CAUSE },
    { n: "03", parts: ANSWER },
  ];
  return (
    <>
      <div className="relative mx-auto grid max-w-[1020px] gap-8 md:grid-cols-3" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="absolute left-[16.6%] right-[16.6%] top-6 hidden h-[3px] rounded bg-nexus-border md:block" aria-hidden="true">
          <motion.div className="h-full rounded bg-nexus-cyan" animate={{ width: `${(active / 2) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
        </div>
        {steps.map((s, i) => (
          <button key={s.n} type="button" onClick={() => setActive(i)} className="group relative flex flex-col items-center justify-start text-center outline-none">
            <span
              className={`relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all duration-300 ${
                i <= active ? "border-nexus-cyan bg-nexus-cyan text-white shadow-[0_0_0_6px_rgb(var(--nx-cyan-rgb)/0.16)]" : "border-nexus-border bg-[var(--nx-white)] text-nexus-muted"
              }`}
            >
              {s.n}
            </span>
            <p className={`mt-6 text-left text-[15px] leading-[1.75] transition-all duration-300 ${i === active ? "text-nexus-text" : "text-nexus-subtext opacity-60"}`}>
              <Rich parts={s.parts} />
            </p>
          </button>
        ))}
      </div>
      <Closing />
    </>
  );
}

/* 2 · Pull-quote and body */
function PullQuote() {
  return (
    <>
      <div className="mx-auto grid max-w-[1060px] gap-10 md:grid-cols-[7fr_5fr] md:gap-14">
        <p className="border-l-4 border-nexus-cyan pl-6 font-heading text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] text-nexus-navy md:text-[36px]">
          <Rich parts={LEAD} />
        </p>
        <div className="space-y-7 self-center text-[16px] leading-[1.75] text-nexus-subtext">
          <p>
            <Rich parts={CAUSE} />
          </p>
          <p className="border-t border-nexus-border pt-7">
            <Rich parts={ANSWER} />
          </p>
        </div>
      </div>
      <Closing />
    </>
  );
}

/* 3 · Before / After split */
function BeforeAfter() {
  return (
    <>
      <p className="mx-auto max-w-[760px] text-balance text-center text-xl font-medium leading-[1.55] text-nexus-subtext md:text-2xl">
        <Rich parts={LEAD} />
      </p>
      <div className="mx-auto mt-10 grid max-w-[1020px] items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-2xl border border-dashed border-nexus-border bg-[rgb(var(--nx-card-rgb)/0.5)] p-7">
          <Chip>Before</Chip>
          <p className="text-[16px] leading-[1.75] text-nexus-muted">
            <Rich parts={CAUSE} strong="font-semibold text-nexus-subtext" />
          </p>
        </div>
        <div className="hidden items-center md:flex" aria-hidden="true">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-nexus-cyan text-white shadow-[0_0_0_6px_rgb(var(--nx-cyan-rgb)/0.16)]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
        <div className="rounded-2xl border-2 border-nexus-cyan bg-[var(--nx-white)] p-7 shadow-[0_22px_46px_-22px_rgb(var(--nx-cyan-rgb)/0.55)]">
          <Chip on>After</Chip>
          <p className="text-[16px] leading-[1.75] text-nexus-subtext">
            <Rich parts={ANSWER} />
          </p>
        </div>
      </div>
      <Closing />
    </>
  );
}

/* 4 · Robot as narrator */
function Narrator() {
  const reduce = useReducedMotion();
  const items = [
    { parts: CAUSE, d: 1.1 },
    { parts: ANSWER, d: 2.3 },
    { parts: CLOSING, d: 3.5, muted: true },
  ];
  return (
    <>
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 md:flex-row md:items-end md:gap-8">
        <motion.img
          src={mascot("inspection")}
          alt=""
          draggable={false}
          className="h-[230px] w-auto max-w-none shrink-0 drop-shadow-[0_16px_24px_rgba(0,22,90,0.22)]"
          initial={reduce ? false : { opacity: 0, x: -40, scale: 0.9 }}
          animate={reduce ? undefined : { opacity: 1, x: 0, scale: 1, y: [0, -8, 0] }}
          transition={{ opacity: { duration: 0.5 }, x: { type: "spring", stiffness: 140, damping: 14 }, scale: { duration: 0.4 }, y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } }}
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className="relative mb-6 rounded-3xl rounded-bl-md border border-nexus-border bg-[var(--nx-white)] p-6 shadow-[0_18px_40px_-24px_rgba(0,22,90,0.4)] md:p-7"
        >
          <p className="text-xl font-medium leading-[1.5] text-nexus-text md:text-2xl">
            <Rich parts={LEAD} />
          </p>
        </motion.div>
      </div>
      <div className="mx-auto mt-10 max-w-[720px] space-y-6">
        {items.map((it, i) => (
          <motion.p
            key={i}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: it.d, ease: EASE }}
            className={it.muted ? "border-t border-nexus-border pt-6 text-[15px] leading-[1.7] text-nexus-muted" : "text-[17px] leading-[1.75] text-nexus-subtext"}
          >
            <Rich parts={it.parts} />
          </motion.p>
        ))}
      </div>
    </>
  );
}

/* 5 · One big statement, key phrases highlighted */
function Statement() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const parts = [...LEAD, { t: " " }, ...CAUSE, { t: " " }, ...ANSWER];
  let n = 0;
  return (
    <>
      <p ref={ref} className="mx-auto max-w-[980px] text-center text-[24px] font-medium leading-[1.5] text-nexus-subtext md:text-[32px]">
        {parts.map((p, i) => {
          if (!p.s) return <span key={i}>{p.t}</span>;
          const delay = 0.5 + n++ * 0.7;
          return (
            <motion.mark
              key={i}
              className="rounded-sm bg-no-repeat font-semibold text-nexus-navy"
              style={{
                backgroundColor: "transparent", // <mark> is yellow by default
                backgroundImage: "linear-gradient(rgb(var(--nx-cyan-rgb) / 0.38), rgb(var(--nx-cyan-rgb) / 0.38))",
                backgroundPosition: "0 90%",
                padding: "0 0.12em",
                color: "inherit",
              }}
              initial={{ backgroundSize: reduce ? "100% 42%" : "0% 42%" }}
              animate={{ backgroundSize: inView ? "100% 42%" : reduce ? "100% 42%" : "0% 42%" }}
              transition={{ duration: 0.7, delay: reduce ? 0 : delay, ease: EASE }}
            >
              {p.t}
            </motion.mark>
          );
        })}
      </p>
      <Closing />
    </>
  );
}

/* 6 · Tabbed reading */
function Tabs() {
  const [i, setI] = useState(0);
  const tabs = [
    { k: "The situation", parts: LEAD },
    { k: "The reason", parts: CAUSE },
    { k: "Our answer", parts: ANSWER },
  ];
  return (
    <>
      <div className="mx-auto max-w-[780px]">
        <div role="tablist" className="flex flex-wrap justify-center gap-2">
          {tabs.map((t, k) => (
            <button
              key={t.k}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`relative rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                k === i ? "border-nexus-cyan text-nexus-navy" : "border-nexus-border text-nexus-subtext hover:border-nexus-cyan/50"
              }`}
            >
              {k === i && <motion.span layoutId="stall-tab" className="absolute inset-0 rounded-full bg-[rgb(var(--nx-cyan-rgb)/0.14)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{t.k}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 flex min-h-[170px] items-center justify-center rounded-2xl border border-nexus-border bg-[var(--nx-white)] p-8 text-center md:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="text-balance text-xl leading-[1.6] text-nexus-subtext md:text-[22px]"
            >
              <Rich parts={tabs[i].parts} />
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Closing />
    </>
  );
}

const CONCEPTS = [
  { id: "c1", n: "1", name: "Problem → Cause → Answer rail", idea: "Three connected steps. A cyan line fills from one node to the next (it autoplays; hover to hold, click a step to jump).", Comp: Rail },
  { id: "c2", n: "2", name: "Pull-quote and body", idea: "The opening line becomes a big editorial quote; the cause and answer sit beside it in a smaller column.", Comp: PullQuote },
  { id: "c3", n: "3", name: "Before / After split", idea: "The cause in a muted, dashed card and the answer in a highlighted card, joined by an arrow. Before / After are placeholder labels.", Comp: BeforeAfter },
  { id: "c4", n: "4", name: "Robot as narrator", idea: "The inspection robot slides in with a speech bubble for the opening line, then the rest appears one block at a time.", Comp: Narrator, replay: true },
  { id: "c5", n: "5", name: "Highlighted statement", idea: "All the text as one large statement; the key phrases get a cyan marker drawn across them, one after another.", Comp: Statement, replay: true },
  { id: "c6", n: "6", name: "Tabbed reading", idea: "Three tabs switch one paragraph in place. The tab names are placeholder labels.", Comp: Tabs },
];

export default function StallConcepts() {
  const [runs, setRuns] = useState({});
  useEffect(() => {
    document.title = "Stall section concepts | NexusIQ";
  }, []);
  return (
    <div className="bg-nexus-bg pt-[96px]">
      <section className="page-container pb-4 pt-10 text-center">
        <div className="data-label mb-3">Display preview</div>
        <h1 className="font-heading text-page-title font-semibold tracking-[-0.02em] text-nexus-text text-balance">Six layouts for the "Why Projects Stall" text</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-nexus-subtext">
          Same four paragraphs, word for word as the live section. Only small labels (Before / After, tab names, step numbers) are placeholders.
        </p>
      </section>
      {CONCEPTS.map(({ id, n, name, idea, Comp, replay }) => (
        <section key={id} id={id} className="page-container py-8">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold text-nexus-text md:text-2xl">
                {n} · {name}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nexus-subtext md:text-base">{idea}</p>
            </div>
            {replay && (
              <button type="button" onClick={() => setRuns((r) => ({ ...r, [id]: (r[id] || 0) + 1 }))} className="btn-outline-navy shrink-0 self-start px-5 py-2.5 text-xs md:self-auto">
                Replay
              </button>
            )}
          </div>
          <Frame>
            <Comp key={`${id}-${runs[id] || 0}`} />
          </Frame>
        </section>
      ))}
    </div>
  );
}
