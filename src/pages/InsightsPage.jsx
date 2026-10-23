import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import {
  insightCategories,
  insightsOverview,
} from "@/data/content/insights";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import InsightCard from "@/components/content/InsightCard";
import InsightDetail from "@/components/content/InsightDetail";

export default function InsightsPage() {
  const params = useParams();
  const categorySlugs = insightCategories.map((c) => c.slug);
  const detailSlug = params.slug || (params.category && !categorySlugs.includes(params.category) ? params.category : null);

  const [selectedCategory, setSelectedCategory] = useState(
    categorySlugs.includes(params.category) ? params.category : "all"
  );

  useEffect(() => {
    if (detailSlug) return;
    document.title = insightsOverview.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", insightsOverview.metaDescription);
    }
  }, [detailSlug]);

  const categoryLabel = insightCategories.find((c) => c.slug === selectedCategory)?.label;

  const { data: listData } = useQuery({
    queryKey: ["public-content", "Insight", selectedCategory],
    enabled: !detailSlug,
    queryFn: () => {
      const query = { status: "Published" };
      if (selectedCategory !== "all") query.category = categoryLabel;
      return base44.entities.Insight.filter(query, { sort: "-published_date", limit: 100 });
    },
  });
  const items = listData?.items || [];

  const { data: detailData, isLoading: detailLoading } = useQuery({
    queryKey: ["public-content", "Insight", "slug", detailSlug],
    enabled: !!detailSlug,
    queryFn: () => base44.entities.Insight.filter({ slug: detailSlug, status: "Published" }, { limit: 1 }),
  });

  if (detailSlug) {
    if (detailLoading) {
      return <div className="min-h-[60vh] pt-40 text-center text-nexus-muted">Loading…</div>;
    }
    const insight = detailData?.items?.[0];
    if (!insight) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-nexus-navy">Insight not found</h1>
          <Link to="/insights/" className="text-nexus-blue hover:underline">Return to all insights</Link>
        </div>
      );
    }
    return <InsightDetail insight={insight} />;
  }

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
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-blue"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:border-nexus-cyan/30 hover:text-nexus-navy"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionShell bg="bg-nexus-bg">
        {items.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <InsightCard key={item.id} item={item} index={i} featured={i === 0 && items.length > 1} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-2xl border border-nexus-border bg-nexus-card/80 p-8 text-center sm:p-12">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-nexus-cyan/10 text-nexus-blue ring-1 ring-nexus-cyan/20">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-nexus-navy sm:text-3xl">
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
        )}
      </SectionShell>
    </>
  );
}