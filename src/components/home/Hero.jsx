import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const STATS = [
  { value: "120+", label: "Enterprise Deployments" },
  { value: "42%", label: "Average ROI" },
  { value: "9", label: "Industries Served" },
  { value: "500+", label: "AI Practitioners" },
];

const EASE = [0.16, 1, 0.3, 1];

function parseValue(value) {
  const m = value.match(/^(\d+)(.*)$/);
  return { num: parseInt(m[1], 10), suffix: m[2] };
}

function StatCounter({ stat, delay }) {
  const { num, suffix } = parseValue(stat.value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf;
    let start = null;
    const begin = setTimeout(() => {
      const dur = 1200;
      const tick = (t) => {
        if (start == null) start = t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(Math.round(eased * num));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { clearTimeout(begin); cancelAnimationFrame(raf); };
  }, [num, delay]);

  return (
    <div className="bg-nexus-surface/80 p-5 backdrop-blur-sm">
      <div className="font-heading text-3xl font-semibold text-white">
        {display}{suffix}
      </div>
      <div className="mt-1 text-xs leading-snug text-nexus-muted">{stat.label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-nexus-bg">
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col items-center justify-center px-6 pb-20 pt-[84px] text-center lg:px-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-nexus-highlight animate-breathe" />
          <span className="data-label !text-nexus-cyan">Enterprise AI Consulting</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          className="font-heading text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-[4.75rem]"
        >
          <span className="headline-gradient">Intelligence,</span>
          <br />
          <span className="accent-gradient">engineered at enterprise scale.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-nexus-subtext md:text-xl"
        >
          NexusIQ Solutions partners with the world's most influential organizations to
          architect, build, and scale AI — from strategy and governance to production-grade
          copilots, agents, and intelligent automation.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="group inline-flex items-center gap-2 rounded-lg bg-nexus-brand px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A] hover:shadow-[0_0_40px_rgba(11,30,120,0.5)]"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <button className="group inline-flex items-center gap-2 rounded-lg border border-nexus-cyan/50 px-6 py-3.5 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10">
            <Play className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            Watch Overview
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8, ease: EASE }}
          className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-nexus-border bg-nexus-border md:grid-cols-4"
        >
          {STATS.map((s) => (
            <StatCounter key={s.label} stat={s} delay={800} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}