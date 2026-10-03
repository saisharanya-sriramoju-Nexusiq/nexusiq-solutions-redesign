import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="w-full space-y-3">
      {items.map((f, i) => {
        const isOpen = openIndex === i;
        const question = f.q || f.question;
        const answer = f.a || f.answer;

        return (
          <div
            key={i}
            className={`relative overflow-hidden rounded-[10px] border border-nexus-border bg-nexus-card transition-colors duration-200 ${
              isOpen
                ? "before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-nexus-cyan"
                : "hover:border-nexus-cyan/50"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              className="group flex w-full items-center justify-between gap-4 p-6 text-left transition-colors"
              aria-expanded={isOpen}
            >
              <h4 className="font-heading text-lg md:text-xl font-semibold text-nexus-text transition-colors group-hover:text-nexus-blue">
                {question}
              </h4>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-nexus-text">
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
                  <div className="border-t border-nexus-border px-6 pb-6 pt-4">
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