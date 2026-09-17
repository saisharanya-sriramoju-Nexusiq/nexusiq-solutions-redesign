import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight, Car, Factory, Landmark, Cpu, Heart,
  ShoppingCart, Flame, Briefcase, Building2,
} from "lucide-react";
import { useHomeVariants } from "@/lib/homeMotion";
import IndustriesMarquee from "./IndustriesMarquee";

const INDUSTRIES = [
  { label: "Automotive", href: "/industries/automotive", icon: Car },
  { label: "Manufacturing", href: "/industries/manufacturing", icon: Factory },
  { label: "Banking and Financial Services", href: "/industries/banking-financial-services", icon: Landmark },
  { label: "Technology", href: "/industries/technology", icon: Cpu },
  { label: "Healthcare and Life Sciences", href: "/industries/healthcare-life-sciences", icon: Heart },
  { label: "Retail and Consumer", href: "/industries/retail-consumer", icon: ShoppingCart },
  { label: "Oil and Gas", href: "/industries/oil-gas", icon: Flame },
  { label: "Enterprise Services", href: "/industries/enterprise-services", icon: Briefcase },
  { label: "Government and Public Sector", href: "/industries/government-public-sector", icon: Building2 },
];

export default function IndustriesSection() {
  const v = useHomeVariants();
  return (
    <section id="industries" className="relative bg-nexus-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        {/* Centered header */}
        <motion.div {...v.heading} className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-[26px] bg-nexus-cyan" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-nexus-cyan">
              Industry understanding
            </span>
          </div>
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-balance text-white md:text-4xl">
            Your industry.<br />
            Your <span className="text-nexus-cyan">operating reality.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-nexus-muted">
            Make AI relevant to the decisions your teams make, the systems they depend on and the customers they serve.
          </p>
        </motion.div>

        {/* Auto-scrolling icon row */}
        <IndustriesMarquee
          items={INDUSTRIES}
          containerProps={v.container}
          className="mt-16"
          renderItem={(it, idx) => {
            const Icon = it.icon;
            return (
              <motion.div key={idx} {...v.item} className="w-[150px] shrink-0">
                <Link to={it.href} className="group flex w-full flex-col items-center text-center">
                  <span className="h-[5px] w-[5px] rounded-full bg-nexus-cyan" />
                  <span className="h-[14px] w-px bg-nexus-border" />
                  <span className="flex h-[62px] w-[62px] items-center justify-center rounded-full border border-nexus-border bg-nexus-card transition-colors duration-300 group-hover:border-nexus-cyan group-hover:bg-nexus-cyan/10">
                    <Icon className="h-6 w-6 text-nexus-cyan" strokeWidth={1.5} />
                  </span>
                  <span className="mt-4 text-sm font-medium text-nexus-text">{it.label}</span>
                  <span className="mt-3 flex h-8 w-8 items-center justify-center rounded-full border border-nexus-border text-nexus-muted transition-colors duration-300 group-hover:border-nexus-cyan group-hover:text-nexus-cyan">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            );
          }}
        />
      </div>
    </section>
  );
}