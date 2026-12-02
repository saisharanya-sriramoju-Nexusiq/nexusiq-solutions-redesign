import { motion } from "framer-motion";
import { useHomeVariants } from "@/lib/homeMotion";
import { DecryptText } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const REGIONS = [
  {
    title: "United States",
    text: "US teams hire us as an AI development company USA and an AI application development company USA to build custom tools that fit their stack. Our AI Consulting Services USA and Enterprise AI Consulting USA help large organizations choose where to start. The aim is AI-Powered Business Solutions USA that people use every day, and, for wider change programmes, an AI Transformation company USA that stays through adoption.",
  },
  {
    title: "Middle East",
    text: "Businesses in the Gulf often look for an AI consulting company in the Middle East that understands local rules and scale. As an AI Transformation company Middle East and an AI strategy company Middle East, we agree the plan with you first, then build and train.",
  },
  {
    title: "India",
    text: "Indian enterprises, GCCs, and startups come to us for generative AI consulting India and AI Consulting Services in India. Whether you need a first use case or a rollout across teams, we start from your daily work.",
  },
];

export default function LocalSupport() {
  const v = useHomeVariants();
  return (
    <section className="relative bg-nexus-bg section-pad">
      <div className="page-container">
        <motion.div {...v.heading} className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-2xl text-nexus-text sm:text-3xl md:text-4xl">
            <DecryptText text="Local Support in India," />{" "}
            <span className="headline-gradient">
              <DecryptText text="the United States, and the Middle East" delay={0.15} />
            </span>
          </h2>
        </motion.div>

        <MascotAccent pose="world" alt="NexusIQ mascot holding the world" className="mt-8 flex justify-center" imgClass="h-[220px]" />

        <motion.div {...v.container} className="mt-6 grid gap-5 lg:grid-cols-3">
          {REGIONS.map((r) => (
            <motion.div key={r.title} {...v.item} className="nx-card nx-card-hover flex h-full flex-col p-7">
              <h3 className="font-heading text-lg font-semibold text-nexus-text md:text-xl lg:text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-nexus-subtext md:text-base">{r.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
