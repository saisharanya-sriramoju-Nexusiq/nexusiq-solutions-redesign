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
        <span className="nx-gradient-text">
          the investment
        </span>
        {parts[1]}
      </>
    );
  }

  const words = rawTitle.split(" ");
  if (words.length <= 2) {
    return (
      <span className="nx-gradient-text">
        {rawTitle}
      </span>
    );
  }

  const head = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");
  return (
    <>
      {head}{" "}
      <span className="nx-gradient-text">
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
  bg = "bg-nx-base",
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
      className={`relative ${bg} section-pad border-t border-nx-accent/[0.16] overflow-hidden select-none`}
    >
      {/* 1. Earth Orbital Horizon Background Graphic (Top-Right) */}
      <div className="pointer-events-none absolute -top-10 -right-8 w-[72%] max-w-[920px] h-[580px] overflow-hidden -z-0">
        <img
          src="/images/earth_horizon.jpg"
          alt=""
          className="w-full h-full object-cover object-left-bottom opacity-85 mix-blend-screen"
        />
        {/* Seamless vignette blending with section dark navy background */}
        <div className="absolute inset-0 bg-gradient-to-t from-nx-base via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-nx-base via-nx-base/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-nx-base/70 via-transparent to-nx-base" />
      </div>

      {/* 2. Ambient Atmosphere & Horizon Glow Arcs */}
      <div className="pointer-events-none absolute top-4 right-16 w-[600px] h-[400px] rounded-full bg-nx-accent/15 blur-[120px] -z-0" />
      <div className="pointer-events-none absolute left-0 bottom-0 w-[420px] h-[360px] rounded-full bg-nx-brand/40 blur-[140px] -z-0" />

      {/* 3. Subtle curved planetary rim line across the lower section */}
      <div className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[1200px] h-[220px] rounded-[100%] border-t border-nx-accent/20 blur-[0.5px] -z-0" />

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8 items-start">
          
          {/* Column 1: Context & Headline (Left - aligned to exact top starting line of grids 2 & 3) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-start pt-6 sm:pt-10 lg:pt-14 xl:pt-16 pr-0 lg:pr-2">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-bold tracking-tight text-nx-text leading-[1.14]">
              {renderHeading(title)}
            </h2>

            {subtitle && (
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-nx-text2 max-w-[420px]">
                {subtitle}
              </p>
            )}
          </div>

          {/* Column 2: Slanted Parallelogram Interactive Tabs (Center / 1st Grid) */}
          <div className="lg:col-span-4 xl:col-span-4 w-full h-full">
            <div className="relative transform lg:-skew-x-[7deg] rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-3 shadow-nx-card space-y-2 transition-all h-full flex flex-col justify-center">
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
                        ? "bg-nx-accent text-nx-base font-semibold shadow-nx-focus border border-nx-accent-hover/50"
                        : "text-nx-text2 hover:bg-nx-accent/10 hover:text-nx-text border border-transparent"
                    }`}
                  >
                    {/* Unskew the inner contents so text & icons remain upright and crisp while following the card slant */}
                    <div className="transform lg:skew-x-[7deg] flex items-center gap-3 min-w-0">
                      <IconComponent
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive ? "text-nx-base" : "text-nx-accent group-hover:text-nx-accent-hover"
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
                            ? "text-nx-base translate-x-0.5"
                            : "text-nx-muted group-hover:text-nx-text group-hover:translate-x-0.5"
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
            <div className="relative transform-none md:-skew-x-[7deg] motion-reduce:transform-none rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-6 sm:p-7 xl:p-8 shadow-nx-card transition-all duration-300 h-full flex flex-col justify-between overflow-hidden [backface-visibility:hidden] [transform-style:preserve-3d] subpixel-antialiased">
              {/* Corner cyan atmospheric ambient flare */}
              <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-nx-accent/20 blur-2xl" />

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
                      <h3 className="font-heading text-2xl sm:text-[28px] xl:text-[30px] font-bold text-nx-text tracking-tight leading-snug mb-3.5 [backface-visibility:hidden]">
                        {activeItem.title}
                      </h3>
                      {/* Paragraph: shares the exact same slanted left margin */}
                      <p className="text-xs sm:text-sm md:text-[14.5px] leading-relaxed text-nx-text2 [backface-visibility:hidden]">
                        {activeItem.description}
                      </p>
                    </div>

                    {/* Inner CTA box: edges run 100% parallel to outer card with matching angle and arrow */}
                    {activeItem.deliverable && (
                      <div className="rounded-xl border border-nx-accent/[0.16] bg-nx-base p-4 hover:border-nx-accent/50 transition-all duration-300 flex items-center justify-between gap-3 group cursor-default [backface-visibility:hidden]">
                        <p className="font-heading text-xs sm:text-[13.5px] font-medium text-nx-text leading-snug flex-1 [backface-visibility:hidden]">
                          {activeItem.deliverable}
                        </p>
                        <ChevronRight className="h-4 w-4 shrink-0 text-nx-accent transition-transform duration-300 group-hover:translate-x-1" />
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