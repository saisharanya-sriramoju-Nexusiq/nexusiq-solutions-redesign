import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import PageIcon from "@/components/page/PageIcon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const pad = (i) => String(i + 1).padStart(2, "0");

function splitLead(text = "") {
  const m = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  return m ? { lead: m[1], rest: m[2] } : { lead: text, rest: "" };
}

/**
 * Image showcase: a large photograph on one side that cross-fades as the reader
 * moves through the five capabilities listed on the other.
 */
export default function GovernanceShowcase({ items }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const n = items.length;

  // entrance
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from(["[data-frame]", "[data-row]"], {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
      });
    },
    { scope: root },
  );

  // cross-fade the photos and open the chosen row
  useGSAP(
    () => {
      const d = reduced() ? 0 : 0.7;
      gsap.utils.toArray("[data-photo]", root.current).forEach((el, i) => {
        gsap.to(el, { opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.06, duration: d, ease: "power2.out" });
      });
      gsap.utils.toArray("[data-detail]", root.current).forEach((el, i) => {
        gsap.to(el, { height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0, duration: d ? 0.5 : 0, ease: "power3.out" });
      });
      gsap.fromTo("[data-caption]", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: d ? 0.5 : 0, ease: "power3.out", delay: d ? 0.15 : 0 });
    },
    { scope: root, dependencies: [active] },
  );

  const onKey = (e) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(n - 1, a + 1));
    if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
  };

  return (
    <div ref={root} className="mx-auto mt-14 grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
      {/* photograph */}
      <div data-frame className="relative overflow-hidden rounded-2xl border border-nexus-border bg-nexus-navy shadow-lg lg:sticky lg:top-28">
        <div className="relative aspect-[4/3]">
          {items.map((it, i) => (
            <img
              key={it.title}
              data-photo
              src={it.image}
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-nexus-navy/85 via-nexus-navy/10 to-transparent" />
          <div data-caption className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 sm:p-7" aria-live="polite">
            <span className="font-mono text-4xl font-semibold leading-none text-nexus-cyan sm:text-5xl">{pad(active)}</span>
            <span className="pb-0.5 font-heading text-lg font-semibold leading-snug text-white sm:text-xl">{items[active].title}</span>
          </div>
        </div>
      </div>

      {/* list */}
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="divide-y divide-nexus-border border-y border-nexus-border">
        {items.map((it, i) => {
          const on = i === active;
          const { lead, rest } = splitLead(it.description);
          return (
            <div key={it.title} data-row className="relative">
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[3px] bg-nexus-blue transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
              />
              <button
                type="button"
                role="tab"
                id={`gov-tab-${i}`}
                aria-selected={on}
                aria-controls={`gov-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onMouseEnter={() => finePointer() && setActive(i)}
                className="flex w-full items-center gap-4 px-5 py-5 text-left outline-none transition-colors focus-visible:bg-nexus-tint sm:px-6"
              >
                <span className={`w-8 shrink-0 font-mono text-sm font-semibold transition-colors ${on ? "text-nexus-blue" : "text-nexus-muted"}`}>{pad(i)}</span>
                <span className={`flex-1 font-heading text-lg font-semibold leading-snug transition-colors sm:text-xl ${on ? "text-nexus-text" : "text-nexus-subtext"}`}>
                  {it.title}
                </span>
                <PageIcon name={it.icon} className={`h-5 w-5 shrink-0 transition-colors ${on ? "text-nexus-blue" : "text-nexus-muted"}`} />
              </button>
              <div
                data-detail
                role="tabpanel"
                id={`gov-panel-${i}`}
                aria-labelledby={`gov-tab-${i}`}
                className="overflow-hidden"
                style={i === 0 ? undefined : { height: 0, opacity: 0 }}
              >
                <div className="pb-6 pl-[4.25rem] pr-6 sm:pl-[4.5rem]">
                  <p className="text-base font-medium leading-relaxed text-nexus-text">{lead}</p>
                  {rest && <p className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base">{rest}</p>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
