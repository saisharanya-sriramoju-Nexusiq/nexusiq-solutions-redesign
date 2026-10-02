import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="w-full space-y-4">
      {items.map((f, i) => {
        const isOpen = openIndex === i;
        const question = f.q || f.question;
        const answer = f.a || f.answer;

        return (
          <div
            key={i}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-nexus-cyan/50 bg-nexus-card shadow-[0_0_25px_-5px_rgba(31,202,227,0.18)]"
                : "border-nexus-border bg-nexus-card hover:border-nexus-cyan/40"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              className="group flex w-full items-center justify-between gap-4 p-6 text-left transition-colors"
              aria-expanded={isOpen}
            >
              <h4 className="font-heading text-lg md:text-xl font-semibold text-white transition-colors group-hover:text-nexus-cyan">
                {question}
              </h4>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "bg-nexus-cyan text-[#040C22] rotate-180 shadow-[0_0_12px_rgba(31,202,227,0.4)]"
                    : "bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20 group-hover:bg-nexus-cyan/20"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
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
                  <div className="border-t border-nexus-border/50 px-6 pb-6 pt-4">
                    <p className="text-sm md:text-base leading-relaxed text-nexus-subtext">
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
  );
}
