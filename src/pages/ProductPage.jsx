import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { productMap, products } from "@/data/content/products";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import CapabilityGrid from "@/components/page/CapabilityGrid";
import ProcessSection from "@/components/page/ProcessSection";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug;
  const product = productMap[slug];

  useEffect(() => {
    if (product) {
      if (product.seoTitle) {
        document.title = product.seoTitle;
      } else {
        document.title = `${product.name} | NexusIQ Products`;
      }
      if (product.metaDescription) {
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute("content", product.metaDescription);
        }
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
        <h1 className="font-heading text-3xl font-semibold text-white">Product not found</h1>
        <Link to="/products" className="text-nexus-cyan hover:underline">
          Return to Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`Products · ${product.badge || "Product"}`}
        title={product.heroTitle || product.name}
        subtitle={product.heroSubtitle || product.description}
        primaryCta={product.primaryCta}
        secondaryCta={product.secondaryCta}
        supportingText={product.supportingText}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      {/* Intro text sections if present (e.g. FlowGenAI regression testing) */}
      {product.introSections && product.introSections.map((sec, i) => (
        <SectionShell key={i} bg="bg-nexus-bg" title={sec.title}>
          <div className="max-w-3xl space-y-4">
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-nexus-subtext sm:text-lg">
                {p}
              </p>
            ))}
          </div>
        </SectionShell>
      ))}

      {/* Capabilities */}
      {product.capabilities && product.capabilities.length > 0 && (
        <SectionShell
          bg={product.introSections ? "bg-nexus-surface" : "bg-nexus-bg"}
          title={product.capabilitiesTitle || "Capabilities"}
        >
          <CapabilityGrid items={product.capabilities} columns={product.capabilities.length > 3 ? 2 : 3} />
        </SectionShell>
      )}

      {/* Process / Workflow */}
      {product.process && product.process.length > 0 && (
        <SectionShell
          bg="bg-nexus-surface"
          title={product.processTitle || "Workflow"}
        >
          <ProcessSection items={product.process} />
        </SectionShell>
      )}

      {/* Additional Text Sections */}
      {product.textSections && product.textSections.map((sec, i) => (
        <SectionShell key={i} bg={i % 2 === 0 ? "bg-nexus-bg" : "bg-nexus-surface"} title={sec.title}>
          <div className="max-w-3xl space-y-4">
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-nexus-subtext sm:text-lg">
                {p}
              </p>
            ))}
          </div>
        </SectionShell>
      ))}

      {/* Frequently Asked Questions */}
      {product.faqs && product.faqs.length > 0 && (
        <SectionShell bg="bg-nexus-surface" kicker="FAQ" title="Frequently asked questions">
          <div className="max-w-3xl space-y-4">
            {product.faqs.map((f, i) => (
              <div key={i} className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
                <h4 className="font-heading text-base font-semibold text-white">{f.q || f.question}</h4>
                <p className="mt-3 text-sm leading-relaxed text-nexus-subtext">{f.a || f.answer}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      )}

      {/* Closing CTA */}
      {product.cta && (
        <CTASection
          eyebrow={product.cta.eyebrow}
          title={product.cta.title}
          subtitle={product.cta.subtitle || product.cta.description}
          buttonText={product.cta.buttonText}
          buttonHref={product.cta.buttonHref}
        />
      )}

      {/* Other Products */}
      <SectionShell bg="bg-nexus-bg" kicker="Products" title="Other NexusIQ platforms">
        <div className="grid gap-6 md:grid-cols-2">
          {products
            .filter((p) => p.slug !== product.slug)
            .map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all hover:-translate-y-1 hover:border-nexus-cyan/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                  <PageIcon name={p.icon} className="h-4 w-4 text-nexus-cyan" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-white group-hover:text-nexus-cyan">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-nexus-subtext">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext group-hover:text-nexus-cyan">
                  Explore {p.name} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
        </div>
      </SectionShell>
    </>
  );
}