import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  insightCategories,
  insightsOverview,
} from "@/data/content/insights";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import CTASection from "@/components/home/CTASection";

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    document.title = insightsOverview.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", insightsOverview.metaDescription);
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow={insightsOverview.eyebrow}
        title={insightsOverview.title}
        subtitle={insightsOverview.subtitle}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights/" }]}
      />

      {/* Resource Categories Filter Bar */}
      <section className="border-b border-nexus-border bg-nexus-surface/50 py-6">
        <div className="page-container">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-heading text-xs font-semibold uppercase tracking-wider text-nexus-muted shrink-0">
              Resource categories:
            </span>
            <div className="flex flex-wrap gap-2">
              {insightCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    selectedCategory === cat.slug
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-cyan shadow-[0_0_15px_-3px_rgba(31,202,227,0.3)]"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:border-nexus-cyan/30 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Area - Fresh perspectives are on the way */}
      <SectionShell bg="bg-nexus-bg">
        <div className="mx-auto max-w-2xl rounded-2xl border border-nexus-border bg-nexus-card/80 p-8 text-center sm:p-12">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
            {insightsOverview.emptyState.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-nexus-subtext">
            {insightsOverview.emptyState.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={insightsOverview.emptyState.buttonHref}
              className="btn-aurora inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              {insightsOverview.emptyState.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}