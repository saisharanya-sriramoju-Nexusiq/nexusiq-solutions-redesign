import { createRef, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  Cloud,
  Compass,
  FileText,
  Package,
  Square,
  Users,
  UserPlus,
} from "lucide-react";
import { Image } from "@/components/ui/image";
import useTheme from "@/lib/useTheme";

const EASE = [0.16, 1, 0.3, 1];
const ICONS = { Compass, Users, UserPlus, Package, Cloud };

/** Pastel panel + accent per card (all within the cool NexusIQ blue / navy family). */
const THEMES = [
  { bg: "#E3EEFF", fg: "#0077C8" },
  { bg: "#E8E9FF", fg: "#3B5BDB" },
  { bg: "#DDF1F7", fg: "#1B8CB0" },
  { bg: "#EAE6FA", fg: "#6B5BD2" },
  { bg: "#E1E9F4", fg: "#2C4A7A" },
];

const SAMPLE_PROMPT =
  "Map our legacy data estate to a phased cloud migration plan with AI-ready pipelines and clear owners.";

/** Small mock-UI content per card (illustrative only). */
const PANELS = [
  { title: "NexusIQ Strategy", heading: "Use-case priority", pill: "RANKED", kind: "bars",
    rows: [["Document search", 84], ["Support assistant", 66], ["Forecasting", 51]] },
  { title: "NexusIQ Learning", heading: "Team learning path", pill: "ON TRACK", kind: "bars",
    rows: [["AI for leaders", 92], ["Prompting basics", 74], ["Building with LLMs", 46]] },
  { title: "NexusIQ Talent", heading: "Specialist match", pill: "3 MATCHED", kind: "people",
    rows: [["ML Engineer", "Available"], ["Data Engineer", "Available"], ["AI Architect", "Interview"]] },
  { title: "NexusIQ Build", heading: "Delivery pipeline", pill: "IN BUILD", kind: "steps",
    rows: [["Discovery & design", "done"], ["Prototype", "done"], ["Production build", "active"]] },
  { title: "NexusIQ Advisor", heading: "Ask NexusIQ", pill: "LIVE", kind: "prompt" },
];

function Typewriter({ text, reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [count, setCount] = useState(reduce ? text.length : 0);
  const [cycle, setCycle] = useState(0);

  // restart the whole demo every ~16s while visible
  useEffect(() => {
    if (!inView || reduce) return undefined;
    const id = setInterval(() => setCycle((c) => c + 1), 16000);
    return () => clearInterval(id);
  }, [inView, reduce]);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return undefined;
    }
    if (!inView) return undefined;
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 38);
    return () => clearInterval(id);
  }, [inView, cycle, reduce, text]);

  const done = count >= text.length;
  return (
    <div ref={ref}>
      <div className="rounded-lg border-2 border-nexus-blue/60 bg-nexus-card p-3">
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-nexus-tint px-2 py-1 text-[11px] font-medium text-nexus-subtext">
          <FileText className="h-3 w-3" /> data-estate.csv · 1.4 KB
        </span>
        <p className="min-h-[3.75rem] text-sm leading-relaxed text-nexus-navy" aria-label={text}>
          <span aria-hidden="true">
            {text.slice(0, count)}
            <span className={`ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-nexus-blue ${done ? "animate-pulse" : ""}`} />
          </span>
        </p>
        <div className="mt-2 flex justify-end">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
              done ? "bg-nexus-tint text-nexus-muted" : "bg-nexus-navy text-nexus-bg"
            }`}
            title={done ? "Complete" : "Stop"}
          >
            <Square className="h-3 w-3 fill-current" />
          </span>
        </div>
      </div>
    </div>
  );
}

function MockPanel({ panel, theme, reduce }) {
  return (
    <div className="relative z-10 mx-3 -mt-14 overflow-hidden rounded-xl border border-nexus-border bg-nexus-card shadow-[0_24px_50px_-24px_rgba(0,22,90,0.45)] sm:mx-5">
      <div className="flex items-center gap-3 border-b border-nexus-border px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-nexus-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-nexus-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-nexus-border" />
        </span>
        <span className="text-xs font-semibold text-nexus-subtext">{panel.title}</span>
      </div>

      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="font-heading text-sm font-semibold text-nexus-navy">{panel.heading}</p>
          <span
            className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide"
            style={{ background: `${theme.fg}1f`, color: theme.fg }}
          >
            {panel.pill}
          </span>
        </div>

        {panel.kind === "bars" && (
          <ul className="space-y-3">
            {panel.rows.map(([label, value], i) => (
              <li key={label}>
                <div className="mb-1 flex justify-between text-xs text-nexus-subtext">
                  <span>{label}</span>
                  <span className="font-mono font-semibold" style={{ color: theme.fg }}>{value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-nexus-border/60">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: theme.fg }}
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${value}%` }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: EASE }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        {panel.kind === "people" && (
          <ul className="space-y-2">
            {panel.rows.map(([role, status], i) => (
              <motion.li
                key={role}
                className="flex items-center gap-3 rounded-lg border border-nexus-border px-3 py-2"
                initial={reduce ? false : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE }}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                  style={{ background: `${theme.fg}1f`, color: theme.fg }}
                >
                  {role[0]}
                </span>
                <span className="flex-1 text-sm text-nexus-navy">{role}</span>
                <span className="text-[11px] text-nexus-muted">{status}</span>
              </motion.li>
            ))}
          </ul>
        )}

        {panel.kind === "steps" && (
          <ul className="space-y-2.5">
            {panel.rows.map(([label, state], i) => (
              <motion.li
                key={label}
                className="flex items-center gap-3 text-sm text-nexus-navy"
                initial={reduce ? false : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE }}
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full"
                  style={{ background: state === "done" ? theme.fg : `${theme.fg}33`, color: "#fff" }}
                >
                  {state === "done" ? <Check className="h-3 w-3" /> : <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: theme.fg }} />}
                </span>
                {label}
              </motion.li>
            ))}
          </ul>
        )}

        {panel.kind === "prompt" && <Typewriter text={SAMPLE_PROMPT} reduce={reduce} />}
      </div>
    </div>
  );
}

const STICKY_TOP = 100; // px from viewport top for card 0
const STICKY_STEP = 24; // each later card pins this much lower, so earlier cards peek out above it

/** 0 when `el` is still below the viewport, 1 once it has slid up to its pinned position. */
function coverProgress(el, index) {
  if (!el) return 0;
  const vh = window.innerHeight;
  const pinnedTop = STICKY_TOP + index * STICKY_STEP;
  const top = el.getBoundingClientRect().top;
  return Math.min(1, Math.max(0, (vh - top) / (vh - pinnedTop)));
}

/**
 * Sticky card. All cards share ONE parent, so every card stays pinned until the group ends
 * and the next card (a normal-flow sibling) slides up over it. As the next two cards cover
 * it, it scales down (to ~0.92) and dims.
 */
function StackCard({ s, index, cardRef, next1, next2, reduce }) {
  const base = THEMES[index % THEMES.length];
  const dark = useTheme().theme === "dark";
  const theme = dark ? { ...base, fg: "#4DB87A" } : base; // brand cyan accent in dark mode
  const panel = PANELS[index % PANELS.length];
  const Icon = ICONS[s.icon] ?? Compass;

  const { scrollY } = useScroll();
  const p1 = useTransform(scrollY, () => coverProgress(next1.current, index + 1));
  const p2 = useTransform(scrollY, () => coverProgress(next2.current, index + 2));
  const scale = useTransform([p1, p2], ([a, b]) => 1 - 0.05 * a - 0.03 * b);
  const filter = useTransform([p1, p2], ([a, b]) => `brightness(${1 - 0.08 * a - 0.04 * b})`);

  return (
    <motion.article
      ref={cardRef}
      className="sticky mx-auto w-full max-w-[1100px] origin-top rounded-3xl border border-nexus-border bg-nexus-card p-2.5 shadow-[0_20px_50px_-30px_rgba(0,22,90,0.4)] sm:p-4"
      style={{
        top: STICKY_TOP + index * STICKY_STEP,
        scale: reduce ? 1 : scale,
        filter: reduce ? "none" : filter,
        "--tile-bg": theme.bg,
        "--tile-bg-dark": `color-mix(in srgb, ${base.fg} 26%, #0C1A3B)`,
      }}
      aria-label={s.title}
    >
      <div className="grid items-center gap-6 rounded-2xl bg-[var(--tile-bg)] p-5 dark:bg-[var(--tile-bg-dark)] sm:p-8 lg:min-h-[440px] lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:p-10">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider dark:bg-black/30"
            style={{ color: theme.fg }}
          >
            <Icon className="h-3.5 w-3.5" />
            {s.num} {s.title}
          </span>
          <h3 className="mt-5 font-heading text-2xl font-semibold leading-tight text-nexus-navy md:text-3xl">{s.title}</h3>
          <p className="mt-3 max-w-[460px] text-sm leading-relaxed text-nexus-subtext md:text-base">{s.description}</p>
          <Link
            to={s.href}
            className="group/link btn-aurora mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
          >
            Explore {s.title}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>

        <div className="min-w-0">
          <div className="relative h-48 overflow-hidden rounded-xl sm:h-60">
            <Image src={s.image} fittingType="fill" alt={s.title} className="absolute inset-0 h-full w-full" />
          </div>
          <MockPanel panel={panel} theme={theme} reduce={reduce} />
        </div>
      </div>
    </motion.article>
  );
}

export default function ServiceStackCards({ services }) {
  const reduce = useReducedMotion();
  const n = services.length;
  const refs = useMemo(() => Array.from({ length: n + 2 }, () => createRef()), [n]);

  return (
    // No overflow rules on this section or the group: they would break position: sticky.
    <section className="bg-nexus-bg section-pad" aria-label="Our services">
      <div className="page-container">
        {/* ONE container holds every card, so all of them stay pinned until the group ends */}
        <div className="flex flex-col gap-6">
          {services.map((s, i) => (
            <StackCard
              key={s.num}
              s={s}
              index={i}
              cardRef={refs[i]}
              next1={refs[i + 1]}
              next2={refs[i + 2]}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
