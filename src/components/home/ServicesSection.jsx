import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, GraduationCap, Users, Boxes, Cloud } from "lucide-react";
import { SectionHeading } from "./SolutionsMatrix";

const SERVICES = [
  {
    title: "AI Consulting",
    description: "Identify where AI can make a difference, test feasibility and define a clear path to implementation.",
    icon: Compass,
    href: "/services/ai-consulting",
  },
  {
    title: "Corporate Training",
    description: "Turn learning into capability with hands-on training built around your roles, tools and business goals.",
    icon: GraduationCap,
    href: "/services/corporate-training",
  },
  {
    title: "AI Talent Deployment",
    description: "Fill the expertise gaps holding back your roadmap, from individual specialists to dedicated and managed AI teams.",
    icon: Users,
    href: "/services/ai-talent-deployment",
  },
  {
    title: "Product Development",
    description: "Turn a product opportunity into software people can use, from the first prototype to integration and iteration.",
    icon: Boxes,
    href: "/services/product-development",
  },
  {
    title: "Technology Consulting",
    description: "Resolve the architecture, cloud and integration decisions that stand between your business and its next stage.",
    icon: Cloud,
    href: "/services/technology-consulting",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-nexus-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          kicker="One partner. Five capabilities."
          title="Five ways to move your business forward."
          subtitle="Find the right use case, strengthen your team or build what comes next. Bring together the capabilities your business needs."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={s.href}
                className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20 transition-all duration-500 group-hover:bg-nexus-cyan/15">
                  <s.icon className="h-5 w-5 text-nexus-cyan" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-heading text-base font-semibold text-white transition-colors group-hover:text-nexus-cyan">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-nexus-subtext opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}