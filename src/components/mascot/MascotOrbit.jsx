import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TOPICS, mascot } from "./mascots";

const ORBIT = ["analytics", "calendar", "compliance", "library", "search", "idea"].map((slug) => TOPICS.find((t) => t.slug === slug));

/**
 * Option C - "Global team": the world-holding mascot floats in the centre while the assistant poses orbit
 * on a tilted ellipse. Depth is faked with scale, blur, opacity and stacking, so poses swing behind and
 * in front of the centre mascot. Hover pauses the orbit and names the pose.
 */
export default function MascotOrbit() {
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const itemRefs = useRef([]);
  const hoverRef = useRef(-1);
  const [hover, setHover] = useState(-1);
  hoverRef.current = hover;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    let dims = { w: stage.clientWidth, h: stage.clientHeight };
    let angle = -Math.PI / 2;
    let last = performance.now();
    let visible = true;
    let raf = 0;

    const place = () => {
      const n = ORBIT.length;
      const rx = Math.min(dims.w * 0.4, 360);
      const ry = Math.min(dims.h * 0.17, 80);
      const cy = dims.h * 0.08;
      if (ringRef.current) {
        ringRef.current.style.width = `${rx * 2}px`;
        ringRef.current.style.height = `${ry * 2}px`;
        ringRef.current.style.transform = `translate(-50%, -50%) translateY(${cy}px)`;
      }
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const th = angle + (i * 2 * Math.PI) / n;
        const z = Math.sin(th); // +1 = nearest the viewer
        const t = (z + 1) / 2;
        const s = 0.5 + 0.55 * t;
        el.style.transform = `translate(-50%, -50%) translate3d(${Math.cos(th) * rx}px, ${z * ry + cy}px, 0) scale(${s})`;
        el.style.opacity = String(0.55 + 0.45 * t);
        el.style.filter = `blur(${((1 - t) * 1.4).toFixed(2)}px)`;
        el.style.zIndex = String(Math.round(t * 20));
      });
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible && hoverRef.current < 0) angle += dt * 0.38;
      if (visible) place();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      dims = { w: stage.clientWidth, h: stage.clientHeight };
      place();
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(stage);

    place();
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce]);

  return (
    <div ref={stageRef} className="relative h-[520px] overflow-hidden rounded-3xl border border-nexus-border bg-nexus-surface">
      <span className="pointer-events-none absolute left-1/2 top-[46%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--nx-cyan-rgb)/0.26),transparent_66%)] blur-2xl" aria-hidden="true" />

      {/* orbit path */}
      <div className="pointer-events-none absolute left-1/2 top-[46%]" aria-hidden="true">
        <div ref={ringRef} className="rounded-[50%] border border-dashed border-nexus-cyan/50" />
      </div>

      {/* centre mascot sits at depth 10: front-swinging poses (z > 10) pass over it, back ones behind */}
      <div className="absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-[58%]">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 150, damping: 14 }}
        >
          <motion.img
            src={mascot("world")}
            alt="NexusIQ mascot holding the world"
            draggable={false}
            className="h-[250px] w-auto select-none drop-shadow-[0_18px_28px_rgba(0,22,90,0.25)]"
            animate={reduce ? {} : { y: [0, -12, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={reduce ? {} : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* orbiting poses (positioned every frame by the effect above) */}
      <div className="absolute left-1/2 top-[46%]">
        {ORBIT.map((t, i) => (
          <div
            key={t.slug}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(-1)}
            className="absolute left-0 top-0 w-max cursor-pointer will-change-transform"
          >
            <div className={`relative transition-transform duration-300 ${hover === i ? "scale-125" : ""}`}>
              <img src={mascot(t.slug)} alt={`NexusIQ mascot: ${t.label}`} draggable={false} className="h-[118px] w-auto max-w-none select-none drop-shadow-[0_10px_16px_rgba(0,22,90,0.2)]" />
              <span
                className={`pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-nexus-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-lg transition-all duration-200 ${
                  hover === i ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                }`}
              >
                {t.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="absolute inset-x-0 bottom-5 z-30 text-center text-xs font-semibold uppercase tracking-[0.14em] text-nexus-muted">
        {hover >= 0 ? ORBIT[hover].text : "Hover a mascot to pause the orbit"}
      </p>
    </div>
  );
}
