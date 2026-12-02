import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TOPICS, mascot } from "./mascots";

const AUTO_MS = 4200;
const RESUME_MS = 9000;
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return { x: Math.cos(a) * 170, y: Math.sin(a) * 140, d: (i % 3) * 0.04 };
});

function useTypewriter(text, reduce) {
  const [out, setOut] = useState(reduce ? text : "");
  useEffect(() => {
    if (reduce) {
      setOut(text);
      return undefined;
    }
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [text, reduce]);
  return out;
}

/**
 * Option B - "Topic switcher": pick what you need help with and the mascot swaps pose with a spring pop,
 * a ring + particle burst and a typed caption. It autoplays until you take over, then resumes.
 */
export default function MascotSwitcher() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const lastPick = useRef(0);
  const [manual, setManual] = useState(false);
  const topic = TOPICS[active];
  const typed = useTypewriter(topic.text, reduce);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => {
      if (Date.now() - lastPick.current < RESUME_MS) return;
      setActive((a) => (a + 1) % TOPICS.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (!manual) return undefined;
    const id = setTimeout(() => setManual(false), RESUME_MS);
    return () => clearTimeout(id);
  }, [manual, active]);

  const pick = (i) => {
    lastPick.current = Date.now();
    setManual(true);
    setActive(i);
  };

  return (
    <div className="grid gap-5 rounded-3xl border border-nexus-border bg-nexus-surface p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:p-6">
      {/* topic chips */}
      <div className="flex flex-col justify-center gap-4">
        <p className="data-label">What do you need help with?</p>
        <div className="grid grid-cols-2 gap-2.5" role="tablist" aria-label="Mascot topics">
          {TOPICS.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(i)}
                className={`relative overflow-hidden rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  on ? "border-nexus-cyan text-nexus-navy" : "border-nexus-border text-nexus-subtext hover:border-nexus-cyan/50 hover:text-nexus-text"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="mascot-chip"
                    className="absolute inset-0 -z-0 bg-[rgb(var(--nx-cyan-rgb)/0.14)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
                {on && !reduce && !manual && (
                  <motion.span
                    key={`${active}-bar`}
                    className="absolute bottom-0 left-0 z-10 h-[3px] bg-nexus-cyan"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* stage */}
      <div className="relative flex min-h-[430px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-nexus-border bg-nexus-bg">
        <span className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgb(var(--nx-cyan-rgb)/0.24),transparent_68%)] blur-2xl" aria-hidden="true" />

        {/* burst on every change */}
        {!reduce && (
          <div key={`burst-${active}`} className="pointer-events-none absolute left-1/2 top-[44%]" aria-hidden="true">
            <motion.span
              className="absolute -left-24 -top-24 h-48 w-48 rounded-full border-2 border-nexus-cyan"
              initial={{ scale: 0.3, opacity: 0.8 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {BURST.map((p, i) => (
              <motion.span
                key={i}
                className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-nexus-cyan shadow-[0_0_10px_2px_rgb(var(--nx-cyan-rgb)/0.6)]"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: p.d }}
              />
            ))}
          </div>
        )}

        <div className="relative h-[290px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={topic.slug}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.55, rotate: 10, y: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, rotate: -8, y: 26 }}
              transition={{ type: "spring", stiffness: 260, damping: 17, exit: { duration: 0.2 } }}
              className="h-full"
            >
              <motion.img
                src={mascot(topic.slug)}
                alt={`NexusIQ mascot: ${topic.label}`}
                draggable={false}
                className="h-full w-auto select-none drop-shadow-[0_16px_24px_rgba(0,22,90,0.2)]"
                animate={reduce ? {} : { y: [0, -9, 0] }}
                transition={reduce ? {} : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 mt-4 min-h-[74px] px-6 text-center" aria-live="polite">
          <div className="font-heading text-lg font-semibold text-nexus-text">{topic.label}</div>
          <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-nexus-subtext">
            {typed}
            {!reduce && typed.length < topic.text.length && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-nexus-cyan" />}
          </p>
        </div>
      </div>
    </div>
  );
}
