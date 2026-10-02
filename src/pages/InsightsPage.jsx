import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  insightCategories,
  insightsOverview,
} from "@/data/content/insights";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";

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
      <section className="border-b border-nx-accent/[0.16] bg-nx-alt py-6">
        <div className="page-container">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-heading text-xs font-semibold uppercase tracking-wider text-nx-text2 shrink-0">
              Resource categories:
            </span>
            <div className="flex flex-wrap gap-2">
              {insightCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-250 ${
                    selectedCategory === cat.slug
                      ? "border border-nx-accent bg-nx-accent text-nx-base shadow-nx-glow"
                      : "border border-nx-accent/[0.16] bg-nx-surface text-nx-text2 hover:border-nx-accent/50 hover:text-nx-text"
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
      <SectionShell bg="bg-nx-base">
        <div className="mx-auto max-w-2xl rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8 text-center sm:p-12">
          <div className="nx-tile mx-auto mb-5 h-12 w-12 !rounded-2xl">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-nx-text sm:text-3xl">
            {insightsOverview.emptyState.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-nx-text2">
            {insightsOverview.emptyState.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={insightsOverview.emptyState.buttonHref}
              className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm"
            >
              {insightsOverview.emptyState.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionShell>
    </>
  );
}