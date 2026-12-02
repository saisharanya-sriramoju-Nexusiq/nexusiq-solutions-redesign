import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot, Database, FileSearch, Layers, Workflow } from "lucide-react";
import SolutionsOrbital from "@/components/home/SolutionsOrbital";
import { mascot } from "@/components/mascot/mascots";

/* DISPLAY PREVIEW ONLY: six layouts for the "AI Solutions That Fix Everyday Work" section.
   The text is word-for-word the live section. PLACEHOLDER (new, not in the live copy): the chore-to-solution pairings in 1 and 2
   and the one-line descriptions in 5. */

const EASE = [0.16, 1, 0.3, 1];
const CHORES = [
  { t: "Searching old files.", icon: FileSearch, fix: "Generative AI", line: "Ask questions and get answers from your own documents." },
  { t: "Retyping data.", icon: Workflow, fix: "Intelligent Automation", line: "Repeat tasks run on their own." },
  { t: "Checking the same documents again and again.", icon: Layers, fix: "Computer Vision", line: "Read and compare documents and images automatically." },
];
const NAMES = ["AI Transformation", "Generative AI", "Agentic AI", "Intelligent Automation", "Predictive AI and Machine Learning", "Computer Vision", "Data and Analytics", "AI Workforce Transformation"];

const Hl = ({ children }) => (
  <mark className="rounded-sm bg-no-repeat px-[0.12em] font-semibold text-nexus-text" style={{ backgroundColor: "transparent", backgroundImage: "linear-gradient(rgb(var(--nx-cyan-rgb) / 0.38), rgb(var(--nx-cyan-rgb) / 0.38))", backgroundSize: "100% 42%", backgroundPosition: "0 90%" }}>
    {children}
  </mark>
);
const Lead = () => (
  <>
    Every business has tasks that eat up hours. {CHORES.map((c, i) => (<span key={i}><Hl>{c.t}</Hl>{i < 2 ? " " : ""}</span>))}
  </>
);
const Second = () => (
  <>
    As an AI solutions company, we focus on this kind of work first. <b className="font-semibold text-nexus-text">Here is what we build:</b>
  </>
);
const THIRD = "You do not need to adopt everything at once. Most teams start with one solution and grow from there. Some begin with AI Integration Services USA to connect AI to the systems they already use. Others start with Machine Learning Consulting USA for forecasting and prediction.";
const Head = ({ center }) => (
  <div className={center ? "text-center" : ""}>
    <div className="data-label mb-3">Practical AI Solutions</div>
    <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-balance md:text-[32px]">
      <span className="headline-gradient">AI Solutions That Fix Everyday Work</span>
    </h3>
  </div>
);
const Frame = ({ children }) => <div className="rounded-3xl border border-nexus-border bg-nexus-surface px-6 py-10 md:px-10">{children}</div>;
const Note = ({ children }) => <p className="max-w-lg border-l-2 border-nexus-cyan/60 pl-4 text-sm leading-[1.65] text-nexus-muted">{children}</p>;

/* 1 · Task chips drive the carousel (the carousel here is live; the chips are a visual of the hover link) */
function Chips() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <Head />
        <p className="mt-4 text-lg font-medium leading-[1.5] text-nexus-text">Every business has tasks that eat up hours.</p>
        <div className="mt-4 grid gap-2.5">
          {CHORES.map((c, i) => {
            const I = c.icon;
            return (
              <button key={c.t} type="button" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${on === i ? "border-nexus-cyan bg-[rgb(var(--nx-cyan-rgb)/0.12)]" : "border-nexus-border bg-[var(--nx-white)]"}`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-nexus-tint text-nexus-blue"><I className="h-[18px] w-[18px]" /></span>
                <span className="font-semibold text-nexus-text">{c.t}</span>
                <ArrowRight className={`ml-auto h-4 w-4 text-nexus-blue transition-opacity ${on === i ? "opacity-100" : "opacity-0"}`} />
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-base text-nexus-subtext"><Second /></p>
        <div className="mt-4"><Note>{THIRD}</Note></div>
      </div>
      <SolutionsOrbital />
    </div>
  );
}

/* 2 · Problem -> solution flip */
function Flip() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % 3), 3200); return () => clearInterval(id); }, []);
  const c = CHORES[i];
  return (
    <div className="mx-auto max-w-[900px]">
      <Head center />
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg font-medium text-nexus-text"><Lead /></p>
      <div className="mx-auto mt-8 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-2xl border border-dashed border-nexus-border p-6 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nexus-muted">The chore</span>
          <AnimatePresence mode="wait"><motion.p key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }} className="mt-2 text-xl font-semibold text-nexus-subtext">{c.t}</motion.p></AnimatePresence>
        </div>
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-nexus-cyan text-white shadow-[0_0_0_5px_rgb(var(--nx-cyan-rgb)/0.16)]"><ArrowRight className="h-5 w-5" /></span>
        <div className="rounded-2xl border-2 border-nexus-cyan bg-[var(--nx-white)] p-6 text-center shadow-[0_22px_46px_-22px_rgb(var(--nx-cyan-rgb)/0.55)]">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nexus-blue">What fixes it · placeholder pairing</span>
          <AnimatePresence mode="wait"><motion.p key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="mt-2 text-xl font-semibold text-nexus-text">{c.fix}</motion.p></AnimatePresence>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-base text-nexus-subtext"><Second /></p>
      <div className="mx-auto mt-4 max-w-2xl"><Note>{THIRD}</Note></div>
    </div>
  );
}

/* 3 · Centred headline, carousel full width below */
function Stacked() {
  return (
    <div>
      <div className="mx-auto max-w-3xl text-center">
        <Head center />
        <p className="mt-4 text-lg font-medium leading-[1.5] text-nexus-text"><Lead /></p>
        <p className="mt-3 text-base text-nexus-subtext"><Second /></p>
      </div>
      <div className="mx-auto mt-6 max-w-[760px]"><SolutionsOrbital /></div>
      <div className="mx-auto mt-6 flex max-w-2xl justify-center"><Note>{THIRD}</Note></div>
    </div>
  );
}

/* 4 · Robot beside the text, speech bubble */
function Robot() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <Head />
        <div className="mt-5 flex items-end gap-4">
          <img src={mascot("settings")} alt="" draggable={false} className="h-[190px] w-auto max-w-none shrink-0 drop-shadow-[0_16px_24px_rgba(0,22,90,0.22)]" />
          <div className="relative mb-4 rounded-3xl border border-nexus-border bg-[var(--nx-white)] p-5 shadow-[0_18px_40px_-24px_rgba(0,22,90,0.4)]">
            <span aria-hidden="true" className="absolute -left-2 bottom-8 h-4 w-4 rotate-45 border-b border-l border-nexus-border bg-[var(--nx-white)]" />
            <p className="text-lg font-medium leading-[1.45] text-nexus-text"><Lead /></p>
          </div>
        </div>
        <p className="mt-4 text-base text-nexus-subtext"><Second /></p>
        <div className="mt-3"><Note>{THIRD}</Note></div>
      </div>
      <SolutionsOrbital />
    </div>
  );
}

/* 5 · "Start here" cards */
function StartHere() {
  const cards = [
    { k: "AI Integration Services USA", d: "Connect AI to the systems you already use.", icon: Bot },
    { k: "Machine Learning Consulting USA", d: "Forecasting and prediction.", icon: Database },
  ];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <Head />
        <p className="mt-4 text-lg font-medium leading-[1.5] text-nexus-text"><Lead /></p>
        <p className="mt-3 text-base text-nexus-subtext"><Second /></p>
        <p className="mt-5 text-sm leading-[1.65] text-nexus-muted">You do not need to adopt everything at once. Most teams start with one solution and grow from there.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {cards.map((c, i) => {
            const I = c.icon;
            return (
              <motion.div key={c.k} whileHover={{ y: -4 }} className="rounded-2xl border border-nexus-border bg-[var(--nx-white)] p-4 shadow-[0_14px_30px_-22px_rgba(0,22,90,0.4)]">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nexus-blue">{i === 0 ? "Some begin with" : "Others start with"}</span>
                <div className="mt-2 flex items-center gap-2"><I className="h-[18px] w-[18px] text-nexus-blue" /><b className="text-[15px] font-semibold text-nexus-text">{c.k}</b></div>
                <p className="mt-1 text-sm text-nexus-subtext">{c.d} <i className="not-italic text-nexus-muted">(placeholder)</i></p>
              </motion.div>
            );
          })}
        </div>
      </div>
      <SolutionsOrbital />
    </div>
  );
}

/* 6 · Ticker of solution names */
function Ticker() {
  const row = NAMES.map((n) => (<span key={n} className="flex items-center gap-6 whitespace-nowrap"><span className="font-heading text-2xl font-semibold uppercase text-nexus-text/80">{n}</span><span className="h-2 w-2 rotate-45 bg-nexus-cyan" /></span>));
  return (
    <div>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <Head />
          <p className="mt-4 text-lg font-medium leading-[1.5] text-nexus-text"><Lead /></p>
          <p className="mt-3 text-base text-nexus-subtext"><Second /></p>
          <div className="mt-4"><Note>{THIRD}</Note></div>
        </div>
        <SolutionsOrbital />
      </div>
      <div className="relative mt-8 overflow-hidden border-y border-nexus-border py-4">
        <motion.div className="flex w-max gap-6" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }}>
          <div className="flex gap-6">{row}</div><div className="flex gap-6" aria-hidden="true">{row}</div>
        </motion.div>
      </div>
    </div>
  );
}

const CONCEPTS = [
  { id: "s1", n: 1, name: "Task chips", idea: "The three chores become clickable chips (hover highlights one); the carousel is the live one. The chip-to-carousel link is a visual only here.", C: Chips },
  { id: "s2", n: 2, name: "Problem → solution flip", idea: "A chore card swaps into the solution that fixes it, on a loop. The pairings are placeholders I made up.", C: Flip },
  { id: "s3", n: 3, name: "Centred headline, carousel below", idea: "Text centred on top, the live carousel full width underneath. Taller: it will not fit one short screen.", C: Stacked },
  { id: "s4", n: 4, name: "Robot beside the text", idea: "The settings robot with a speech bubble for the opening line, like the stall section.", C: Robot },
  { id: "s5", n: 5, name: "Start-here cards", idea: "The 'where to begin' advice becomes two cards. The one-line descriptions are placeholders.", C: StartHere },
  { id: "s6", n: 6, name: "Ticker of solutions", idea: "A slow scrolling row of all eight solution names under the section.", C: Ticker },
];

export default function SolutionsConcepts() {
  useEffect(() => { document.title = "Solutions concepts | NexusIQ"; }, []);
  return (
    <div className="bg-nexus-bg pt-[96px]">
      <section className="page-container pb-4 pt-10 text-center">
        <div className="data-label mb-3">Display preview</div>
        <h1 className="font-heading text-page-title font-semibold tracking-[-0.02em] text-nexus-text text-balance">Six layouts for the Solutions section</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-nexus-subtext">The text is the live wording. Anything marked placeholder is new copy I invented for the preview.</p>
      </section>
      {CONCEPTS.map(({ id, n, name, idea, C }) => (
        <section key={id} id={id} className="page-container py-8">
          <h2 className="font-heading text-xl font-semibold text-nexus-text md:text-2xl">{n} · {name}</h2>
          <p className="mb-5 mt-2 max-w-2xl text-sm leading-relaxed text-nexus-subtext md:text-base">{idea}</p>
          <Frame><C /></Frame>
        </section>
      ))}
    </div>
  );
}
