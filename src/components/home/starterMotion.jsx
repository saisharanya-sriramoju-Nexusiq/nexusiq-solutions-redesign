import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

/**
 * Word-by-word masked reveal for headings: each word rises out of a clipped line.
 * The full text stays on the wrapper as an aria-label; reduced motion renders plain text.
 */
export function SplitReveal({ text, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  // Observe the visible wrapper: an element translated out of its clipping mask never reports "in view".
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          {i > 0 && " "}
          <span aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "115%" }}
              animate={{ y: inView ? 0 : "115%" }}
              transition={{ duration: 0.75, ease: EASE, delay: delay + i * 0.05 }}
            >
              {w}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/** Fade + soft blur + rise for body copy as it scrolls into view. Renders `as` (default p). */
export function BlurIn({ as: Tag = "p", className = "", delay = 0, children }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[Tag];
  if (reduce) return <Tag className={className}>{children}</Tag>;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Heading "decrypt" reveal: every letter flickers through cyan code glyphs, then locks into place
 * left to right. Letter widths are frozen while scrambling so the heading never reflows.
 * Full text stays on the wrapper as aria-label; reduced motion renders plain text.
 */
const GLYPHS = "01<>/[]{}#$%&*+=?ABCDEFGHJKLMNPQRSTUVWXYZ";
export function DecryptText({ text, className = "", delay = 0, duration = 1.1 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!inView || !root || reduce) return undefined;
    const chars = [...root.querySelectorAll("[data-ch]")];
    chars.forEach((c) => {
      c.style.width = `${c.getBoundingClientRect().width}px`;
    });
    setStarted(true);
    const n = chars.length;
    const t0 = performance.now();
    let raf = 0;
    const finish = (c) => {
      c.textContent = c.dataset.ch;
      c.style.color = "";
      c.style.width = "";
    };
    const tick = (now) => {
      const t = (now - t0) / 1000 - delay;
      let pending = 0;
      chars.forEach((c, i) => {
        if (c.dataset.done) return;
        const lock = (i / Math.max(n - 1, 1)) * duration * 0.75 + 0.3;
        if (t >= lock) {
          c.dataset.done = "1";
          finish(c);
        } else {
          pending += 1;
          if (t > 0) {
            c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            c.style.color = "rgb(var(--nx-cyan-rgb))";
          } else {
            c.textContent = " ";
          }
        }
      });
      if (pending) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      chars.forEach((c) => {
        delete c.dataset.done;
        finish(c);
      });
    };
  }, [inView, reduce, delay, duration]);

  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} className={className} aria-label={text} style={{ visibility: started || inView ? "visible" : "hidden" }}>
      {text.split(" ").map((w, wi) => (
        <Fragment key={`${w}-${wi}`}>
          {wi > 0 && " "}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...w].map((ch, ci) => (
              <span key={ci} data-ch={ch} className="inline-block overflow-hidden text-center align-bottom">
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

function FillWord({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** Paragraph whose words light up from dim to full as you scroll past it (scrubbed, not timed). */
export function ScrollFill({ as: Tag = "p", className = "", children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.6"] });
  const text = String(children).replace(/\s+/g, " ").trim();
  if (reduce) return <Tag className={className}>{text}</Tag>;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const a = (i / words.length) * 0.8;
        return (
          <Fragment key={i}>
            {i > 0 && " "}
            <span aria-hidden="true">
              <FillWord progress={scrollYProgress} range={[a, Math.min(a + 0.2, 1)]}>
                {w}
              </FillWord>
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Counts a zero-padded number up from 00 once it scrolls into view. */
export function CountUp({ to, pad = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const fmt = (v) => String(Math.round(v)).padStart(pad, "0");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduce) {
      el.textContent = fmt(to);
      return undefined;
    }
    if (!inView) {
      el.textContent = fmt(0);
      return undefined;
    }
    const controls = animate(0, to, { duration: 1.3, ease: "easeOut", onUpdate: (v) => { el.textContent = fmt(v); } });
    return () => controls.stop();
  }, [inView, to, pad, reduce]);

  return (
    <b ref={ref} aria-label={fmt(to)}>
      {fmt(to)}
    </b>
  );
}

/** One soft cyan sweep across a card as it enters. The parent needs `relative`. */
export function ScanSweep({ delay = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  if (reduce) return null;
  return (
    <span ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
      <motion.span
        className="absolute inset-y-0 left-0 w-1/2"
        style={{ background: "linear-gradient(100deg, transparent 0%, rgb(var(--nx-cyan-rgb) / 0.22) 50%, transparent 100%)" }}
        initial={{ x: "-120%", opacity: 1 }}
        animate={inView ? { x: "260%", opacity: 0 } : { x: "-120%", opacity: 1 }}
        transition={{ duration: 1.3, ease: "easeInOut", delay }}
      />
    </span>
  );
}

/** Feeds the `.nx-spotlight` CSS (cursor-following glow) with the pointer position. */
export const spotlight = {
  onMouseMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
};
