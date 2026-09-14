import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { productMap, products } from "@/data/content/products";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import CapabilityGrid from "@/components/page/CapabilityGrid";
import StatsBand from "@/components/page/StatsBand";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug;
  const product = productMap[slug];
  const [active, setActive] = useState(() => (product ? product.tabs[0].id : null));

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
        <h1 className="font-heading text-3xl font-semibold text-white">Product not found</h1>
        <Link to="/products" className="text-nexus-cyan hover:underline">Return to Products</Link>
      </div>
    );
  }

  const tab = product.tabs.find((t) => t.id === active) || product.tabs[0];

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={product.name}
        subtitle={product.tagline + " — " + product.heroSubtitle}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      {/* Tab bar */}
      <div className="sticky top-[88px] z-30 border-y border-nexus-border bg-nexus-bg/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-6 py-3 lg:px-10 scrollbar-hide">
          {product.tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                active === t.id ? "bg-nexus-cyan/10 text-nexus-cyan" : "text-nexus-muted hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <SectionShell bg="bg-nexus-bg">
        <div className="mb-8 max-w-3xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{product.description}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <TabContent tab={tab} product={product} />
          </motion.div>
        </AnimatePresence>
      </SectionShell>

      {/* Other products */}
      <SectionShell bg="bg-nexus-surface" kicker="Products" title="Other NexusIQ platforms">
        <div className="grid gap-4 md:grid-cols-3">
          {products.filter((p) => p.slug !== product.slug).map((p) => (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all hover:-translate-y-1 hover:border-nexus-cyan/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <PageIcon name={p.icon} className="h-4 w-4 text-nexus-cyan" />
              </div>
              <h3 className="mt-4 font-heading text-base font-semibold text-white group-hover:text-nexus-cyan">{p.name}</h3>
              <p className="mt-2 text-sm text-nexus-muted">{p.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext">
                Explore <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan" />
              </span>
            </Link>
          ))}
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}

function TabContent({ tab, product }) {
  switch (tab.kind) {
    case "overview":
      return (
        <div className="space-y-8">
          <div className="max-w-3xl space-y-4">
            {tab.paragraphs.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-nexus-subtext">{p}</p>
            ))}
          </div>
          {tab.highlights && (
            <div className="grid gap-4 md:grid-cols-3">
              {tab.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                    <PageIcon name={h.icon} className="h-4 w-4 text-nexus-cyan" />
                  </div>
                  <h4 className="mt-4 font-heading text-base font-semibold text-white">{h.title}</h4>
                  <p className="mt-2 text-sm text-nexus-muted">{h.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    case "capabilities":
    case "useCases":
      return <CapabilityGrid items={tab.items} columns={3} />;
    case "steps":
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tab.items.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-nexus-border bg-nexus-card p-6">
              <div className="absolute right-5 top-5 font-mono text-4xl font-semibold text-nexus-border">{String(i + 1).padStart(2, "0")}</div>
              <h4 className="relative font-heading text-base font-semibold text-white pr-10">{s.title}</h4>
              <p className="mt-2 text-sm text-nexus-muted">{s.description}</p>
            </div>
          ))}
        </div>
      );
    case "analytics":
      return (
        <div className="space-y-8">
          <p className="max-w-3xl text-lg leading-relaxed text-nexus-subtext">{tab.text}</p>
          <StatsBand items={tab.stats} />
        </div>
      );
    case "integrations":
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tab.items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <PageIcon name={it.icon} className="h-4 w-4 text-nexus-cyan" />
              </div>
              <h4 className="mt-4 font-heading text-base font-semibold text-white">{it.title}</h4>
              <p className="mt-2 text-sm text-nexus-muted">{it.description}</p>
            </div>
          ))}
        </div>
      );
    case "casestudies":
      return (
        <div className="space-y-4">
          {tab.items.map((c) => (
            <div key={c.title} className="flex flex-col gap-3 rounded-2xl border border-nexus-border bg-nexus-card p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="data-label mb-1 text-nexus-cyan">{c.domain} · Sample</div>
                <h4 className="font-heading text-base font-semibold text-white">{c.title}</h4>
              </div>
              <div className="flex items-center gap-2 font-mono text-sm font-medium text-white">
                <CheckCircle2 className="h-4 w-4 text-nexus-highlight" />
                {c.metric}
              </div>
            </div>
          ))}
        </div>
      );
    case "demo":
      return (
        <div className="rounded-2xl border border-nexus-cyan/30 bg-gradient-to-br from-nexus-brand/30 to-nexus-card p-8">
          <div className="data-label mb-3 text-nexus-cyan">Request a demo</div>
          <h3 className="font-heading text-2xl font-semibold text-white">See {product.name} in action</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-nexus-subtext">
            Book a personalized demo with our product team. We'll walk you through {product.name} tailored to your use case. This is sample content — replace the contact details with your real information.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/company/contact" className="group inline-flex items-center gap-2 rounded-lg bg-nexus-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A] hover:shadow-[0_0_40px_rgba(11,30,120,0.5)]">
              Request Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/company/contact" className="inline-flex items-center gap-2 rounded-lg border border-nexus-cyan/50 px-6 py-3 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10">
              Talk to sales
            </Link>
          </div>
        </div>
      );
    default:
      return null;
  }
}