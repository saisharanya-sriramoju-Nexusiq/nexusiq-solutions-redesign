import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronUp, Compass, Handshake, Network, ShieldCheck } from "lucide-react";
import { mascot } from "@/components/mascot/mascots";

/* DISPLAY PREVIEW ONLY: three structurally different "Why NexusIQ" mega-menu panels, using the menu's existing items.
   Every description line below is PLACEHOLDER COPY. */

const EASE = [0.16, 1, 0.3, 1];
const NAV = ["Why NexusIQ", "Solutions", "Services", "Industries", "Products", "Case Studies", "Insights", "Company"];
const ITEMS = [
  { n: "01", label: "Our Approach", icon: Compass, pose: "idea", blurb: "How we take a business problem from first idea to daily use." },
  { n: "02", label: "Responsible AI and Governance", icon: ShieldCheck, pose: "compliance", blurb: "The guardrails, reviews and oversight we build in from day one." },
  { n: "03", label: "Technology Ecosystem", icon: Network, pose: "laptop", blurb: "The platforms and partners we build with." },
  { n: "04", label: "Clients and Partnerships", icon: Handshake, pose: "world", blurb: "Who we work with across India, the United States and the Middle East." },
];
const noJump = (e) => e.preventDefault();

/** A mock page: header, hero heading behind, scrim, and the panel attached flush under the header. */
function Frame({ children }) {
  return (
    <div className="overflow-x-auto">
      <div className="relative mx-auto h-[600px] min-w-[980px] max-w-[1240px] overflow-hidden rounded-2xl border border-nexus-border bg-nexus-bg">
        {/* the hero the panel used to fight with */}
        <div className="absolute inset-x-0 top-[60px] px-10 pt-14 text-center" aria-hidden="true">
          <div className="data-label mb-4">Enterprise AI transformation | India · United States · Middle East</div>
          <div className="font-display text-[44px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-nexus-navy">
            Make AI a working part of
            <br />
            <span className="text-nexus-blue">your business</span>
          </div>
        </div>
        {/* scrim: dims the page so the hero stops competing with the open menu */}
        <motion.div
          className="absolute inset-x-0 bottom-0 top-[60px] bg-[rgb(var(--nx-navy-rgb)/0.34)] backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />
        {/* header (same surface as the panel, so they read as one piece) */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-[60px] items-center justify-between bg-[var(--nx-white)] px-8">
          <span className="font-display text-[22px] font-black tracking-tight text-nexus-navy">NexusIQ</span>
          <div className="flex items-center gap-6">
            {NAV.map((n, i) => (
              <span
                key={n}
                className={`relative flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${i === 0 ? "text-nexus-blue" : "text-nexus-navy"}`}
              >
                {n}
                {i === 0 && <ChevronUp className="h-3 w-3" />}
                {i === 0 && <span className="absolute inset-x-0 -bottom-[7px] h-[2px] bg-nexus-cyan" />}
              </span>
            ))}
          </div>
          <span className="rounded-full border border-nexus-cyan px-5 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-nexus-blue">Let's talk</span>
        </div>
        <div className="absolute inset-x-0 top-[60px] z-10">{children}</div>
      </div>
    </div>
  );
}

const sheet = "border-b border-nexus-border bg-[var(--nx-white)] shadow-[0_34px_60px_-30px_rgba(0,22,90,0.5)]";
const rise = (reduce) => ({ initial: reduce ? false : { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.24, ease: EASE } });

/* ---------- A: attached sheet with a live preview (mascot per item) ---------- */
function PanelPreview() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const it = ITEMS[i];
  const Icon = it.icon;
  return (
    <motion.div {...rise(reduce)} className={sheet}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-[5fr_7fr] gap-10 px-8 py-8">
        <div className="flex flex-col">
          <p className="data-label mb-4">Why NexusIQ</p>
          <ul>
            {ITEMS.map((x, k) => {
              const on = k === i;
              return (
                <li key={x.label}>
                  <a
                    href="#"
                    onClick={noJump}
                    onMouseEnter={() => setI(k)}
                    onFocus={() => setI(k)}
                    className={`group relative flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-nexus-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--nx-white)] ${on ? "bg-[rgb(var(--nx-cyan-rgb)/0.12)]" : "hover:bg-nexus-tint"}`}
                  >
                    {on && <motion.span layoutId="a-bar" className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-nexus-cyan" />}
                    <span className={`font-display text-xs font-bold transition-colors ${on ? "text-nexus-cyan" : "text-nexus-muted"}`}>{x.n}</span>
                    <span className="flex-1 font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-nexus-navy">{x.label}</span>
                    <ArrowRight className={`h-4 w-4 text-nexus-blue transition-all ${on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`} />
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#" onClick={noJump} className="mt-auto inline-flex items-center gap-2 border-t border-nexus-border pt-4 text-xs font-bold uppercase tracking-[0.12em] text-nexus-blue hover:underline">
            Overview: Why NexusIQ <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative min-h-[270px] overflow-hidden rounded-2xl border border-nexus-border bg-[linear-gradient(135deg,rgb(var(--nx-cyan-rgb)/0.16),rgb(var(--nx-blue-rgb)/0.05))]">
          <span className="pointer-events-none absolute -right-10 top-4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(var(--nx-cyan-rgb)/0.3),transparent_68%)] blur-2xl" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={it.label} className="relative h-full" exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
              <motion.div
                className="absolute bottom-0 left-7 right-[44%] top-0 flex flex-col justify-center"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-tint text-nexus-blue">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="font-display text-xl font-bold uppercase leading-tight text-nexus-navy">{it.label}</div>
                <p className="mt-2 text-sm leading-relaxed text-nexus-subtext">{it.blurb}</p>
                <span className="mt-3 w-fit rounded-md border border-dashed border-nexus-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-nexus-muted">Placeholder copy</span>
                <a href="#" onClick={noJump} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-nexus-blue hover:underline">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
              <motion.img
                src={mascot(it.pose)}
                alt=""
                draggable={false}
                className="absolute bottom-0 right-6 h-[250px] w-auto max-w-none select-none drop-shadow-[0_16px_24px_rgba(0,22,90,0.22)]"
                initial={reduce ? false : { opacity: 0, scale: 0.8, y: 30, rotate: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 240, damping: 16 }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- B: horizontal numbered index (four big columns) ---------- */
function PanelIndex() {
  const reduce = useReducedMotion();
  return (
    <motion.div {...rise(reduce)} className={sheet}>
      <div className="mx-auto max-w-[1180px] px-8 pb-9 pt-7">
        <div className="mb-6 flex items-center justify-between">
          <p className="data-label">Why NexusIQ</p>
          <a href="#" onClick={noJump} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-nexus-blue hover:underline">
            Overview <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-4 border-t border-nexus-border">
          {ITEMS.map((x, k) => (
            <motion.a
              key={x.label}
              href="#"
              onClick={noJump}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE, delay: 0.05 + k * 0.06 }}
              className="group relative flex min-h-[230px] flex-col border-l border-nexus-border p-6 first:border-l-0 hover:bg-[rgb(var(--nx-cyan-rgb)/0.07)] outline-none focus-visible:bg-[rgb(var(--nx-cyan-rgb)/0.1)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-nexus-cyan"
            >
              <span className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-nexus-cyan transition-transform duration-300 group-hover:scale-x-100" />
              <span className="font-display text-[68px] font-black leading-none text-[rgb(var(--nx-cyan-rgb)/0.3)] transition-colors duration-300 group-hover:text-nexus-cyan">{x.n}</span>
              <span className="mt-auto font-display text-[15px] font-bold uppercase leading-snug tracking-[0.03em] text-nexus-navy">{x.label}</span>
              <span className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-nexus-border text-nexus-blue transition-all duration-300 group-hover:border-nexus-cyan group-hover:bg-nexus-cyan group-hover:text-white">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const CONCEPTS = [
  {
    id: "a",
    name: "A · Attached sheet with live preview",
    idea: "The panel grows out of the header. Hover or focus a link and the right-hand card swaps to that page, with a matching mascot pose.",
    pro: "Shows what each page is without cluttering the list.",
    con: "Needs a line of copy per item (placeholder here), and touch screens can't hover.",
    Panel: PanelPreview,
  },
  {
    id: "b",
    name: "B · Numbered index",
    idea: "Four big columns instead of a list: oversized numbers, a cyan top line that draws in, and a round arrow button.",
    pro: "Very clearly not a dropdown list, bold in the site's display type, and it needs no descriptions.",
    con: "Works best with 3 to 5 items; menus like Industries (9) would need two rows.",
    Panel: PanelIndex,
  },
];

export default function MenuConcepts() {
  const [runs, setRuns] = useState({ a: 0, b: 0 });
  useEffect(() => {
    document.title = "Menu panel concepts | NexusIQ";
  }, []);

  return (
    <div className="bg-nexus-bg pt-[96px]">
      <section className="page-container pb-4 pt-10 text-center">
        <div className="data-label mb-3">Display preview</div>
        <h1 className="font-heading text-page-title font-semibold tracking-[-0.02em] text-nexus-text text-balance">Two looks for the dropdown panel</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-nexus-subtext">
          Each is shown open on the "Why NexusIQ" menu, using its existing four links. The panel is attached flush to the header, with the page dimmed behind it, so it no longer fights the hero heading. All description lines are placeholder copy.
        </p>
      </section>

      {CONCEPTS.map(({ id, name, idea, pro, con, Panel }) => (
        <section key={id} id={id} className="page-container py-10">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold text-nexus-text md:text-2xl">{name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nexus-subtext md:text-base">{idea}</p>
              <p className="mt-2 text-xs leading-relaxed text-nexus-muted">
                <b className="text-nexus-blue">Pro:</b> {pro} <b className="ml-2 text-nexus-blue">Con:</b> {con}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRuns((r) => ({ ...r, [id]: r[id] + 1 }))}
              className="btn-outline-navy shrink-0 self-start px-5 py-2.5 text-xs md:self-auto"
            >
              Replay opening
            </button>
          </div>
          <Frame key={`${id}-${runs[id]}`}>
            <Panel />
          </Frame>
        </section>
      ))}
    </div>
  );
}
