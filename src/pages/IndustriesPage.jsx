import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Car,
  Factory,
  Landmark,
  Cpu,
  HeartPulse,
  ShoppingBag,
  Flame,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import CTASection from "@/components/home/CTASection";
import PageHero from "@/components/page/PageHero";

const EASE = [0.16, 1, 0.3, 1];

const INDUSTRIES = [
  {
    num: "01",
    title: "Automotive",
    icon: Car,
    href: "/industries/automotive/",
    description:
      "Give automotive teams better ways to use technical information, handle supplier documents and build AI capability. Connect the opportunity to the systems and people behind your operations.",
    cta: "Explore Automotive",
  },
  {
    num: "02",
    title: "Manufacturing",
    icon: Factory,
    href: "/industries/manufacturing/",
    description:
      "Help manufacturing teams find equipment information, work with consistent material records and make better use of field images. Build AI capability around specific operational tasks.",
    cta: "Explore Manufacturing",
  },
  {
    num: "03",
    title: "Banking and Financial Services",
    icon: Landmark,
    href: "/industries/banking-financial-services/",
    description:
      "Support document workflows, data analysis and workforce learning across financial services. Connect each application to the access, review and accountability your organisation requires.",
    cta: "Explore Banking and Financial Services",
  },
  {
    num: "04",
    title: "Technology",
    icon: Cpu,
    href: "/industries/technology/",
    description:
      "Turn product opportunities into applications, add specialist engineering capacity and develop practical workforce skills. NexusIQ supports technology companies and GCCs across the work of AI transformation.",
    cta: "Explore Technology",
  },
  {
    num: "05",
    title: "Healthcare and Life Sciences",
    icon: HeartPulse,
    href: "/industries/healthcare-life-sciences/",
    description:
      "Support the information work around healthcare and life sciences organisations. Build focused administrative AI applications with appropriate source access and human review.",
    cta: "Explore Healthcare and Life Sciences",
  },
  {
    num: "06",
    title: "Retail and Consumer",
    icon: ShoppingBag,
    href: "/industries/retail-consumer/",
    description:
      "Make product information, customer insight and operational data more useful. Build AI applications around the recurring tasks and decisions within your retail or consumer business.",
    cta: "Explore Retail and Consumer",
  },
  {
    num: "07",
    title: "Oil and Gas",
    icon: Flame,
    href: "/industries/oil-gas/",
    description:
      "Help teams navigate complex documentation, support repeatable information workflows and build technology skills. Connect AI to a defined operational requirement in your oil and gas organisation.",
    cta: "Explore Oil and Gas",
  },
  {
    num: "08",
    title: "Enterprise Services",
    icon: Building2,
    href: "/industries/enterprise-services/",
    description:
      "Connect AI to the documents, messages and requests your teams handle every day. Build automation and knowledge applications around clear service responsibilities.",
    cta: "Explore Enterprise Services",
  },
  {
    num: "09",
    title: "Government and Public Sector",
    icon: ShieldCheck,
    href: "/industries/government-public-sector/",
    description:
      "Support public-sector work with focused AI applications, connected technology and practical workforce skills. Start with the process, the people and the information involved.",
    cta: "Explore Government and Public Sector",
  },
];

export default function IndustriesPage() {
  useEffect(() => {
    document.title = "AI Solutions Across Industries | NexusIQ Solutions";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Your processes, information and people shape what AI needs to do. Explore industries with NexusIQ Solutions."
      );
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES"
        title={<>AI built around the <span className="headline-gradient">realities of your industry.</span></>}
        subtitle="Your processes, information and people shape what AI needs to do. Explore relevant applications across industries and connect them to your organisation’s next priority."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      {/* Industries Grid */}
      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => {
              const IconComponent = ind.icon;
              return (
                <motion.div
                  key={ind.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.25)]"
                >
                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-nexus-border bg-nexus-surface text-nexus-cyan transition-colors group-hover:border-nexus-cyan/40 group-hover:bg-nexus-cyan/10">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-nexus-muted/60 tracking-wider">
                        {ind.num}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg md:text-xl lg:text-2xl font-bold text-white group-hover:text-nexus-cyan transition-colors">
                      {ind.title}
                    </h3>

                    <p className="mt-4 text-sm md:text-base leading-relaxed text-nexus-subtext">
                      {ind.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-nexus-border/60">
                    <Link
                      to={ind.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-nexus-cyan transition-transform group-hover:translate-x-1"
                    >
                      {ind.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection
        eyebrow="Your next step"
        title="Make your next AI move a meaningful one."
        subtitle="Bring your business challenge. Explore the way forward in a free technical consultation."
        buttonText="Discuss Your Priorities"
        buttonHref="/company/contact/"
      />
    </>
  );
}