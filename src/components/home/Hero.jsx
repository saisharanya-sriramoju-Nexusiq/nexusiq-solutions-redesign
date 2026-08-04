import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const STATS = [
  { value: "120+", label: "Enterprise Deployments" },
  { value: "42%", label: "Average ROI" },
  { value: "9", label: "Industries Served" },
  { value: "500+", label: "AI Practitioners" },
];

export default function Hero({ heroImage }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-nexus-bg">
      {/* Background image */}
      <div className="absolute inset-0">
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover opacity-60"
          />
        ) : (
          <div className="grid-bg h-full w-full opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-nexus-bg via-nexus-bg/80 to-nexus-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-nexus-bg via-transparent to-nexus-bg/60" />
      </div>

      {/* Glow orbs */}
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-nexus-brand/30 blur-[120px]" />
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-nexus-cyan/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col justify-center px-6 pb-20 pt-[84px] lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-nexus-highlight animate-breathe" />
            <span className="data-label !text-nexus-cyan">Enterprise AI Consulting</span>
          </div>

          <h1 className="font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-balance md:text-7xl lg:text-[5.5rem]">
            <span className="headline-gradient">Intelligence,</span>
            <br />
            <span className="accent-gradient">engineered at enterprise scale.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-nexus-subtext md:text-xl">
            NexusIQ Solutions partners with the world's most influential organizations to
            architect, build, and scale AI — from strategy and governance to production-grade
            copilots, agents, and intelligent automation.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="group inline-flex items-center gap-2 rounded-lg bg-nexus-brand px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#1E3A8A] hover:shadow-[0_0_40px_rgba(11,30,120,0.5)]">
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="group inline-flex items-center gap-2 rounded-lg border border-nexus-cyan/50 px-6 py-3.5 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10">
              <Play className="h-4 w-4" />
              Watch Overview
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-nexus-border bg-nexus-border md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-nexus-surface/80 p-5 backdrop-blur-sm">
                <div className="font-heading text-3xl font-semibold text-white">{s.value}</div>
                <div className="mt-1 text-xs leading-snug text-nexus-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}