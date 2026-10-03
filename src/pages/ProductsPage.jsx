import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products, productsOverview } from "@/data/content/products";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductsPage() {
  useEffect(() => {
    document.title = productsOverview.seoTitle || "NexusIQ Products | NexSAA, NexEditor and FlowGenAI";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && productsOverview.metaDescription) {
      metaDesc.setAttribute("content", productsOverview.metaDescription);
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow={productsOverview.eyebrow}
        title={productsOverview.title}
        subtitle={productsOverview.subtitle}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <SectionShell bg="bg-nexus-bg">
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
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card transition-all duration-300 hover:-translate-y-1.5 hover:border-nexus-cyan/40 hover:shadow-[0_24px_70px_-20px_rgba(31,202,227,0.35)]"
              >
                <div className={`relative h-32 bg-gradient-to-br ${p.accent} p-6`}>
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-nexus-cyan/20 blur-3xl" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-nexus-bg/60 ring-1 ring-nexus-cyan/30 backdrop-blur">
                    <PageIcon name={p.icon} className="h-6 w-6 text-nexus-cyan" />
                  </div>
                  {p.badge && (
                    <span className="absolute top-6 right-6 rounded-full border border-nexus-cyan/40 bg-nexus-cyan/15 px-2.5 py-0.5 text-xs font-medium text-nexus-cyan">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-semibold text-white group-hover:text-nexus-cyan">{p.name}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-nexus-subtext">{p.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-subtext group-hover:text-nexus-cyan">
                    Explore {p.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      <CTASection
        eyebrow={productsOverview.cta?.eyebrow}
        title={productsOverview.cta?.title}
        subtitle={productsOverview.cta?.subtitle || productsOverview.cta?.description}
        buttonText={productsOverview.cta?.buttonText}
        buttonHref={productsOverview.cta?.buttonHref}
      />
    </>
  );
}