import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqSection({
  kicker = "FAQ",
  title = "Frequently asked questions",
  subtitle = "",
  items = [],
  bg = "bg-nx-alt",
  id,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <section id={id} className={`relative ${bg} section-pad border-t border-nx-accent/[0.16]`}>
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Kicker & Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {kicker && (
              <div className="mb-2 uppercase tracking-widest text-[11px] font-semibold text-nx-text2">
                {kicker}
              </div>
            )}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-nx-text leading-[1.16]">
              <span>{title}</span>
            </h2>
            {subtitle && (
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-nx-text2 max-w-sm">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right Column: FAQ Items with hairline dividers */}
          <div className="lg:col-span-7 w-full divide-y divide-nx-accent/[0.16] border-y border-nx-accent/[0.16]">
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
                    <span className="font-heading text-sm sm:text-base font-semibold text-nx-text transition-colors group-hover:text-nx-accent">
                      {question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-nx-accent text-nx-base rotate-180 shadow-nx-glow"
                          : "bg-nx-elevated text-nx-accent ring-1 ring-nx-accent/[0.16] group-hover:ring-nx-accent/50"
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
                          <p className="text-xs sm:text-sm leading-relaxed text-nx-text2">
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