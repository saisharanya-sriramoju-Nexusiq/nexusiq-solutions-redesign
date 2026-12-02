import { motion } from "framer-motion";
import { useHomeVariants } from "@/lib/homeMotion";
import { DecryptText } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const AUDIENCES = [
  {
    title: "Business and enterprise leaders",
    text: "You need AI that fits your systems, your rules, and your budget. We help you choose where to start and prove value early.",
  },
  {
    title: "HR and L&D leaders",
    text: "Your people need new skills. We offer corporate training, assessments, and AI talent, so your team can grow along with the technology.",
  },
  {
    title: "Individuals and learners",
    text: "You want to build skills that employers look for. Our learning programs and practical guidance help you move forward with confidence.",
  },
];

export default function WhoWeWorkWith() {
  const v = useHomeVariants();
  return (
    <section className="relative bg-nexus-surface section-pad">
      {/* mascot in the empty bottom corner beside the closing paragraph (wide screens only; the heading here is too short to flank) */}
      <MascotAccent pose="idea" side="left" className="absolute bottom-5 left-[2.5%] hidden min-[1180px]:block" imgClass="h-[110px]" />
      <div className="page-container">
        <motion.div {...v.heading} className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-2xl text-nexus-text sm:text-3xl md:text-4xl">
            <DecryptText text="Who We" />{" "}
            <span className="headline-gradient">
              <DecryptText text="Work With" delay={0.1} />
            </span>
          </h2>
        </motion.div>

        <motion.div {...v.container} className="mt-12 grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <motion.div key={a.title} {...v.item} className="nx-card nx-card-hover flex h-full flex-col p-7">
              <h3 className="font-heading text-lg font-semibold text-nexus-text md:text-xl">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-nexus-subtext md:text-base">{a.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-nexus-subtext">
          Different goals, one aim: AI that works in the real world. That is what an AI transformation company should deliver.
        </p>
      </div>
    </section>
  );
}
