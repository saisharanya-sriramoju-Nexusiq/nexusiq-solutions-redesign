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
        className="nx-card group flex h-full flex-col p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-[0.18em] text-nx-accent">{c.domain}</span>
          <span className="rounded-md border border-nx-accent/[0.16] bg-nx-base/60 px-2 py-0.5 text-xs text-nx-text2">
            Client: {c.client}
          </span>
        </div>
        <h4 className="mt-4 font-heading text-lg md:text-xl lg:text-2xl font-bold text-nx-text group-hover:text-nx-accent">
          {c.title}
        </h4>
        <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nx-text2">
          {c.businessNeed}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-nx-accent/[0.16] pt-4">
          <span className="text-xs font-medium text-nx-text2">{c.industry}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-nx-text2 group-hover:text-nx-accent">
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
          <h1 className="font-heading text-3xl font-semibold text-nx-text">Case study not found</h1>
          <Link to="/case-studies/" className="text-nx-accent hover:underline">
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
        title={<>See where AI <span className="nx-gradient-text">meets the work.</span></>}
        subtitle={caseStudiesOverview.subtitle}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
      />

      {/* Filter Section */}
      <section className="border-b border-nx-accent/[0.16] bg-nx-alt py-8">
        <div className="page-container space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-nx-accent" />
              <span className="font-heading text-sm font-semibold uppercase tracking-wider text-nx-text">
                Explore by domain and industry
              </span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-nx-accent/[0.16] bg-nx-surface px-3 py-1.5 text-xs text-nx-text2 transition-colors hover:border-nx-accent/50 hover:text-nx-text"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* Functional Domain Filter */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-nx-text2">
                <Layers className="h-3.5 w-3.5 text-nx-accent" />
                <span>Functional domain:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDomain("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedDomain === "All"
                      ? "border border-nx-accent bg-nx-accent text-nx-base"
                      : "border border-nx-accent/[0.16] bg-nx-surface text-nx-text2 hover:border-nx-accent/50 hover:text-nx-text"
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
                        ? "border border-nx-accent bg-nx-accent text-nx-base"
                        : "border border-nx-accent/[0.16] bg-nx-surface text-nx-text2 hover:border-nx-accent/50 hover:text-nx-text"
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            {/* Industry Filter */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-nx-text2">
                <Building2 className="h-3.5 w-3.5 text-nx-accent" />
                <span>Industry:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedIndustry("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedIndustry === "All"
                      ? "border border-nx-accent bg-nx-accent text-nx-base"
                      : "border border-nx-accent/[0.16] bg-nx-surface text-nx-text2 hover:border-nx-accent/50 hover:text-nx-text"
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
                        ? "border border-nx-accent bg-nx-accent text-nx-base"
                        : "border border-nx-accent/[0.16] bg-nx-surface text-nx-text2 hover:border-nx-accent/50 hover:text-nx-text"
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
      <SectionShell bg="bg-nx-base">
        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <CaseCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-10 text-center">
            <h3 className="font-heading text-lg font-semibold text-nx-text">
              {caseStudiesOverview.emptyState.title}
            </h3>
            <p className="text-sm text-nx-text2">
              {caseStudiesOverview.emptyState.description}
            </p>
            <div className="pt-2">
              <Link
                to={caseStudiesOverview.emptyState.buttonHref}
                className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm"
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
        <div className="flex flex-wrap items-center gap-6 border-t border-nx-accent/[0.16] pt-6 text-sm">
          <div>
            <span className="text-nx-text2">Client: </span>
            <span className="font-medium text-nx-text">{study.client}</span>
          </div>
          <div className="h-4 w-px bg-nx-accent/20" />
          <div>
            <span className="text-nx-text2">Domain: </span>
            <span className="font-medium text-nx-text">{study.domain}</span>
          </div>
          <div className="h-4 w-px bg-nx-accent/20" />
          <div>
            <span className="text-nx-text2">Industry: </span>
            <span className="font-medium text-nx-text">{study.industry}</span>
          </div>
        </div>
      </PageHero>

      {/* Main Content & Sidebar */}
      <section className="bg-nx-base section-pad">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            {/* Exactly the 4 copy deck sections */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nx-text">The business need</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nx-text2">
                  {study.businessNeed}
                </p>
              </div>

              <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nx-text">The delivered work</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nx-text2">
                  {study.deliveredWork}
                </p>
              </div>

              <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nx-text">What the engagement demonstrates</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nx-text2">
                  {study.demonstrates}
                </p>
              </div>

              <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-nx-text">Applying the approach to your organisation</h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-nx-text2">
                  {study.applyingApproach}
                </p>
              </div>
            </div>

            {/* Sidebar with only CTA & Related Links from copy deck */}
            <aside className="space-y-6">
              {study.cta && (
                <div className="space-y-4 rounded-2xl border border-nx-accent/30 bg-nx-surface p-6">
                  <h3 className="font-heading text-base font-semibold text-nx-text">
                    {study.cta.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-nx-text2">
                    {study.cta.description}
                  </p>
                  <Link
                    to={study.cta.buttonHref}
                    className="nx-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs"
                  >
                    {study.cta.buttonText}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {study.cta.supportingText && (
                    <p className="text-[11px] leading-relaxed text-nx-text2">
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