import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/content/products";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="NexusIQ platforms"
        subtitle="A suite of enterprise AI products — assessment, content, and retrieval intelligence. Each product is distinct, yet shares the NexusIQ theme of governed, production-grade AI. All content below is illustrative sample material."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <SectionShell bg="bg-nexus-bg" kicker="Our products" title="Three platforms, one theme">
        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              <Link
                to={`/products/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card transition-all duration-300 hover:-translate-y-1.5 hover:border-nexus-cyan/40 hover:shadow-[0_24px_70px_-20px_rgba(22,184,245,0.35)]"
              >
                <div className={`relative h-32 bg-gradient-to-br ${p.accent} p-6`}>
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-nexus-cyan/20 blur-3xl" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-nexus-bg/60 ring-1 ring-nexus-cyan/30 backdrop-blur">
                    <PageIcon name={p.icon} className="h-6 w-6 text-nexus-cyan" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-semibold text-white group-hover:text-nexus-cyan">{p.name}</h3>
                  <div className="mt-1 data-label !text-nexus-cyan">{p.tagline}</div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-nexus-muted">{p.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-subtext">
                    Explore product <ArrowRight className="h-4 w-4 text-nexus-cyan transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}