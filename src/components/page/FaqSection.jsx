import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqSection({
  kicker = "FAQ",
  title = "Frequently asked questions",
  subtitle = "",
  items = [],
  bg = "bg-nexus-surface",
  id,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <section id={id} className={`relative ${bg} py-12 sm:py-16 lg:py-20 border-t border-nexus-border/50`}>
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Kicker & Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {kicker && (
              <div className="data-label mb-2 !text-nexus-muted uppercase tracking-widest text-[11px] font-semibold">
                {kicker}
              </div>
            )}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white leading-[1.16]">
              <span className="headline-gradient">{title}</span>
            </h2>
            {subtitle && (
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-nexus-muted max-w-sm">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right Column: FAQ Items with hairline dividers */}
          <div className="lg:col-span-7 w-full divide-y divide-nexus-border/80 border-y border-nexus-border/80">
            {items.map((f, i) => {
              const isOpen = openIndex === i;
              const question = f.q || f.question;
              const answer = f.a || f.answer;

              return (
                <div key={i} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="group flex w-full items-center justify-between gap-4 py-4 sm:py-4.5 text-left transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-sm sm:text-base font-semibold text-white transition-colors group-hover:text-nexus-cyan">
                      {question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-nexus-cyan text-[#040C22] rotate-180 shadow-[0_0_12px_rgba(31,202,227,0.35)]"
                          : "bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20 group-hover:bg-nexus-cyan/20"
                      }`}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pt-1">
                          <p className="text-xs sm:text-sm leading-relaxed text-nexus-subtext">
                            {answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
