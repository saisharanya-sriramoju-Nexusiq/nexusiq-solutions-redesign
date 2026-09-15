import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden aurora-glow py-28 lg:py-36">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-nexus-highlight animate-breathe" />
            <span className="data-label !text-nexus-cyan">Start the conversation</span>
          </div>
          <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            <span className="headline-gradient">Let's architect your</span>
            <br />
            <span className="accent-gradient">AI advantage.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-nexus-subtext">
            Book a consultation with our AI strategists. In one session, we'll map your
            highest-leverage opportunities and the path to production.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button className="btn-aurora group inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium">
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-7 py-4 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10">
              Contact
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}