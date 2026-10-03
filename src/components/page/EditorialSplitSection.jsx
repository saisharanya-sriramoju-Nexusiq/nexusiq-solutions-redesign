import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function EditorialSplitSection({
  id,
  bg = "bg-nexus-surface",
  kicker = "",
  title = "Advice informed by implementation experience",
  description = "",
  questionsIntro = "We bring the implementation questions into the strategy conversation:",
  questions = [],
  items = [],
}) {
  // If questions not provided directly, attempt to derive from items
  let resolvedDescription = description;
  let resolvedIntro = questionsIntro;
  let resolvedQuestions = questions && questions.length > 0 ? questions : [];

  if (resolvedQuestions.length === 0 && Array.isArray(items) && items.length > 0) {
    if (!resolvedDescription && typeof items[0] === "string") {
      resolvedDescription = items[0];
    }
    if (items[1] && typeof items[1] === "string") {
      const parts = items[1].split(":");
      if (parts.length > 1) {
        resolvedIntro = parts[0].trim() + ":";
        const qList = parts.slice(1).join(":");
        resolvedQuestions = qList
          .split("?")
          .map((q) => q.trim())
          .filter(Boolean)
          .map((q) => q + "?");
      } else {
        resolvedQuestions = [items[1]];
      }
    }
  }

  return (
    <section id={id} className={`relative ${bg} section-pad border-t border-nexus-border`}>
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Title & Description */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {kicker && (
              <div className="data-label mb-2 !text-nexus-muted uppercase tracking-widest text-[11px] font-semibold">
                {kicker}
              </div>
            )}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE }}
              className="heading-bar font-heading text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] text-nexus-text leading-[1.15]"
            >
              {title}
            </motion.h2>

            {resolvedDescription && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                className="mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-nexus-subtext max-w-md"
              >
                {resolvedDescription}
              </motion.p>
            )}
          </div>

          {/* Right Column: Lead Intro & Hairline Divider Questions */}
          <div className="lg:col-span-7 w-full pt-1">
            {resolvedIntro && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: EASE }}
                className="text-xs sm:text-sm text-nexus-muted mb-4 leading-relaxed"
              >
                {resolvedIntro}
              </motion.p>
            )}

            <div className="divide-y divide-nexus-border/80 border-y border-nexus-border/80">
              {resolvedQuestions.map((q, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.08 * idx, ease: EASE }}
                  className="py-4 sm:py-5"
                >
                  <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-medium tracking-[-0.02em] text-nexus-text leading-snug">
                    {q}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}