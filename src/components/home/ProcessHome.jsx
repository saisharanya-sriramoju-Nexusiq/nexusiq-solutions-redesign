import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

const STEPS = [
  {
    title: "Understand",
    description: "Find the business problem, the workflow friction and the outcome that matters.",
  },
  {
    title: "Define",
    description: "Choose the use case, agree the scope and decide how success will be evaluated.",
  },
  {
    title: "Deliver",
    description: "Build with feedback, validate against the agreed criteria and prepare teams for adoption.",
  },
];

export default function ProcessHome() {
  return (
    <section id="process" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="From opportunity to adoption"
          title="Move from possibility to a plan you can act on."
          subtitle="An AI initiative needs more than a compelling demo. Align the business problem, the data and the people who will use the solution."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-nexus-border bg-nexus-card p-6"
            >
              <div className="absolute right-5 top-5 font-mono text-5xl font-semibold text-nexus-border">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="relative">
                <h3 className="font-heading text-base font-semibold text-white pr-10">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/why-nexusiq/our-approach"
            className="group inline-flex items-center gap-2 rounded-full border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10"
          >
            Our Approach
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}