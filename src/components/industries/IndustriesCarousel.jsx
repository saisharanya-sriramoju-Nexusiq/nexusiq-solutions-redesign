import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const STEP_MS = 7000; // how long each industry stays highlighted

/**
 * Industry cards that highlight one industry at a time and keep going: after the
 * last card it carries on to the first in the same direction. The list is rendered
 * three times and the scroll position is silently shifted by one list-width once
 * the row settles, so the loop never rewinds. Hover / touch / focus pauses it.
 */
export default function IndustriesCarousel({ items }) {
  const n = items.length;
  const scroller = useRef(null);
  const cardRefs = useRef([]);
  const sectionRef = useRef(null);
  const gRef = useRef(0); // global index (0..3n-1) of the centred card
  const settleRef = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0); // 0..n-1
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const playing = !reduce && !hovered && inView;

  const loopWidth = () => {
    const a = cardRefs.current[0];
    const b = cardRefs.current[n];
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };

  // keep scrollLeft inside the middle copy so there is always content on both sides
  const wrap = useCallback(() => {
    const el = scroller.current;
    const w = loopWidth();
    if (!el || !w) return false;
    if (el.scrollLeft < w * 0.5) {
      el.scrollLeft += w;
      return true;
    }
    if (el.scrollLeft >= w * 1.5) {
      el.scrollLeft -= w;
      return true;
    }
    return false;
  }, [n]);

  const updateActive = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    gRef.current = best;
    setActive(best % n);
  }, [n]);

  // start on the first card of the middle copy
  useEffect(() => {
    const el = scroller.current;
    const card = cardRefs.current[n];
    if (el && card) {
      el.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
    }
    updateActive();
    window.addEventListener("resize", updateActive);
    return () => window.removeEventListener("resize", updateActive);
  }, [n, updateActive]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // step to the next industry every STEP_MS, always moving forward
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => goTo(gRef.current + 1), STEP_MS);
    return () => clearInterval(id);
  }, [playing]);

  // Scroll the row itself (never the page); target is a global index into the 3 copies.
  const goTo = (g) => {
    const el = scroller.current;
    const card = cardRefs.current[g];
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    updateActive();
    // once the smooth scroll has settled, silently jump back into the middle copy
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(wrap, 150);
  };

  useEffect(() => () => clearTimeout(settleRef.current), []);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(n + active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(n + active - 1); }
  };

  const loop = [...items, ...items, ...items];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
      className="bg-nexus-bg section-pad overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Industries"
    >
      <div
        ref={scroller}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc(50%-170px))] py-10 outline-none sm:px-[max(1.5rem,calc(50%-190px))]"
      >
        {loop.map((ind, g) => {
          const i = g % n;
          const isCopy = g >= n && g < 2 * n ? false : true;
          const Icon = ind.icon;
          const isActive = i === active;
          return (
            <article
              key={`${ind.num}-${Math.floor(g / n)}`}
              ref={(el) => (cardRefs.current[g] = el)}
              aria-hidden={isCopy || undefined}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${ind.title}`}
              onClick={() => !isActive && goTo(g)}
              style={{
                "--tile-bg": ind.bg,
                "--tile-bg-dark": `color-mix(in srgb, ${ind.fg} 20%, #0C1A3B)`,
                "--ic": ind.fg,
              }}
              className={`flex w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border bg-nexus-card transition-all duration-500 sm:w-[340px] ${
                isActive
                  ? "scale-105 border-nexus-cyan/40 opacity-100 shadow-[0_18px_40px_-18px_rgba(0,22,90,0.35)]"
                  : "scale-95 cursor-pointer border-nexus-border opacity-60 saturate-50"
              }`}
            >
              <div className="relative flex h-44 items-center justify-center bg-[var(--tile-bg)] dark:bg-[var(--tile-bg-dark)]">
                <span
                  aria-hidden="true"
                  className="tile-dots absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: `radial-gradient(${ind.fg}66 1px, transparent 1px)`,
                    backgroundSize: "10px 10px",
                  }}
                />
                <span className="absolute left-5 top-4 font-mono text-xs font-semibold tracking-wider text-nexus-navy/50">
                  {ind.num}
                </span>
                <Icon className="industry-icon relative h-16 w-16" strokeWidth={1.25} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold text-nexus-navy">{ind.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-nexus-subtext">{ind.description}</p>
                <Link
                  to={ind.href}
                  tabIndex={isActive && !isCopy ? 0 : -1}
                  className="mt-6 inline-flex items-center gap-2 border-t border-nexus-border/60 pt-4 text-sm font-semibold text-nexus-blue"
                >
                  {ind.cta}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-2 flex justify-center gap-2" role="tablist" aria-label="Choose industry">
        {items.map((ind, i) => (
          <button
            key={ind.num}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={ind.title}
            onClick={() => goTo(n + i)}
            className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-nexus-blue" : "w-2 bg-nexus-border hover:bg-nexus-muted"}`}
          />
        ))}
      </div>
    </section>
  );
}
