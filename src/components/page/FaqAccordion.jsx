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
                ? "border-nx-accent/50 bg-nx-surface shadow-nx-glow"
                : "border-nx-accent/[0.16] bg-nx-surface hover:border-nx-accent/40"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              className="group flex w-full items-center justify-between gap-4 p-6 text-left transition-colors"
              aria-expanded={isOpen}
            >
              <h4 className="font-heading text-lg md:text-xl font-semibold text-nx-text transition-colors group-hover:text-nx-accent">
                {question}
              </h4>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "bg-nx-accent text-nx-base rotate-180 shadow-nx-glow"
                    : "bg-nx-elevated text-nx-accent ring-1 ring-nx-accent/[0.16] group-hover:ring-nx-accent/50"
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
                  <div className="border-t border-nx-accent/[0.16] px-6 pb-6 pt-4">
                    <p className="text-sm md:text-base leading-relaxed text-nx-text2">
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