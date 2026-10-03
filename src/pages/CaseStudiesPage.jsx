import { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Filter,
  Building2,
  Layers,
} from "lucide-react";
import {
  caseStudies,
  caseStudyMap,
  caseStudiesOverview,
  FUNCTIONAL_DOMAINS,
  INDUSTRY_VERTICALS,
} from "@/data/content/caseStudies";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";

const EASE = [0.16, 1, 0.3, 1];

function CaseCard({ c, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <Link
        to={`/case-studies/${c.slug}/`}
        className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_8px_24px_rgba(0,22,90,0.08)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="data-label !text-nexus-blue">{c.domain}</span>
          <span className="rounded-md border border-nexus-border bg-nexus-bg/60 px-2 py-0.5 text-xs text-nexus-muted">
            Client: {c.client}
          </span>
        </div>
        <h4 className="mt-4 font-heading text-lg md:text-xl lg:text-2xl font-bold text-nexus-navy group-hover:text-nexus-blue">
          {c.title}
        </h4>
        <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">
          {c.businessNeed}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-nexus-border/60 pt-4">
          <span className="text-xs font-medium text-nexus-muted">{c.industry}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext group-hover:text-nexus-blue">
            Read case study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CaseStudiesPage() {
  const params = useParams();
  const splat = (params["*"] || "").split("/").filter(Boolean);

  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  useEffect(() => {
    if (splat.length === 0) {
      document.title = caseStudiesOverview.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", caseStudiesOverview.metaDescription);
      }
    }
  }, [splat.length]);

  // Keep hooks unconditional: this calculation is harmless for detail routes
  // and preserves the same hook order when navigating between routes.
  const filtered = useMemo(() => {
    return caseStudies.filter((c) => {
      const matchDomain =
        selectedDomain === "All" ||
        (c.domains && c.domains.includes(selectedDomain)) ||
        c.domain.includes(selectedDomain);
      const matchIndustry =
        selectedIndustry === "All" || c.industry === selectedIndustry;
      return matchDomain && matchIndustry;
    });
  }, [selectedDomain, selectedIndustry]);

  // Detail view: /case-studies/:slug or /case-studies/:slug/
  if (splat.length === 1 && splat[0] !== "functional" && splat[0] !== "industry") {
    const study = caseStudyMap[splat[0]];
    if (!study) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-nexus-navy">Case study not found</h1>
          <Link to="/case-studies/" className="text-nexus-blue hover:underline">
            Return to all case studies
          </Link>
        </div>
      );
    }
    return <CaseStudyDetail study={study} />;
  }

  const hasActiveFilters = selectedDomain !== "All" || selectedIndustry !== "All";

  const handleResetFilters = () => {
    setSelectedDomain("All");
    setSelectedIndustry("All");
  };

  return (
    <>
      <PageHero
        eyebrow="CASE STUDIES"
        title={<>See where AI <span className="headline-gradient">meets the work.</span></>}
        subtitle={caseStudiesOverview.subtitle}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
      />

      {/* Filter Section */}
      <section className="border-b border-nexus-border bg-nexus-surface/50 py-8">
        <div className="page-container space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-nexus-blue" />
              <span className="font-heading text-sm font-semibold uppercase tracking-wider text-nexus-navy">
                Explore by domain and industry
              </span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-nexus-border bg-nexus-card px-3 py-1.5 text-xs text-nexus-muted transition-colors hover:border-nexus-cyan/40 hover:text-nexus-navy"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* Functional Domain Filter */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-nexus-muted">
                <Layers className="h-3.5 w-3.5 text-nexus-blue" />
                <span>Functional domain:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDomain("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedDomain === "All"
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-blue"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-nexus-navy"
                  }`}
                >
                  All domains
                </button>
                {FUNCTIONAL_DOMAINS.map((domain) => (
                  <button
                    key={domain}
                    onClick={() => setSelectedDomain(domain)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selectedDomain === domain
                        ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-blue"
                        : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-nexus-navy"
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            {/* Industry Filter */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-nexus-muted">
                <Building2 className="h-3.5 w-3.5 text-nexus-blue" />
                <span>Industry:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedIndustry("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedIndustry === "All"
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-blue"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-nexus-navy"
                  }`}
                >
                  All industries
                </button>
                {INDUSTRY_VERTICALS.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selectedIndustry === industry
                        ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-blue"
                        : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-nexus-navy"
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case studies list / empty state */}
      <SectionShell bg="bg-nexus-bg">
        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <CaseCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-nexus-border bg-nexus-card p-10 text-center">
            <h3 className="font-heading text-lg font-semibold text-nexus-navy">
              {caseStudiesOverview.emptyState.title}
            </h3>
            <p className="text-sm text-nexus-subtext">
              {caseStudiesOverview.emptyState.description}
            </p>
            <div className="pt-2">
              <Link
                to={caseStudiesOverview.emptyState.buttonHref}
                className="btn-aurora inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium"
              >
                {caseStudiesOverview.emptyState.buttonText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </SectionShell>
    </>
  );
}

function CaseStudyDetail({ study }) {
  useEffect(() => {
    document.title = study.seoTitle || `${study.title} | NexusIQ Case Study`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && study.metaDescription) {
      metaDesc.setAttribute("content", study.metaDescription);
    }
  }, [study]);

  return (
    <>
      {/* Hero header */}
      <PageHero
        title={study.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies/" },
          { label: study.title }
        ]}
      >
        {/* Engagement Metadata */}
        <div className="flex flex-wrap items-center gap-6 border-t border-nexus-border/60 pt-6 text-sm">
          <div>
            <span className="text-nexus-muted">Client: </span>
            <span className="font-medium text-nexus-navy">{study.client}</span>
          </div>
          <div className="h-4 w-px bg-nexus-border" />
          <div>
            <span className="text-nexus-muted">Domain: </span>
            <span className="font-medium text-nexus-navy">{study.domain}</span>
          </div>
          <div className="h-4 w-px bg-nexus-border" />
          <div>
            <span className="text-nexus-muted">Industry: </span>
            <span className="font-medium text-nexus-navy">{study.industry}</span>
          </div>
        </div>
      </PageHero>

      {/* Main Content & Sidebar */}
      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            {/* Exactly the 4 copy deck sections */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nexus-navy">The business need</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext">
                  {study.businessNeed}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nexus-navy">The delivered work</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext">
                  {study.deliveredWork}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nexus-navy">What the engagement demonstrates</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext">
                  {study.demonstrates}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nexus-navy">Applying the approach to your organisation</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext">
                  {study.applyingApproach}
                </p>
              </div>
            </div>

            {/* Sidebar with only CTA & Related Links from copy deck */}
            <aside className="space-y-6">
              {study.cta && (
                <div className="space-y-4 rounded-2xl border border-nexus-cyan/30 bg-nexus-cyan/5 p-6">
                  <h3 className="font-heading text-base font-semibold text-nexus-navy">
                    {study.cta.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-nexus-subtext">
                    {study.cta.description}
                  </p>
                  <Link
                    to={study.cta.buttonHref}
                    className="btn-aurora inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
                  >
                    {study.cta.buttonText}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {study.cta.supportingText && (
                    <p className="text-[11px] leading-relaxed text-nexus-muted">
                      {study.cta.supportingText}
                    </p>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}