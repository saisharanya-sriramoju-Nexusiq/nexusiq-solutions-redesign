import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import PageIcon from "@/components/page/PageIcon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const pad = (i) => String(i + 1).padStart(2, "0");

/** One colour per domain (static class strings so Tailwind keeps them). */
const DOM = [
  { dot: "bg-nexus-blue", soft: "bg-nexus-blue/10", border: "border-nexus-blue", text: "text-nexus-blue", stroke: "stroke-nexus-blue", bar: "border-t-nexus-blue" },
  { dot: "bg-nexus-cyan", soft: "bg-nexus-cyan/10", border: "border-nexus-cyan", text: "text-nexus-text", stroke: "stroke-nexus-cyan", bar: "border-t-nexus-cyan" },
  { dot: "bg-nexus-orange", soft: "bg-nexus-orange/10", border: "border-nexus-orange", text: "text-nexus-orange", stroke: "stroke-nexus-orange", bar: "border-t-nexus-orange" },
  { dot: "bg-nexus-navy", soft: "bg-nexus-navy/10", border: "border-nexus-navy", text: "text-nexus-text", stroke: "stroke-nexus-navy", bar: "border-t-nexus-navy" },
];
const dom = (i) => DOM[i % DOM.length];

function splitLead(text = "") {
  const m = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  return m ? { lead: m[1], rest: m[2] } : { lead: text, rest: "" };
}

function Desc({ it }) {
  const { lead, rest } = splitLead(it.description);
  return (
    <>
      <p className="text-base font-medium leading-relaxed text-nexus-text">{lead}</p>
      {rest && <p className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base">{rest}</p>}
    </>
  );
}

function Chip({ children, className = "" }) {
  return (
    <span data-chip className={`rounded-md border border-nexus-border bg-nexus-card px-3 py-1.5 text-sm font-medium text-nexus-text ${className}`}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Temporary preview switch                                            */
/* ------------------------------------------------------------------ */
export const TECH_VARIANTS = [
  ["map", "1 · Ecosystem map"],
  ["wall", "2 · Technology wall"],
  ["exploded", "3 · Exploded stack"],
  ["flow", "4 · Integration flow"],
  ["table", "5 · Technology table"],
  ["ticker", "6 · Photo panels"],
];

export function TechSwitch({ variant, setVariant }) {
  return (
    <div
      role="group"
      aria-label="Preview layout"
      className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl border border-nexus-border bg-nexus-card p-1 text-xs font-semibold"
    >
      {TECH_VARIANTS.map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => setVariant(key)}
          aria-pressed={variant === key}
          className={`rounded-full px-4 py-1.5 transition-colors ${
            variant === key ? "bg-nexus-navy text-white" : "text-nexus-subtext hover:text-nexus-blue"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Ecosystem map: hub in the middle, four domains linked to it       */
/* ------------------------------------------------------------------ */
const NODE = [
  [21, 24],
  [79, 24],
  [21, 76],
  [79, 76],
];

function EcoMap({ items }) {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useGSAP(
    () => {
      if (reduced()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      tl.from("[data-hub]", { scale: 0.6, opacity: 0, duration: 0.6 })
        .from("[data-line]", { opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.2")
        .from("[data-node]", { y: 24, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.4")
        .from("[data-chip]", { opacity: 0, y: 8, duration: 0.4, stagger: 0.02 }, "-=0.4");
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      onMouseLeave={() => setActive(null)}
      className="relative mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2 lg:block lg:h-[42rem]"
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
        {NODE.slice(0, items.length).map(([x, y], i) => (
          <line
            key={i}
            data-line
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            vectorEffect="non-scaling-stroke"
            strokeWidth={active === i ? 2 : 1}
            strokeDasharray={active === i ? undefined : "4 5"}
            className={`transition-all ${active === i ? dom(i).stroke : "stroke-nexus-muted"}`}
            opacity={active === null || active === i ? 1 : 0.35}
          />
        ))}
      </svg>

      <div
        data-hub
        className="absolute left-1/2 top-1/2 z-10 hidden h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-nexus-blue bg-nexus-card text-center shadow-lg lg:flex"
      >
        <PageIcon name="Network" className="h-7 w-7 text-nexus-blue" />
        <span className="mt-1 px-3 font-heading text-sm font-semibold leading-tight text-nexus-text">Your environment</span>
      </div>

      {items.map((it, i) => {
        const [x, y] = NODE[i] || NODE[0];
        const on = active === i;
        return (
          <div
            key={it.title}
            data-node
            onMouseEnter={() => finePointer() && setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            style={{ "--x": `${x}%`, "--y": `${y}%` }}
            className={`nx-card w-full p-5 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-nexus-cyan lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[37%] lg:-translate-x-1/2 lg:-translate-y-1/2 ${
              on ? `${dom(i).border} shadow-lg` : ""
            } ${active !== null && !on ? "lg:opacity-55" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 rounded-full ${dom(i).dot}`} />
              <span className="font-mono text-xs font-semibold text-nexus-muted">{pad(i)}</span>
              <PageIcon name={it.icon} className="ml-auto h-5 w-5 text-nexus-blue" />
            </div>
            <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-nexus-text">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-nexus-subtext">{it.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(it.tags || []).map((t) => (
                <Chip key={t} className={`!px-2.5 !py-1 !text-xs ${on ? dom(i).border : ""}`}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Technology wall with domain filter                               */
/* ------------------------------------------------------------------ */
function Wall({ items }) {
  const root = useRef(null);
  const [filter, setFilter] = useState(null);
  const all = items.flatMap((it, d) => (it.tags || []).map((t) => ({ t, d })));

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-tile]", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        stagger: { each: 0.03, from: "start" },
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const d = reduced() ? 0 : 0.45;
      gsap.utils.toArray("[data-tile]", root.current).forEach((el) => {
        const on = filter === null || Number(el.dataset.d) === filter;
        gsap.to(el, { opacity: on ? 1 : 0.22, scale: on ? 1 : 0.94, duration: d, ease: "power2.out" });
      });
    },
    { scope: root, dependencies: [filter] },
  );

  const sel = filter === null ? null : items[filter];

  return (
    <div ref={root} className="mx-auto mt-14 max-w-5xl">
      <div role="group" aria-label="Filter by area" className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          aria-pressed={filter === null}
          onClick={() => setFilter(null)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === null ? "border-nexus-navy bg-nexus-navy text-white" : "border-nexus-border text-nexus-subtext hover:border-nexus-blue hover:text-nexus-blue"}`}
        >
          All technology
        </button>
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            aria-pressed={filter === i}
            onClick={() => setFilter(filter === i ? null : i)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === i ? "border-nexus-navy bg-nexus-navy text-white" : "border-nexus-border text-nexus-subtext hover:border-nexus-blue hover:text-nexus-blue"}`}
          >
            <span className={`h-2 w-2 rounded-full ${dom(i).dot}`} />
            {it.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {all.map(({ t, d }) => (
          <div key={`${d}-${t}`} data-tile data-d={d} className={`nx-card border-t-4 ${dom(d).bar} px-4 py-5`}>
            <div className="font-heading text-base font-semibold leading-snug text-nexus-text">{t}</div>
            <div className="mt-1 font-mono text-[11px] font-semibold text-nexus-muted">{pad(d)}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 min-h-[7rem] rounded-2xl border border-nexus-border bg-nexus-surface p-6 sm:p-8" aria-live="polite">
        {sel ? (
          <div key={filter}>
            <h3 className="font-heading text-xl font-semibold text-nexus-text">{sel.title}</h3>
            <div className="mt-3 max-w-3xl">
              <Desc it={sel} />
            </div>
          </div>
        ) : (
          <p className="text-center text-base text-nexus-subtext">Choose an area to see how we work in it.</p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Exploded isometric stack                                         */
/* ------------------------------------------------------------------ */
function Exploded({ items }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const n = items.length;

  useGSAP(
    () => {
      const slabs = gsap.utils.toArray("[data-slab]", root.current);
      if (reduced()) {
        slabs.forEach((s, i) => gsap.set(s, { z: (n - 1 - i) * 70 }));
        return;
      }
      slabs.forEach((s, i) => {
        gsap.fromTo(
          s,
          { z: (n - 1 - i) * 6 },
          { z: (n - 1 - i) * 70, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: 0.6 } },
        );
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      gsap.utils.toArray("[data-slab-lift]", root.current).forEach((el, i) => {
        gsap.to(el, { z: i === active ? 26 : 0, duration: reduced() ? 0 : 0.5, ease: "power3.out" });
      });
    },
    { scope: root, dependencies: [active] },
  );

  const it = items[active];

  return (
    <div ref={root} className="mx-auto mt-14 grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="relative mx-auto flex h-[26rem] w-full max-w-md items-center justify-center" style={{ perspective: "1600px" }}>
        <div className="relative h-52 w-52 sm:h-60 sm:w-60" style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-38deg) translateY(2rem)" }}>
          {items.map((p, i) => {
            const on = i === active;
            return (
              <div key={p.title} data-slab className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
                <div data-slab-lift className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
                  <button
                    type="button"
                    aria-label={p.title}
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => finePointer() && setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`absolute inset-0 flex items-center justify-center rounded-2xl border-2 outline-none backdrop-blur-sm transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-nexus-cyan ${
                      on ? `${dom(i).border} bg-nexus-card shadow-2xl` : "border-nexus-border bg-nexus-card/80"
                    }`}
                  >
                    <span className={`absolute left-3 top-3 h-2.5 w-2.5 rounded-full ${dom(i).dot}`} />
                    <PageIcon name={p.icon} className={`h-10 w-10 ${on ? "text-nexus-blue" : "text-nexus-muted"}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div key={active} className="nx-card p-7 sm:p-9" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full ${dom(active).dot}`} />
          <span className="font-mono text-sm font-semibold text-nexus-blue">
            {pad(active)} <span className="text-nexus-muted">/ {pad(n - 1)}</span>
          </span>
        </div>
        <h3 className="mt-3 font-heading text-2xl font-semibold leading-snug text-nexus-text">{it.title}</h3>
        <div className="mt-4">
          <Desc it={it} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {(it.tags || []).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Integration flow: data travels from the data layer up to AI       */
/* ------------------------------------------------------------------ */
function Flow({ items }) {
  const root = useRef(null);
  const stages = [...items].reverse(); // data -> applications -> content -> AI
  const total = items.length;

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.to("[data-dash]", { strokeDashoffset: -60, duration: 2.2, ease: "none", repeat: -1 });
      gsap.fromTo("[data-packet]", { left: "0%" }, { left: "100%", duration: 5, ease: "none", repeat: -1, stagger: 1.6 });
      gsap.from("[data-stage]", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto mt-14 max-w-6xl">
      {/* the flowing line (desktop) */}
      <div className="relative mx-auto hidden h-14 lg:block" aria-hidden="true">
        <svg className="absolute left-[12.5%] right-[12.5%] top-1/2 h-2 w-[75%] -translate-y-1/2 overflow-visible">
          <line x1="0" y1="4" x2="100%" y2="4" strokeWidth="2" className="stroke-nexus-border" />
          <line data-dash x1="0" y1="4" x2="100%" y2="4" strokeWidth="2.5" strokeDasharray="8 10" className="stroke-nexus-blue" />
        </svg>
        <div className="absolute left-[12.5%] right-[12.5%] top-1/2 h-0">
          {[0, 1, 2].map((k) => (
            <span key={k} data-packet className="absolute -top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-nexus-cyan shadow-[0_0_10px_rgba(31,202,227,0.8)]" style={{ left: "0%" }} />
          ))}
        </div>
        <div className="absolute inset-x-0 top-1/2 grid -translate-y-1/2 grid-cols-4">
          {stages.map((it, i) => (
            <div key={it.title} className="flex justify-center">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-nexus-blue bg-nexus-card">
                <PageIcon name={it.icon} className="h-5 w-5 text-nexus-blue" />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4 lg:gap-5">
        {stages.map((it, i) => (
          <div key={it.title} className="flex flex-col">
            <div data-stage className="nx-card flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between lg:hidden">
                <div className="nx-icon-tile">
                  <PageIcon name={it.icon} className="h-5 w-5 text-nexus-blue" />
                </div>
              </div>
              <div className="mt-3 font-mono text-xs font-semibold text-nexus-blue lg:mt-0">
                STAGE {pad(i)} <span className="text-nexus-muted">/ {pad(total - 1)}</span>
              </div>
              <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-nexus-text">{it.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-nexus-subtext">{it.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(it.tags || []).map((t) => (
                  <Chip key={t} className="!px-2.5 !py-1 !text-xs">
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
            {i < total - 1 && (
              <div className="flex justify-center py-1 text-nexus-blue lg:hidden" aria-hidden="true">
                <ArrowDown className="h-5 w-5" />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-5 hidden items-center justify-center gap-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-nexus-muted lg:flex">
        Data <ArrowRight className="h-3.5 w-3.5" /> Applications <ArrowRight className="h-3.5 w-3.5" /> Content <ArrowRight className="h-3.5 w-3.5" /> AI
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Technology table                                                 */
/* ------------------------------------------------------------------ */
const CODES = { ".NET": ".N", MLOps: "ML", LLMOps: "LL", PySpark: "Ps", SharePoint: "Sp", "Node.js": "No", "Next.js": "Nx", TypeScript: "Ts", MongoDB: "Mg" };
const code = (t) => {
  if (CODES[t]) return CODES[t];
  const words = t.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[1][0].toLowerCase()).slice(0, 2);
  return (t[0] || "").toUpperCase() + (t[1] || "").toLowerCase();
};

function Table({ items }) {
  const root = useRef(null);
  const [filter, setFilter] = useState(null);
  const all = items.flatMap((it, d) => (it.tags || []).map((t) => ({ t, d })));

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-cell]", {
        scale: 0.6,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.6)",
        stagger: { each: 0.04, from: "start" },
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto mt-14 max-w-5xl">
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {all.map(({ t, d }, k) => {
          const on = filter === null || filter === d;
          return (
            <div
              key={`${d}-${t}`}
              data-cell
              title={t}
              className={`relative flex aspect-square flex-col justify-between rounded-lg border p-2.5 transition-all duration-300 ${dom(d).soft} ${dom(d).border} ${on ? "opacity-100" : "scale-95 opacity-25"}`}
            >
              <span className="font-mono text-[10px] font-semibold text-nexus-muted">{String(k + 1).padStart(2, "0")}</span>
              <span className="text-center font-heading text-3xl font-semibold text-nexus-text sm:text-4xl">{code(t)}</span>
              <span className="truncate text-center text-[11px] font-medium leading-tight text-nexus-subtext">{t}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            aria-pressed={filter === i}
            onClick={() => setFilter(filter === i ? null : i)}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${filter === i ? `${dom(i).border} bg-nexus-tint` : "border-nexus-border bg-nexus-card hover:border-nexus-blue"}`}
          >
            <span className={`mt-1 h-3 w-3 shrink-0 rounded-sm ${dom(i).dot}`} />
            <span>
              <span className="block font-heading text-base font-semibold text-nexus-text">{it.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-nexus-subtext">{splitLead(it.description).lead}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Photo panels with a technology ticker                            */
/* ------------------------------------------------------------------ */
function PhotoPanels({ items }) {
  const root = useRef(null);
  const names = items.flatMap((it) => it.tags || []);

  useGSAP(
    () => {
      if (reduced()) return;
      const tw = gsap.to("[data-marquee]", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      const strip = root.current.querySelector("[data-strip]");
      strip.addEventListener("mouseenter", () => gsap.to(tw, { timeScale: 0, duration: 0.5 }));
      strip.addEventListener("mouseleave", () => gsap.to(tw, { timeScale: 1, duration: 0.5 }));
      gsap.from("[data-photo]", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-14">
      <div data-strip className="relative overflow-hidden border-y border-nexus-border bg-nexus-surface py-4">
        <div data-marquee className="flex w-max items-center gap-10 whitespace-nowrap pr-10">
          {[...names, ...names].map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center gap-10 font-heading text-lg font-semibold text-nexus-subtext">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-nexus-cyan" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <article
            key={it.title}
            data-photo
            tabIndex={0}
            className="group relative h-[26rem] overflow-hidden rounded-2xl border border-nexus-border bg-nexus-navy outline-none focus-visible:ring-2 focus-visible:ring-nexus-cyan"
          >
            {it.image && (
              <img
                src={it.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
              />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-nexus-navy via-nexus-navy/55 to-nexus-navy/10" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-nexus-cyan">
                <PageIcon name={it.icon} className="h-4 w-4" /> {pad(i)}
              </div>
              <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-white">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{splitLead(it.description).lead}</p>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {(it.tags || []).map((t) => (
                      <span key={t} className="rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function TechVariants({ items, variant }) {
  if (variant === "wall") return <Wall items={items} />;
  if (variant === "exploded") return <Exploded items={items} />;
  if (variant === "flow") return <Flow items={items} />;
  if (variant === "table") return <Table items={items} />;
  if (variant === "ticker") return <PhotoPanels items={items} />;
  return <EcoMap items={items} />;
}
