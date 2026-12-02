import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { DecryptText } from "@/components/home/starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

export default function FaqSection({
  kicker = "FAQ",
  title = "Frequently asked questions",
  subtitle = "",
  items = [],
  bg = "bg-nexus-surface",
  id,
  mascot,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <section id={id} className={`relative ${bg} section-pad border-t border-nexus-border`}>
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Kicker & Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {kicker && (
              <div className="data-label mb-2 !text-nexus-muted uppercase tracking-widest text-[11px] font-semibold">
                {kicker}
              </div>
            )}
            <h2 className="heading-bar font-heading text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] text-nexus-text leading-[1.16]">
              <DecryptText text={title} />
            </h2>
            {subtitle && (
              <p className="mt-4 text-sm leading-relaxed text-nexus-muted max-w-sm">
                {subtitle}
              </p>
            )}
            {mascot && <MascotAccent pose={mascot} side="left" className="mt-10 hidden lg:block" imgClass="h-[250px]" />}
          </div>

          {/* Right Column: FAQ rows with hairline borders */}
          <div className="lg:col-span-7 w-full divide-y divide-nexus-border border-y border-nexus-border">
            {items.map((f, i) => {
              const isOpen = openIndex === i;
              const question = f.q || f.question;
              const answer = f.a || f.answer;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  className={`relative transition-colors ${isOpen ? "before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-nexus-cyan" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="group flex w-full items-center justify-between gap-4 py-4 pl-4 text-left transition-colors sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-sm sm:text-base font-semibold text-nexus-text transition-colors group-hover:text-nexus-blue">
                      {question}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-nexus-text">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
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
                        <div className="pb-4 pl-4 pt-1">
                          <p className="text-sm leading-relaxed text-nexus-subtext">
                            {answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}