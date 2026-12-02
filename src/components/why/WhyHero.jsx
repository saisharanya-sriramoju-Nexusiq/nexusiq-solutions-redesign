import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Hero for the Why NexusIQ page.
 * Load: breadcrumb drops in, headline springs up word by word, subtitle reveals line by line, CTA pops.
 * Pointer: a spotlight follows the cursor and lights up the grid beneath it, orbs drift at different
 *          depths, the headline leans toward the cursor, and the CTA is magnetic.
 * Scroll:  content eases up and fades as the hero leaves.
 * Reduced motion / touch: static hero, nothing moves.
 */
export default function WhyHero({ title, subtitle, breadcrumb = [], primaryCta }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const el = root.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const h1 = el.querySelector("[data-h-title]");
        const sub = el.querySelector("[data-h-sub]");

        gsap.from("[data-h-crumb]", { y: -14, opacity: 0, duration: 0.7, ease: "power3.out" });

        SplitText.create(h1, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 125,
              rotate: 7,
              duration: 1.1,
              ease: "back.out(1.6)",
              stagger: 0.07,
              delay: 0.15,
            }),
        });

        if (sub) {
          SplitText.create(sub, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, { yPercent: 105, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: 0.75 }),
          });
        }

        gsap.from("[data-h-cta]", { y: 24, opacity: 0, scale: 0.88, duration: 0.9, ease: "back.out(2)", delay: 1.3 });
        gsap.from("[data-orb-in]", { scale: 0, opacity: 0, duration: 1.8, ease: "expo.out", stagger: 0.18 });

        // Idle float on the inner orb elements (outer ones are used for pointer parallax)
        gsap.utils.toArray("[data-orb-in]").forEach((o, i) => {
          gsap.to(o, { y: i % 2 ? 22 : -22, x: i % 2 ? -12 : 12, duration: 4 + i * 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });

        // Content drifts up and softens as the hero scrolls away
        gsap.to("[data-h-content]", {
          y: -70,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add(FINE_POINTER, () => {
        const h1 = el.querySelector("[data-h-title]");
        const cta = el.querySelector("[data-h-magnet]");
        const depths = gsap.utils.toArray("[data-depth]", el).map((node) => ({
          x: gsap.quickTo(node, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(node, "y", { duration: 0.9, ease: "power3.out" }),
          d: parseFloat(node.dataset.depth),
        }));
        const rx = gsap.quickTo(h1, "rotationX", { duration: 0.8, ease: "power3.out" });
        const ry = gsap.quickTo(h1, "rotationY", { duration: 0.8, ease: "power3.out" });
        const mx = cta ? gsap.quickTo(cta, "x", { duration: 0.5, ease: "power3.out" }) : null;
        const my = cta ? gsap.quickTo(cta, "y", { duration: 0.5, ease: "power3.out" }) : null;
        gsap.set(h1, { transformPerspective: 900 });

        // Spotlight position is eased through a proxy and written to CSS variables
        const pos = { x: el.clientWidth / 2, y: el.clientHeight / 3 };
        const paint = () => {
          el.style.setProperty("--mx", `${pos.x}px`);
          el.style.setProperty("--my", `${pos.y}px`);
        };
        paint();

        const move = (e) => {
          const r = el.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          const nx = px / r.width - 0.5;
          const ny = py / r.height - 0.5;

          gsap.to(pos, { x: px, y: py, duration: 0.55, ease: "power3.out", overwrite: true, onUpdate: paint });
          depths.forEach(({ x, y, d }) => {
            x(-nx * d);
            y(-ny * d);
          });
          ry(nx * 5);
          rx(-ny * 4);

          if (cta) {
            const c = cta.getBoundingClientRect();
            const dx = e.clientX - (c.left + c.width / 2);
            const dy = e.clientY - (c.top + c.height / 2);
            const near = Math.hypot(dx, dy) < 140;
            mx(near ? dx * 0.35 : 0);
            my(near ? dy * 0.35 : 0);
          }
        };
        const enter = () => gsap.to(el, { "--spot": 1, duration: 0.5 });
        const leave = () => {
          gsap.to(el, { "--spot": 0, duration: 0.8 });
          depths.forEach(({ x, y }) => {
            x(0);
            y(0);
          });
          rx(0);
          ry(0);
          if (mx) {
            mx(0);
            my(0);
          }
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerenter", enter);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{ "--spot": 0, "--mx": "50%", "--my": "30%" }}
      className="hero-bg relative flex min-h-[560px] items-center overflow-hidden pb-16 pt-[96px] lg:min-h-[80svh]"
    >
      {/* Spotlight + grid that lights up under the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: "var(--spot)",
          background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(31,202,227,0.16), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: "var(--spot)",
          backgroundImage:
            "linear-gradient(rgba(31,202,227,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(31,202,227,0.55) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage: "radial-gradient(260px circle at var(--mx) var(--my), #000, transparent 100%)",
          maskImage: "radial-gradient(260px circle at var(--mx) var(--my), #000, transparent 100%)",
        }}
      />

      {/* Depth layers (outer = pointer parallax, inner = entrance + idle float) */}
      <div aria-hidden="true" data-depth="70" className="pointer-events-none absolute -left-24 top-16 h-72 w-72">
        <div data-orb-in className="h-full w-full rounded-full bg-nexus-cyan/20 blur-3xl" />
      </div>
      <div aria-hidden="true" data-depth="45" className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64">
        <div data-orb-in className="h-full w-full rounded-full bg-nexus-orange/15 blur-3xl" />
      </div>
      <div aria-hidden="true" data-depth="110" className="pointer-events-none absolute left-[10%] top-[58%] hidden h-24 w-24 md:block">
        <div data-orb-in className="h-full w-full rounded-full border border-nexus-cyan/50" />
      </div>
      <div aria-hidden="true" data-depth="90" className="pointer-events-none absolute right-[12%] top-[22%] hidden h-14 w-14 md:block">
        <div data-orb-in className="h-full w-full rounded-full border-2 border-nexus-orange/50" />
      </div>
      <div aria-hidden="true" data-depth="130" className="pointer-events-none absolute right-[26%] top-[70%] hidden h-3 w-3 md:block">
        <div data-orb-in className="h-full w-full rounded-full bg-nexus-cyan" />
      </div>

      <div className="page-container relative z-10 w-full">
        {breadcrumb.length > 0 && (
          <nav data-h-crumb className="mb-8 flex flex-wrap items-center justify-start gap-1.5 text-xs text-nexus-muted">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {b.href ? (
                  <Link to={b.href} className="transition-colors hover:text-nexus-blue hover:underline">{b.label}</Link>
                ) : (
                  <span className="text-nexus-text">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div data-h-content className="text-center">
          <h1
            data-h-title
            className="heading-bar mx-auto max-w-[900px] font-heading text-page-title font-semibold leading-[1.12] tracking-[-0.02em] text-nexus-text text-balance"
          >
            {title}
          </h1>

          {subtitle && (
            <p data-h-sub className="mx-auto mt-5 max-w-[760px] text-sm font-normal leading-[1.7] text-nexus-subtext text-pretty md:text-base">
              {subtitle}
            </p>
          )}

          {primaryCta && (
            <div data-h-cta className="mt-8 flex justify-center">
              <Link
                data-h-magnet
                to={primaryCta.href}
                className="btn-aurora inline-flex items-center gap-2 px-6 py-3 text-sm font-medium"
              >
                {primaryCta.text}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
