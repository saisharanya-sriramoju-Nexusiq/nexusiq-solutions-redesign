import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useHomeVariants } from "@/lib/homeMotion";
import { DecryptText, ScrollFill } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const SERVICES = [
  { num: "01", title: "AI Consulting", href: "/services/ai-consulting" },
  { num: "02", title: "Corporate Training", href: "/services/corporate-ai-training" },
  { num: "03", title: "AI Talent Deployment", href: "/services/ai-talent-deployment" },
  { num: "04", title: "Product Development", href: "/services/ai-product-development" },
  { num: "05", title: "Technology Consulting", href: "/services/technology-consulting" },
];

const N = SERVICES.length;
const STEP = 1 / (N + 0.4); // scroll progress at which each slot is filled, in order

/** One slot: a dashed blueprint outline; the service card drops in when the node reaches it. */
function Slot({ s, i, progress, reduce }) {
  const start = i * STEP;
  const end = start + STEP * 0.7;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [-22, 0]);
  const scale = useTransform(progress, [start, end], [0.96, 1]);

  return (
    <div className="relative min-h-[150px] lg:min-h-[190px]">
      {/* empty slot */}
      <div className="absolute inset-0 rounded-xl border border-dashed border-nexus-border">
      </div>

      {/* the placed card */}
      <motion.div style={reduce ? undefined : { opacity, y, scale }} className="relative h-full">
        <div
          className="group relative flex h-full min-h-[150px] flex-col justify-between rounded-xl border border-nexus-cyan/50 bg-nexus-card p-5 shadow-[0_18px_40px_-26px_rgba(20,17,15,0.45)] transition-colors duration-300 hover:border-nexus-cyan lg:min-h-[190px]"
        >
          {/* corner ticks, like a placed part */}
          <span aria-hidden="true" className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-nexus-cyan" />
          <span aria-hidden="true" className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-nexus-cyan" />
          <span className="hud-readout">
            <b>{s.num}</b>
          </span>
          <span className="mt-6 block text-lg font-bold leading-snug text-nexus-text transition-colors duration-300 group-hover:text-nexus-blue sm:text-xl">
            {s.title}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServicesSection() {
  const v = useHomeVariants();
  const reduce = useReducedMotion();
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 82%", "end 58%"] });
  const nodeLeft = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="services" className="relative bg-nexus-bg section-pad">
      {/* mascot in the empty side gutter beside the heading (wide screens only) */}
      <MascotAccent pose="laptop" side="right" className="absolute top-20 right-[2.5%] hidden min-[1180px]:block" imgClass="h-[190px]" />
      <div className="page-container">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Heading block */}
          <motion.div {...v.heading} className="mx-auto max-w-[680px]">
            <h2 className="text-balance text-2xl text-nexus-text sm:text-3xl md:text-4xl">
              <DecryptText text="Five Services, One Partner for Your AI Goals" />
            </h2>
            <ScrollFill className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-nexus-subtext">
              Our consulting work covers strategy, roadmaps, and use case selection, backed by AI consulting services in the United States for American clients who want a hands-on partner.
            </ScrollFill>
          </motion.div>
        </div>

        {/* blueprint track with the travelling node */}
        <div ref={trackRef} className="mt-12">
          <div className="relative mb-5 h-6" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 h-px bg-nexus-border" />
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
              {Array.from({ length: N }).map((_, i) => (
                <span key={i} className="h-2 w-px bg-nexus-border" />
              ))}
            </div>
            <motion.span
              style={reduce ? { left: "100%" } : { left: nodeLeft }}
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-nexus-cyan bg-nexus-bg shadow-[0_0_16px_2px_rgb(var(--nx-cyan-rgb)/0.45)]"
            >
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-nexus-orange" />
            </motion.span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((s, i) => (
              <Slot key={s.title} s={s} i={i} progress={scrollYProgress} reduce={reduce} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
