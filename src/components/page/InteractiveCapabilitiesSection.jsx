import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  BarChart3,
  Lightbulb,
  Layers,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Briefcase,
  Cpu,
  Users,
  Building2,
  Compass,
  Gauge,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

function getCapabilityIcon(item) {
  const iconName = (item?.icon || "").toLowerCase();
  const t = (item?.title || "").toLowerCase();
  if (iconName === "briefcase" || t.includes("executive")) return Briefcase;
  if (iconName === "sparkles" || t.includes("generative")) return Sparkles;
  if (iconName === "cpu" || t.includes("engineering")) return Cpu;
  if (iconName === "users" || t.includes("role-based")) return Users;
  if (iconName === "building2" || t.includes("academies") || t.includes("academy")) return Building2;
  if (t.includes("strategy")) return Target;
  if (t.includes("readiness") || t.includes("assessment")) return BarChart3;
  if (t.includes("discovery") || t.includes("use-case")) return Lightbulb;
  if (t.includes("architecture") || t.includes("advisory") || t.includes("technology")) return Layers;
  if (t.includes("governance")) return ShieldCheck;
  return Sparkles;
}

function renderHeading(rawTitle) {
  if (!rawTitle) return null;
  if (typeof rawTitle !== "string") return rawTitle;

  if (rawTitle.toLowerCase().includes("the investment")) {
    const parts = rawTitle.split(/the investment/i);
    return (
      <>
        {parts[0]}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] via-[#00E5FF] to-[#38BDF8] drop-shadow-[0_0_20px_rgba(0,210,255,0.55)]">
          the investment
        </span>
        {parts[1]}
      </>
    );
  }

  const words = rawTitle.split(" ");
  if (words.length <= 2) {
    return (
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] via-[#00E5FF] to-[#38BDF8] drop-shadow-[0_0_20px_rgba(0,210,255,0.55)]">
        {rawTitle}
      </span>
    );
  }

  const head = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");
  return (
    <>
      {head}{" "}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] via-[#00E5FF] to-[#38BDF8] drop-shadow-[0_0_20px_rgba(0,210,255,0.55)]">
        {tail}
      </span>
    </>
  );
}

export default function InteractiveCapabilitiesSection({
  title = "Resolve the questions that shape the investment",
  subtitle = "Your teams see opportunities everywhere. The challenge is deciding which ones connect to a business problem with enough value, data feasibility and operational fit to justify moving forward.",
  kicker = "AI CONSULTING",
  items = [],
  bg = "bg-[#020716]",
  id,
}) {
  // Find "governance" or default to 0
  const defaultIdx = items.findIndex((it) =>
    (it?.title || "").toLowerCase().includes("governance")
  );
  const [activeIndex, setActiveIndex] = useState(defaultIdx >= 0 ? defaultIdx : 0);

  if (!items || items.length === 0) return null;

  const activeItem = items[activeIndex] || items[0];

  return (
    <section
      id={id}
      className={`relative ${bg} py-16 sm:py-20 lg:py-24 border-t border-nexus-border/40 overflow-hidden select-none`}
    >
      {/* 1. Earth Orbital Horizon Background Graphic (Top-Right) */}
      <div className="pointer-events-none absolute -top-10 -right-8 w-[72%] max-w-[920px] h-[580px] overflow-hidden -z-0">
        <img
          src="/images/earth_horizon.jpg"
          alt=""
          className="w-full h-full object-cover object-left-bottom opacity-85 mix-blend-screen"
        />
        {/* Seamless vignette blending with section dark navy background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020716] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020716] via-[#020716]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020716]/70 via-transparent to-[#020716]" />
      </div>

      {/* 2. Ambient Atmosphere & Horizon Glow Arcs */}
      <div className="pointer-events-none absolute top-4 right-16 w-[600px] h-[400px] rounded-full bg-cyan-500/15 blur-[120px] -z-0" />
      <div className="pointer-events-none absolute left-0 bottom-0 w-[420px] h-[360px] rounded-full bg-blue-900/15 blur-[140px] -z-0" />

      {/* 3. Subtle curved planetary rim line across the lower section */}
      <div className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[1200px] h-[220px] rounded-[100%] border-t border-cyan-400/20 shadow-[0_-12px_36px_rgba(0,195,255,0.18)] blur-[0.5px] -z-0" />

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8 items-start">
          
          {/* Column 1: Context & Headline (Left - aligned to exact top starting line of grids 2 & 3) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-start pt-6 sm:pt-10 lg:pt-14 xl:pt-16 pr-0 lg:pr-2">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-bold tracking-tight text-white leading-[1.14]">
              {renderHeading(title)}
            </h2>

            {subtitle && (
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-300/90 max-w-[420px]">
                {subtitle}
              </p>
            )}
          </div>

          {/* Column 2: Slanted Parallelogram Interactive Tabs (Center / 1st Grid) */}
          <div className="lg:col-span-4 xl:col-span-4 w-full h-full">
            <div className="relative transform lg:-skew-x-[7deg] rounded-2xl border border-cyan-400/35 bg-[#030e28]/75 p-3 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.6),0_0_24px_rgba(0,195,255,0.14)] space-y-2 transition-all h-full flex flex-col justify-center">
              {items.map((item, idx) => {
                const isActive = activeIndex === idx;
                const IconComponent = getCapabilityIcon(item);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full items-center justify-between gap-3 px-4 py-3 sm:py-3.5 rounded-xl text-left transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-[#1464D9] via-[#0E7CE5] to-[#00C2E8] text-white font-semibold shadow-[0_0_26px_rgba(0,194,232,0.55)] border border-cyan-200/50"
                        : "text-slate-300 hover:bg-white/[0.07] hover:text-white border border-transparent"
                    }`}
                  >
                    {/* Unskew the inner contents so text & icons remain upright and crisp while following the card slant */}
                    <div className="transform lg:skew-x-[7deg] flex items-center gap-3 min-w-0">
                      <IconComponent
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive ? "text-white" : "text-cyan-400/80 group-hover:text-cyan-300"
                        }`}
                      />
                      <span className="font-heading text-xs sm:text-[13.5px] tracking-tight truncate">
                        {item.title}
                      </span>
                    </div>

                    <div className="transform lg:skew-x-[7deg]">
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all ${
                          isActive
                            ? "text-white translate-x-0.5"
                            : "text-slate-400/40 group-hover:text-slate-200 group-hover:translate-x-0.5"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 3: Parallel Slanted Spotlight Details Card (Right / 2nd Grid) */}
          <div className="lg:col-span-4 xl:col-span-4 w-full h-full">
            {/*
              Card Container:
              - Tilt applied via `md:-skew-x-[7deg]`
              - Preserves 3D surface plane and prevents blurry text with `[backface-visibility:hidden]` and `subpixel-antialiased`
              - Responsive: on mobile (<768px), tilt is removed via `transform-none` for optimal readability
              - Respects accessibility via `motion-reduce:transform-none`
            */}
            <div className="relative transform-none md:-skew-x-[7deg] motion-reduce:transform-none rounded-2xl border border-cyan-400/35 bg-[#030e28]/75 p-6 sm:p-7 xl:p-8 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.6),0_0_24px_rgba(0,195,255,0.14)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden [backface-visibility:hidden] [transform-style:preserve-3d] subpixel-antialiased">
              {/* Corner cyan atmospheric ambient flare */}
              <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />

              {/* Children inherit the exact same tilt plane so all text, headings, and inner CTA box are printed on the tilted surface */}
              <div className="flex flex-col justify-between h-full relative z-10 [backface-visibility:hidden]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="flex flex-col justify-between h-full space-y-6"
                  >
                    <div>
                      {/* Heading: perfectly aligned along the card's slanted left edge */}
                      <h3 className="font-heading text-2xl sm:text-[28px] xl:text-[30px] font-bold text-white tracking-tight leading-snug mb-3.5 [backface-visibility:hidden]">
                        {activeItem.title}
                      </h3>
                      {/* Paragraph: shares the exact same slanted left margin */}
                      <p className="text-xs sm:text-sm md:text-[14.5px] leading-relaxed text-slate-200/90 [backface-visibility:hidden]">
                        {activeItem.description}
                      </p>
                    </div>

                    {/* Inner CTA box: edges run 100% parallel to outer card with matching angle and arrow */}
                    {activeItem.deliverable && (
                      <div className="rounded-xl border border-cyan-500/35 bg-[#020b1e]/90 p-4 shadow-inner hover:border-cyan-400/60 hover:bg-[#020d26]/95 transition-all duration-300 flex items-center justify-between gap-3 group cursor-default [backface-visibility:hidden]">
                        <p className="font-heading text-xs sm:text-[13.5px] font-medium text-slate-100 leading-snug flex-1 [backface-visibility:hidden]">
                          {activeItem.deliverable}
                        </p>
                        <ChevronRight className="h-4 w-4 shrink-0 text-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

