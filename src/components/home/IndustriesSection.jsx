import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeading } from "./SolutionsMatrix";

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
  return (
    <section id="industries" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="Industry understanding"
          title="Your industry. Your operating reality."
          subtitle="Make AI relevant to the decisions your teams make, the systems they depend on and the customers they serve."
        />

        <div className="mt-12 flex flex-wrap gap-3">
          {INDUSTRIES.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={it.href}
                className="inline-flex items-center rounded-full border border-nexus-border bg-nexus-card px-5 py-2.5 text-sm text-nexus-subtext transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
              >
                {it.label}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}