import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeading } from "./SolutionsMatrix";
import { useHomeVariants } from "@/lib/homeMotion";

const INDUSTRIES = [
  { label: "Automotive", href: "/industries/automotive" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
  { label: "Banking and Financial Services", href: "/industries/banking-financial-services" },
  { label: "Technology", href: "/industries/technology" },
  { label: "Healthcare and Life Sciences", href: "/industries/healthcare-life-sciences" },
  { label: "Retail and Consumer", href: "/industries/retail-consumer" },
  { label: "Oil and Gas", href: "/industries/oil-gas" },
  { label: "Enterprise Services", href: "/industries/enterprise-services" },
  { label: "Government and Public Sector", href: "/industries/government-public-sector" },
];

export default function IndustriesSection() {
  const v = useHomeVariants();
  return (
    <section id="industries" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="Industry understanding"
          title="Your industry. Your operating reality."
          subtitle="Make AI relevant to the decisions your teams make, the systems they depend on and the customers they serve."
        />

        <motion.div className="mt-12 flex flex-wrap gap-3" {...v.container}>
          {INDUSTRIES.map((it) => (
            <motion.div key={it.label} {...v.item}>
              <Link
                to={it.href}
                className="inline-flex items-center rounded-full border border-nexus-border bg-nexus-card px-5 py-2.5 text-sm text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
              >
                {it.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}