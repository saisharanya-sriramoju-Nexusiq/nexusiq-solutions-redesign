import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import MascotAccent from "@/components/mascot/MascotAccent";


gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  // GSAP: headline letters rise in one by one; on scroll the content drifts up and softens.
  useGSAP(
    () => {
      if (reduce) return undefined;
      const split = SplitText.create(sectionRef.current.querySelector("h1"), {
        type: "words,chars",
        mask: "chars",
        charsClass: "hero-char",
      });
      gsap.from(split.chars, { yPercent: 115, duration: 1.05, ease: "expo.out", stagger: 0.025, delay: 0.1 });

      // Kinetic type: letters drift away from the cursor and spring back (fine pointers only).
      const masks = split.masks || [];
      let teardown = () => {};
      if (masks.length && window.matchMedia("(pointer: fine)").matches) {
        const movers = masks.map((el) => ({ el, qx: gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" }), qy: gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" }) }));
        let raf = 0;
        let last = null;
        const apply = () => {
          raf = 0;
          if (!last) return;
          movers.forEach((m) => {
            const r = m.el.getBoundingClientRect();
            const cx = r.left + r.width / 2 - (gsap.getProperty(m.el, "x") || 0);
            const cy = r.top + r.height / 2 - (gsap.getProperty(m.el, "y") || 0);
            const dx = cx - last.x;
            const dy = cy - last.y;
            const dist = Math.hypot(dx, dy) || 1;
            const f = Math.max(0, 1 - dist / 140);
            m.qx((dx / dist) * f * 9);
            m.qy((dy / dist) * f * 6);
          });
        };
        const onMove = (e) => {
          last = { x: e.clientX, y: e.clientY };
          if (!raf) raf = requestAnimationFrame(apply);
        };
        const onLeave = () => {
          last = null;
          movers.forEach((m) => { m.qx(0); m.qy(0); });
        };
        sectionRef.current.addEventListener("pointermove", onMove, { passive: true });
        sectionRef.current.addEventListener("pointerleave", onLeave);
        const el = sectionRef.current;
        teardown = () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          if (raf) cancelAnimationFrame(raf);
        };
      }

      const trigger = { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(contentRef.current, { yPercent: -7, opacity: 0.25, ease: "none", scrollTrigger: trigger });
      return () => {
        teardown();
        split.revert();
      };
    },
    { scope: sectionRef, dependencies: [reduce] }
  );

  const fade = (delay) =>
    reduce
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } };

  return (
    <section ref={sectionRef} className="hero-bg hero-stage !border-b-0 relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-28 pt-[96px] text-center">

      <div ref={contentRef} className="page-container relative z-10">
        <motion.div {...fade(0)} className="data-label mb-6">
          Enterprise AI transformation | India · United States · Middle East
        </motion.div>

        <h1 className="mx-auto max-w-[1040px] text-[clamp(1.9rem,1rem+4.2vw,3.75rem)] leading-[1.08]">
          <span className="block text-nexus-text">Make AI a Working Part of</span>
          <span className="headline-gradient block">Your Business</span>
        </h1>

        <motion.p
          {...fade(0.3)}
          className="mx-auto mt-7 max-w-[640px] text-[15px] font-normal leading-[1.6] text-nexus-subtext md:text-base"
        >
          NexusIQ Solutions is an AI transformation company in the USA for teams that want to deliver real results, not just a good demo. We help you pick the right use case, build it, and train your people to run it.
        </motion.p>

        <motion.div {...fade(0.45)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <Link
              to="/company/contact"
              className="btn-aurora group inline-flex items-center gap-2 px-7 py-3.5 text-[13px]"
            >
              Book a Free AI Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
          <Link to="/services" className="btn-outline-navy inline-flex items-center gap-2 px-7 py-3.5 text-[13px]">
            See What We Do
          </Link>
        </motion.div>

        <motion.p {...fade(0.6)} className="mt-7 text-sm leading-relaxed text-nexus-muted">
          Built for enterprises, GCCs, mid-sized companies, and startups.
        </motion.p>
      </div>


      {/* waving mascot: wide screens only, in the empty bottom-right corner */}
      <MascotAccent
        pose="hi" side="right" gesture="wave"
        alt="NexusIQ mascot waving hello"
        delay={0.9}
        className="absolute bottom-[8%] right-[3%] z-[5] hidden min-[1180px]:block"
        imgClass="h-[clamp(190px,36svh,320px)]"
      />

      {/* scroll cue */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        {...fade(0.8)}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-nexus-border bg-[var(--nx-glass-bg)] text-nexus-blue transition-colors hover:border-nexus-cyan"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
