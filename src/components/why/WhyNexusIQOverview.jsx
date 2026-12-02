import { useRef, useState } from "react";
import { Code2, Compass, Database, GraduationCap, ShieldCheck, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import WhyHero from "./WhyHero";
import CTASection from "@/components/home/CTASection";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const SERVICE_ICONS = [Compass, Code2, GraduationCap, Users, Database];
const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const initials = (name) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/* ------------------------------------------------------------------ */
/* Scroll motion: headings, paragraphs, staggered groups, scrubbed line */
/* ------------------------------------------------------------------ */
export function useScrollMotion(scope, deps = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const once = (trigger, start = "top 86%") => ({ trigger, start, once: true });

        // Headings: each word springs up from behind a line mask
        gsap.utils.toArray("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 125,
                rotate: 6,
                duration: 1,
                ease: "back.out(1.5)",
                stagger: 0.06,
                scrollTrigger: once(el, "top 88%"),
              }),
          });
        });

        gsap.utils.toArray("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: 40, opacity: 0, duration: 0.95, ease: "power4.out", scrollTrigger: once(el) });
        });

        gsap.utils.toArray("[data-stagger]").forEach((el) => {
          gsap.from(el.children, {
            y: 50,
            opacity: 0,
            scale: 0.96,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.11,
            scrollTrigger: once(el, "top 84%"),
          });
        });

        // Lead paragraphs: words fill in from faded to full colour as you scroll
        gsap.utils.toArray("[data-scrub]").forEach((el) => {
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                opacity: 0.16,
                ease: "none",
                stagger: 0.12,
                scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: 0.5 },
              }),
          });
        });

        // Connector line + step nodes: the line draws with scroll and each node lights as it arrives
        gsap.utils.toArray("[data-line]").forEach((el) => {
          const wrap = el.closest("[data-line-scope]") || el.parentElement;
          const vertical = el.dataset.line === "y";
          const nodes = gsap.utils.toArray("[data-node]", wrap);
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 62%", scrub: 0.6 },
          });
          tl.from(el, vertical ? { scaleY: 0, transformOrigin: "top center", duration: 1 } : { scaleX: 0, transformOrigin: "left center", duration: 1 }, 0);
          nodes.forEach((n, i) => {
            const at = nodes.length > 1 ? (i / (nodes.length - 1)) * 0.9 : 0;
            tl.from(n, { scale: 0.8, opacity: 0.35, duration: 0.12, ease: "back.out(2)" }, at);
            tl.to(n, { boxShadow: "0 0 0 7px rgba(31,202,227,0.22)", duration: 0.12 }, at);
          });
        });

        // Leadership avatars: a ring draws around each one
        gsap.utils.toArray("[data-ring]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", delay: i * 0.08, scrollTrigger: once(el, "top 90%") },
          );
        });

        // Responsible AI: ripples pulse out from the icon while it is on screen
        gsap.utils.toArray("[data-ripples]").forEach((box) => {
          gsap.fromTo(
            box.querySelectorAll("[data-ripple]"),
            { scale: 1, opacity: 0.55 },
            {
              scale: 2.4,
              opacity: 0,
              duration: 2.6,
              ease: "power2.out",
              repeat: -1,
              stagger: 1.3,
              scrollTrigger: { trigger: box, start: "top 95%", end: "bottom 5%", toggleActions: "play pause resume pause" },
            },
          );
        });

        // Systems + people: the two circles drift together and merge as you scroll
        gsap.utils.toArray("[data-venn]").forEach((svg) => {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: svg, start: "top 85%", end: "bottom 50%", scrub: 0.7 },
          });
          tl.to(svg.querySelector("[data-venn-a]"), { x: 62, duration: 1 }, 0)
            .to(svg.querySelector("[data-venn-b]"), { x: -62, duration: 1 }, 0)
            .fromTo(svg.querySelector("[data-venn-core]"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.5 }, 0.55);
        });
      });
      return () => mm.revert();
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}

/* ------------------------------------------------------------------ */
/* Card that tilts toward the pointer, with a glow that follows it     */
/* ------------------------------------------------------------------ */
export function TiltCard({ className = "", children, max = 7 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FINE_POINTER, () => {
        const el = ref.current;
        const glow = el.querySelector("[data-glow]");
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });

        const move = (e) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry((px - 0.5) * max * 2);
          rx(-(py - 0.5) * max * 2);
          glow.style.background = `radial-gradient(280px circle at ${px * 100}% ${py * 100}%, rgba(31,202,227,0.22), transparent 70%)`;
        };
        const enter = () => gsap.to(glow, { opacity: 1, duration: 0.3 });
        const leave = () => {
          rx(0);
          ry(0);
          gsap.to(glow, { opacity: 0, duration: 0.4 });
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
    { scope: ref },
  );

  return (
    <div ref={ref} className={`nx-card relative overflow-hidden will-change-transform ${className}`}>
      <span data-glow aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0" />
      <div className="relative">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Five services: panels that open on hover / focus (desktop)          */
/* ------------------------------------------------------------------ */
function ServicePanels({ items }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const first = useRef(true);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dur = first.current || reduce ? 0 : 0.7;
        first.current = false;
        const panels = gsap.utils.toArray("[data-panel]", root.current);
        panels.forEach((p, i) => {
          const on = i === active;
          gsap.to(p, { flexGrow: on ? 4 : 1, duration: dur, ease: "power3.inOut" });
          gsap.to(p.querySelector("[data-desc]"), {
            opacity: on ? 1 : 0,
            y: on ? 0 : 14,
            duration: on ? 0.5 : 0.2,
            delay: on ? dur * 0.45 : 0,
            ease: "power2.out",
          });
          gsap.to(p.querySelector("[data-icon]"), { scale: on ? 1.15 : 1, duration: dur || 0.01, ease: "back.out(2)" });
        });
        return () => panels.forEach((p) => gsap.set([p, p.querySelector("[data-desc]"), p.querySelector("[data-icon]")], { clearProps: "all" }));
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active] },
  );

  return (
    <div ref={root} data-stagger className="mt-12 flex flex-col gap-3 lg:h-[380px] lg:flex-row">
      {items.map((it, i) => {
        const Icon = SERVICE_ICONS[i];
        const on = i === active;
        return (
          <div
            key={it.label}
            data-panel
            tabIndex={0}
            role="button"
            aria-expanded={on}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-nexus-cyan lg:flex-[1_1_0%] ${
              on ? "border-nexus-cyan bg-nexus-card shadow-[0_18px_40px_-26px_rgba(20,17,15,0.45)]" : "border-nexus-border bg-nexus-card/70 hover:border-nexus-cyan/50"
            }`}
          >
            <div className="flex items-start justify-between">
              <div data-icon className="nx-icon-tile !h-11 !w-11">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <span className="hud-readout opacity-60" aria-hidden="true">0{i + 1}</span>
            </div>
            <div className="mt-8 lg:mt-0">
              <h3 className="font-heading text-lg font-semibold leading-snug text-nexus-text">{it.label}</h3>
              <p data-desc className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base lg:min-w-[260px]">
                {it.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Built for the way you buy": one highlight glides between rows      */
/* ------------------------------------------------------------------ */
function BuyList({ headers, rows }) {
  const box = useRef(null);
  const hl = useRef(null);

  const move = (e) => {
    if (!window.matchMedia(FINE_POINTER).matches) return;
    const row = e.currentTarget;
    gsap.to(hl.current, { y: row.offsetTop, height: row.offsetHeight, opacity: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
    gsap.to(row.querySelector("[data-who]"), { x: 8, duration: 0.3, ease: "power2.out" });
  };
  const out = (e) => gsap.to(e.currentTarget.querySelector("[data-who]"), { x: 0, duration: 0.3, ease: "power2.out" });

  return (
    <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card">
      <div className="hidden grid-cols-[1fr_2fr] gap-6 border-b border-nexus-border bg-nexus-tint px-6 py-3 md:grid">
        {headers.map((h) => (
          <span key={h} className="text-sm font-semibold text-nexus-text">{h}</span>
        ))}
      </div>
      <div
        ref={box}
        data-stagger
        onPointerLeave={() => gsap.to(hl.current, { opacity: 0, duration: 0.3 })}
        className="relative"
      >
        <span
          ref={hl}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-0 border-l-2 border-nexus-cyan bg-nexus-tint opacity-0"
        />
        {rows.map(([who, what]) => (
          <div
            key={who}
            onPointerEnter={move}
            onPointerLeave={out}
            className="relative grid grid-cols-1 gap-1 border-b border-nexus-border px-6 py-5 last:border-b-0 md:grid-cols-[1fr_2fr] md:gap-6"
          >
            <span data-who className="font-heading text-base font-semibold text-nexus-blue">{who}</span>
            <span className="text-sm leading-relaxed text-nexus-subtext md:text-base">{what}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Systems + people: two circles that merge on scroll                  */
/* ------------------------------------------------------------------ */
function GrowTogether() {
  return (
    <svg data-venn viewBox="0 0 420 200" className="mx-auto mt-4 w-full max-w-md" role="img" aria-label="Your systems and your people growing together">
      <g data-venn-a>
        <circle cx="130" cy="100" r="74" className="fill-nexus-cyan/25 stroke-nexus-cyan" strokeWidth="1.5" />
        <text x="100" y="104" textAnchor="middle" className="fill-nexus-text font-heading text-[13px] font-semibold">Your Systems</text>
      </g>
      <g data-venn-b>
        <circle cx="290" cy="100" r="74" className="fill-nexus-orange/25 stroke-nexus-orange" strokeWidth="1.5" />
        <text x="320" y="104" textAnchor="middle" className="fill-nexus-text font-heading text-[13px] font-semibold">Your People</text>
      </g>
      <circle data-venn-core cx="210" cy="100" r="14" className="fill-nexus-text" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */
export function Split({ id, bg, title, children }) {
  return (
    <section id={id} className={`relative ${bg} section-pad border-t border-nexus-border`}>
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2
                data-split
                className="heading-bar font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-nexus-text text-balance sm:text-3xl lg:text-[34px]"
              >
                {title}
              </h2>
            </div>
          </div>
          <div className="space-y-5 lg:col-span-7">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Para({ children, lead = false }) {
  return (
    <p
      {...(lead ? { "data-scrub": "" } : { "data-reveal": "" })}
      className={lead ? "text-lg leading-relaxed text-nexus-text" : "text-base leading-relaxed text-nexus-subtext"}
    >
      {children}
    </p>
  );
}

export function CenterHead({ title }) {
  return (
    <h2
      data-split
      className="mx-auto max-w-3xl text-center font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-nexus-text text-balance sm:text-3xl lg:text-[34px]"
    >
      {title}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
export default function WhyNexusIQOverview({ content, breadcrumb = [] }) {
  const root = useRef(null);
  useScrollMotion(root);
  const d = content.page;

  return (
    <div ref={root}>
      <WhyHero
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
        breadcrumb={breadcrumb}
        primaryCta={content.primaryCta}
      />

      {/* 1. Why good AI plans often stall */}
      <Split id="stall" bg="bg-nexus-bg" title={d.stall.title}>
        {d.stall.paragraphs.map((p, i) => (
          <Para key={i} lead={i === 0}>{p}</Para>
        ))}
      </Split>

      {/* 2. More than advice + five services */}
      <section id="stay-until-live" className="relative bg-nexus-surface section-pad border-t border-nexus-border">
        <div className="page-container">
          <CenterHead title={d.stay.title} />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center">
            {d.stay.paragraphs.map((p, i) => (
              <p key={i} data-reveal className="text-base leading-relaxed text-nexus-subtext">{p}</p>
            ))}
          </div>
          <ServicePanels items={d.stay.list} />
        </div>
      </section>

      {/* 3. Messy side of daily work */}
      <Split id="messy-side" bg="bg-nexus-bg" title={d.messy.title}>
        {d.messy.paragraphs.map((p, i) => (
          <Para key={i} lead={i === 0}>{p}</Para>
        ))}
      </Split>

      {/* 4. Systems and people */}
      <Split id="systems-people" bg="bg-nexus-surface" title={d.people.title}>
        {d.people.paragraphs.map((p, i) => (
          <Para key={i} lead={i === 0}>{p}</Para>
        ))}
        <GrowTogether />
      </Split>

      {/* 5. Leadership */}
      <section id="leadership" className="relative bg-nexus-bg section-pad border-t border-nexus-border">
        <div className="page-container">
          <CenterHead title={d.leadership.title} />
          <p data-reveal className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-nexus-subtext">
            {d.leadership.intro}
          </p>
          <div data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {d.leadership.people.map((p, i) => (
              <TiltCard key={p.name} className={`p-6 text-center ${i >= 3 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <div aria-hidden="true" className="relative mx-auto h-[76px] w-[76px]">
                  <svg className="absolute inset-0 -rotate-90 text-nexus-cyan" viewBox="0 0 76 76" fill="none">
                    <circle data-ring cx="38" cy="38" r="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="0" />
                  </svg>
                  <div className="absolute inset-[6px] flex items-center justify-center rounded-full border border-nexus-cyan/30 bg-nexus-tint font-heading text-lg font-bold text-nexus-blue">
                    {initials(p.name)}
                  </div>
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-nexus-text">{p.name}</h3>
                <p className="mt-1 text-sm text-nexus-subtext md:text-base">{p.role}</p>
              </TiltCard>
            ))}
          </div>
          <p data-reveal className="mx-auto mt-10 max-w-2xl text-center text-lg leading-relaxed text-nexus-text">
            {d.leadership.closing}
          </p>
        </div>
      </section>

      {/* 6. Built for the way you buy */}
      <section id="how-you-buy" className="relative bg-nexus-surface section-pad border-t border-nexus-border">
        <div className="page-container">
          <CenterHead title={d.buy.title} />
          <BuyList headers={d.buy.headers} rows={d.buy.rows} />
          <p data-reveal className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-nexus-subtext">
            {d.buy.after}
          </p>
        </div>
      </section>

      {/* 7. Responsible AI */}
      <section id="responsible-ai" className="relative bg-nexus-bg section-pad border-t border-nexus-border">
        <div className="page-container">
          <div data-reveal className="mx-auto max-w-4xl">
            <TiltCard max={3} className="!rounded-2xl !border-nexus-cyan/40 p-8 text-center sm:p-12">
              <div className="flex flex-col items-center gap-6">
                <div data-ripples className="relative">
                  <span data-ripple aria-hidden="true" className="absolute inset-0 rounded-lg border border-nexus-cyan" />
                  <span data-ripple aria-hidden="true" className="absolute inset-0 rounded-lg border border-nexus-cyan" />
                  <div className="nx-icon-tile relative !h-14 !w-14">
                    <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-nexus-text text-balance sm:text-3xl">
                  {d.responsible.title}
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-nexus-subtext md:text-lg">{d.responsible.paragraph}</p>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 8. What happens when you contact us */}
      <section id="contact-process" className="relative bg-nexus-surface section-pad border-t border-nexus-border">
        <div className="page-container">
          <CenterHead title={d.contact.title} />
          <p data-reveal className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-nexus-subtext">
            {d.contact.intro}
          </p>

          <div className="relative mt-14">
            <div aria-hidden="true" className="absolute left-8 right-8 top-8 hidden h-[1.5px] bg-nexus-border md:block" />
            <div
              aria-hidden="true"
              data-line
              className="absolute left-8 right-8 top-8 hidden h-[2px] bg-gradient-to-r from-nexus-cyan to-nexus-orange md:block"
            />
            <div data-stagger className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {d.contact.steps.map((s, i) => (
                <div key={s.label} className="flex flex-col items-center md:items-stretch">
                  <div data-node className="relative flex h-16 w-16 items-center justify-center rounded-full border border-nexus-cyan bg-nexus-card font-mono text-base font-bold text-nexus-text">
                    {i + 1}
                  </div>
                  <TiltCard className="mt-6 w-full p-6">
                    <h3 className="font-heading text-lg font-semibold text-nexus-text md:text-xl">{s.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base">{s.text}</p>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>

          <p data-reveal className="mx-auto mt-12 max-w-2xl text-center text-lg leading-relaxed text-nexus-text">
            {d.contact.closing}
          </p>
        </div>
      </section>

      <CTASection
        eyebrow=""
        title={content.cta.title}
        subtitle={content.cta.subtitle}
        buttonText={content.cta.buttonText}
        buttonHref={content.cta.buttonHref}
      />
    </div>
  );
}
