import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Seamless, ambient horizontal auto-scroller.
 * - Duplicates the row once and resets scrollLeft by one set's width when
 *   passed it, so the loop is invisible (no snap-back).
 * - Pauses on hover; pauses on manual touch/wheel and resumes ~2s after.
 * - Converts vertical wheel to horizontal scroll on desktop.
 * - Fades both edges to the section background at all times.
 * - Respects prefers-reduced-motion (no auto-scroll; manual scroll only).
 */
export default function IndustriesMarquee({
  items,
  renderItem,
  containerProps,
  speed = 32, // px per second
  resumeDelay = 2000,
  className = "",
  itemClassName = "",
}) {
  const scrollerRef = useRef(null);
  const pausedRef = useRef(false); // hover pause
  const manualUntilRef = useRef(0); // timestamp until which manual interaction pauses auto-scroll
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let setWidth = el.scrollWidth / 2; // one duplicated set
    const measure = () => {
      setWidth = el.scrollWidth / 2;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const triggerManual = () => {
      manualUntilRef.current = performance.now() + resumeDelay;
    };

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
      triggerManual();
    };
    const onTouchStart = () => triggerManual();
    const onTouchMove = () => triggerManual();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });

    let cancelled = false;
    let rafId = 0;
    if (!reduceMotion) {
      let last = 0;
      const tick = (now) => {
        if (cancelled) return;
        if (!last) last = now;
        const dt = (now - last) / 1000;
        last = now;
        const manualActive = now < manualUntilRef.current;
        if (!pausedRef.current && !manualActive && setWidth > 0) {
          el.scrollLeft += speed * dt;
          if (el.scrollLeft >= setWidth) {
            el.scrollLeft -= setWidth;
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, [reduceMotion, speed, resumeDelay]);

  const row = reduceMotion ? items : [...items, ...items];

  return (
    <div
      className={`relative ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0, hsl(var(--nx-base)) 56px, hsl(var(--nx-base)) calc(100% - 56px), transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, hsl(var(--nx-base)) 56px, hsl(var(--nx-base)) calc(100% - 56px), transparent 100%)",
      }}
    >
      <motion.div
        ref={scrollerRef}
        {...(containerProps || {})}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        className={`flex w-full flex-nowrap gap-x-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          reduceMotion ? "justify-center" : "justify-start"
        }`}
        style={{ scrollBehavior: "auto" }}
      >
        {row.map((it, i) => renderItem(it, i, itemClassName))}
      </motion.div>
    </div>
  );
}