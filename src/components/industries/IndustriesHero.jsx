import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useTheme from "@/lib/useTheme";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Car,
  Factory,
  Landmark,
  Cpu,
  HeartPulse,
  ShoppingBag,
  Flame,
  Building2,
  ShieldCheck,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];
const INTERVAL_MS = 3200;

/**
 * One entry per industry. `word` is what appears in the headline; the same
 * entry owns a floating tile. When its word is showing, that tile "plays":
 * it lifts, saturates, ripples and its icon runs its own looping motion.
 */
const INDUSTRIES = [
  {
    word: "automotive",
    label: "Automotive",
    icon: Car,
    bg: "#E6F0FF",
    fg: "#2F6FDE",
    pos: { top: "10%", left: "16%" },
    size: 120,
    iconMotion: { x: [-8, 8, -8], transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "manufacturing",
    label: "Manufacturing",
    icon: Factory,
    bg: "#E4F6EE",
    fg: "#1E9A6B",
    pos: { top: "55%", left: "12%" },
    size: 120,
    iconMotion: { y: [0, -5, 0], rotate: [0, -4, 4, 0], transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "banking",
    label: "Banking & Financial",
    icon: Landmark,
    bg: "#FCE9F6",
    fg: "#C0489E",
    pos: { top: "33%", left: "52%" },
    size: 100,
    iconMotion: { scale: [1, 1.15, 1], transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "technology",
    label: "Technology",
    icon: Cpu,
    bg: "#EAE8FF",
    fg: "#5B52D6",
    pos: { top: "8%", right: "16%" },
    size: 120,
    iconMotion: { rotate: [0, 90, 90, 180], scale: [1, 1.1, 1.1, 1], transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "healthcare",
    label: "Healthcare & Life Sciences",
    icon: HeartPulse,
    bg: "#FFF1E3",
    fg: "#D9731A",
    pos: { top: "28%", right: "54%" },
    size: 100,
    iconMotion: { scale: [1, 1.22, 1, 1.15, 1], transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "retail",
    label: "Retail & Consumer",
    icon: ShoppingBag,
    bg: "#FFE9EC",
    fg: "#D6455D",
    pos: { top: "47%", right: "12%" },
    size: 100,
    iconMotion: { rotate: [-10, 10, -10], transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "oil and gas",
    label: "Oil & Gas",
    icon: Flame,
    bg: "#FFF6D9",
    fg: "#B88A00",
    pos: { top: "65%", right: "52%" },
    size: 96,
    iconMotion: { scale: [1, 1.18, 0.95, 1.12, 1], y: [0, -3, 0, -2, 0], transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "enterprise services",
    label: "Enterprise Services",
    icon: Building2,
    bg: "#EEF0F4",
    fg: "#4A5568",
    pos: { top: "78%", left: "50%" },
    size: 96,
    iconMotion: { y: [0, -6, 0], transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } },
  },
  {
    word: "the public sector",
    label: "Government & Public Sector",
    icon: ShieldCheck,
    bg: "#E3F4FA",
    fg: "#1B8CB0",
    pos: { top: "80%", right: "14%" },
    size: 110,
    iconMotion: { scale: [1, 1.14, 1], rotate: [0, -6, 6, 0], transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } },
  },
];

function RotatingWord({ index }) {
  const reduce = useReducedMotion();
  const word = INDUSTRIES[index].word;
  return (
    <span aria-hidden="true" className="relative inline-block min-h-[1.15em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="inline-block"
          initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -12, filter: "blur(10px)" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function IndustryTile({ industry, active }) {
  const reduce = useReducedMotion();
  const { icon: Icon, bg, fg: fgLight, pos, size, iconMotion } = industry;
  const play = active && !reduce;
  const dark = useTheme().theme === "dark";
  const fg = dark ? "#4DB87A" : fgLight; // brand cyan accent in dark mode

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute hidden xl:block"
      style={{ width: size, height: size, ...pos }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: active ? 1 : dark ? 0.8 : 0.38,
        scale: active ? 1.14 : 1,
        zIndex: active ? 2 : 1,
      }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* gentle idle drift so inactive tiles still feel alive */}
      <motion.div
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--tile-bg)] dark:bg-[var(--tile-bg-dark)]"
        style={{
          "--tile-bg": bg,
          "--tile-bg-dark": `color-mix(in srgb, ${fg} 30%, #0C1A3B)`,
          filter: active ? "none" : `saturate(${dark ? 0.85 : 0.45})`,
          boxShadow: active ? `0 18px 40px -16px ${fg}66` : "none",
          border: dark ? `1px solid ${fg}${active ? "88" : "44"}` : "none",
          transition: "filter .6s ease, box-shadow .6s ease",
        }}
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 7 + (size % 5), repeat: Infinity, ease: "easeInOut" }}
      >
        {/* dotted texture; its dots pulse in a sweep while the tile is playing */}
        <motion.span
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${fg}66 1px, transparent 1px)`,
            backgroundSize: "10px 10px",
          }}
          animate={play ? { opacity: [0.25, 0.8, 0.25], backgroundPosition: ["0px 0px", "10px 10px"] } : { opacity: 0.3 }}
          transition={play ? { duration: 2, repeat: Infinity, ease: "linear" } : { duration: 0.4 }}
        />

        {/* ripple rings radiating from the icon while playing */}
        {play &&
          [0, 1].map((r) => (
            <motion.span
              key={r}
              className="absolute rounded-full"
              style={{ border: `1.5px solid ${fg}`, width: size * 0.32, height: size * 0.32 }}
              initial={{ opacity: 0.55, scale: 1 }}
              animate={{ opacity: 0, scale: 3.2 }}
              transition={{ duration: 2.2, repeat: Infinity, delay: r * 1.1, ease: "easeOut" }}
            />
          ))}

        <motion.span className="relative" animate={play ? iconMotion : { x: 0, y: 0, rotate: 0, scale: 1 }}>
          <Icon className="industry-icon" style={{ "--ic": fg, width: size * 0.34, height: size * 0.34 }} strokeWidth={1.25} />
        </motion.span>
      </motion.div>

    </motion.div>
  );
}

/** Mobile/tablet: no floating tiles, so show the active industry's icon above the headline. */
function MobileBadge({ industry }) {
  const reduce = useReducedMotion();
  const { icon: Icon, bg, fg, iconMotion } = industry;
  return (
    <div className="mb-6 flex justify-center xl:hidden" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={industry.word}
          className="flex h-16 w-16 items-center justify-center bg-[var(--tile-bg)] dark:bg-[var(--tile-bg-dark)]"
          style={{ "--tile-bg": bg, "--tile-bg-dark": `color-mix(in srgb, ${fg} 20%, #0C1A3B)` }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <motion.span animate={reduce ? undefined : iconMotion}>
            <Icon style={{ "--ic": fg }} className="industry-icon h-7 w-7" strokeWidth={1.4} />
          </motion.span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function IndustriesHero({ subtitle, ctaText, ctaHref }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setActive((n) => (n + 1) % INDUSTRIES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section className="industries-hero hero-bg relative overflow-hidden pt-[110px] pb-20 sm:pt-[130px] xl:min-h-[780px] xl:pt-[170px] xl:pb-28">
      {/* Side zones: tiles live only outside the 760px text column, so they can never overlap it */}
      {["left", "right"].map((side) => (
        <div
          key={side}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 hidden xl:block ${side === "left" ? "left-0" : "right-0"} w-[calc((100%-760px)/2)]`}
        >
          {INDUSTRIES.map((industry, idx) =>
            industry.pos[side] ? (
              <IndustryTile key={industry.word} industry={industry} active={idx === active} />
            ) : null
          )}
        </div>
      ))}

      <div className="page-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <MobileBadge industry={INDUSTRIES[active]} />

          <h1
            aria-label="AI built around the realities of your industry"
            className="mx-auto max-w-[760px] font-heading text-[clamp(2.25rem,5.2vw,3.75rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#0F0F0F] dark:text-white text-balance"
          >
            <span aria-hidden="true">
              AI built around the <span className="text-[#8A8A8A] dark:text-[#7F93B2]">realities of</span>
              <span className="block min-h-[1.15em]">
                <RotatingWord index={active} />
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-[620px] text-base leading-[1.5] tracking-[-0.01em] text-[#606060] dark:text-[#A7B7C9] text-pretty sm:text-lg md:text-[22px]">
            {subtitle}
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              to={ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F0F0F] dark:bg-gradient-to-br dark:from-[#3FA56B] dark:to-[#2B7A4B] px-5 py-3 font-mono text-[13px] font-bold uppercase tracking-wide text-white dark:text-[#040C22] transition-colors hover:bg-[#2A2A2A] dark:hover:brightness-110"
            >
              {ctaText}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
