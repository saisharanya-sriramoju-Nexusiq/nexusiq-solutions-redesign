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

      <SectionShell bg="bg-nx-base">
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
                className="nx-card group flex h-full flex-col"
              >
                <div className="relative h-32 bg-gradient-to-br from-nx-brand to-nx-surface p-6">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-nx-accent/20 blur-3xl" />
                  <div className="nx-tile relative h-14 w-14 !rounded-2xl">
                    <PageIcon name={p.icon} className="h-6 w-6" />
                  </div>
                  {p.badge && (
                    <span className="absolute top-6 right-6 rounded-full border border-nx-accent/30 bg-nx-accent/10 px-2.5 py-0.5 text-xs font-medium text-nx-accent">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-semibold text-nx-text">{p.name}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-nx-text2">{p.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-nx-accent">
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