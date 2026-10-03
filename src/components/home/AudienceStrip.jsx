import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const AUDIENCE_TAGS = ["Enterprises", "GCCs", "Mid-sized companies", "Startups"];

export default function AudienceStrip() {
  return (
    <section className="pt-4 pb-10" style={{ backgroundColor: "#01061B" }}>
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="text-sm md:text-base font-normal leading-relaxed text-nexus-muted">
            Ambitious startups. Established enterprises. Your next stage.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {AUDIENCE_TAGS.map((t) => (
              <span
                key={t}
                className="rounded-full border border-nexus-border bg-nexus-card px-3 py-1 text-xs text-nexus-subtext"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}