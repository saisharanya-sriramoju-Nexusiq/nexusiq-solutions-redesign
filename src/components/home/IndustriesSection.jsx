import { motion } from "framer-motion";
import { useHomeVariants } from "@/lib/homeMotion";
import { DecryptText, BlurIn, ScrollFill, spotlight } from "./starterMotion";
import MascotAccent from "@/components/mascot/MascotAccent";

const INDUSTRIES = [
  { label: "Oil and gas", href: "/industries/oil-gas" },
  { label: "Enterprise services", href: "/industries/enterprise-services" },
  { label: "Government and public sector", href: "/industries/government-public-sector" },
  { label: "Automotive", href: "/industries/automotive" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
  { label: "Banking and financial services", href: "/industries/banking-financial-services" },
  { label: "Technology", href: "/industries/technology" },
];

export default function IndustriesSection() {
  const v = useHomeVariants();
  return (
    <section id="industries" className="relative bg-nexus-surface section-pad">
      {/* mascot in the empty side gutter beside the heading (wide screens only) */}
      <MascotAccent pose="compliance" side="left" className="absolute top-20 left-[2.5%] hidden min-[1180px]:block" imgClass="h-[190px]" />
      <div className="page-container">
        <motion.div {...v.heading} className="flex flex-col items-center gap-5 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-balance text-2xl text-nexus-text sm:text-3xl md:text-4xl">
              <DecryptText text="AI That Understands How" />{" "}
              <span className="headline-gradient">
                <DecryptText text="Your Industry Works" delay={0.15} />
              </span>
            </h2>
            <ScrollFill className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-nexus-subtext">
              A bank and a car maker do not run on the same rules. Their data, risks, and daily tasks are different. So AI has to fit each one.
            </ScrollFill>
            <BlurIn delay={0.4} className="mx-auto mt-4 max-w-2xl text-base font-semibold text-nexus-text">We work with teams in:</BlurIn>
          </div>
        </motion.div>

        {/* catalog grid */}
        <motion.div {...v.container} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((it) => (
            <motion.div key={it.label} {...v.item}>
              <div
                {...spotlight}
                className="nx-spotlight nx-scan group relative flex h-full min-h-[84px] items-center justify-between gap-4 overflow-hidden rounded-xl border border-nexus-border bg-nexus-card px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-nexus-cyan/60 hover:shadow-[0_14px_30px_-20px_rgb(var(--nx-cyan-rgb)/0.55)]"
              >
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-snug text-nexus-text transition-colors duration-300 group-hover:text-nexus-blue">
                    {it.label}
                  </span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-nexus-subtext">
          In the Gulf, our oil and gas, government, and banking clients rely on us as an AI solutions company Middle East and an AI development company Middle East that respects local rules. Each industry has its own rules, tools, and customers. We learn them first, then build. That is what separates a good AI solutions company from a generic vendor.
        </p>
      </div>
    </section>
  );
}
