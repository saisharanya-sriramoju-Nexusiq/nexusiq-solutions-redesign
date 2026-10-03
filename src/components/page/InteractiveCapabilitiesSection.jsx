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
        <span className="text-nexus-blue">
          the investment
        </span>
        {parts[1]}
      </>
    );
  }

  const words = rawTitle.split(" ");
  if (words.length <= 2) {
    return (
      <span className="text-nexus-blue">
        {rawTitle}
      </span>
    );
  }

  const head = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");
  return (
    <>
      {head}{" "}
      <span className="text-nexus-blue">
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
  bg = "bg-nexus-surface",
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
      className={`relative ${bg} section-pad border-t border-nexus-border overflow-hidden`}
    >
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8 items-start">

          {/* Column 1: Context & Headline */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-start pr-0 lg:pr-2">
            <h2 className="heading-bar font-heading text-section-title font-semibold tracking-[-0.02em] text-nexus-text leading-[1.14]">
              {renderHeading(title)}
            </h2>

            {subtitle && (
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-nexus-subtext max-w-[420px]">
                {subtitle}
              </p>
            )}
          </div>

          {/* Column 2: Interactive tabs */}
          <div className="lg:col-span-4 xl:col-span-4 w-full h-full">
            <div className="nx-card space-y-2 p-3 h-full flex flex-col justify-center">
              {items.map((item, idx) => {
                const isActive = activeIndex === idx;
                const IconComponent = getCapabilityIcon(item);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 sm:py-3.5 text-left transition-colors duration-200 ${
                      isActive
                        ? "bg-nexus-navy text-white font-semibold"
                        : "text-nexus-subtext hover:bg-nexus-tint hover:text-nexus-text"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <IconComponent
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive ? "text-white" : "text-nexus-blue"
                        }`}
                      />
                      <span className="font-heading text-xs sm:text-[13.5px] truncate">
                        {item.title}
                      </span>
                    </div>

                    <ChevronRight
                      className={`h-3.5 w-3.5 shrink-0 transition-all ${
                        isActive
                          ? "text-white translate-x-0.5"
                          : "text-nexus-muted group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 3: Details card */}
          <div className="lg:col-span-4 xl:col-span-4 w-full h-full">
            <div className="nx-card relative p-6 sm:p-7 xl:p-8 h-full flex flex-col justify-between overflow-hidden">
              <div className="flex flex-col justify-between h-full relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="flex flex-col justify-between h-full space-y-6"
                  >
                    <div>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-nexus-text tracking-[-0.02em] leading-snug mb-3.5">
                        {activeItem.title}
                      </h3>
                      <p className="text-sm md:text-[14.5px] leading-relaxed text-nexus-subtext">
                        {activeItem.description}
                      </p>
                    </div>

                    {activeItem.deliverable && (
                      <div className="group flex cursor-default items-center justify-between gap-3 rounded-lg border border-nexus-border bg-nexus-surface p-4 transition-colors duration-200 hover:border-nexus-cyan/50">
                        <p className="font-heading text-xs sm:text-[13.5px] font-medium text-nexus-text leading-snug flex-1">
                          {activeItem.deliverable}
                        </p>
                        <ChevronRight className="h-4 w-4 shrink-0 text-nexus-blue transition-transform duration-200 group-hover:translate-x-1" />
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