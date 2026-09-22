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
  ChevronRight,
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
        className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="data-label !text-nexus-cyan">{c.domain}</span>
          <span className="rounded-md border border-nexus-border bg-nexus-bg/60 px-2 py-0.5 text-xs text-nexus-muted">
            Client: {c.client}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-lg font-semibold text-white group-hover:text-nexus-cyan">
          {c.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-nexus-subtext">
          {c.businessNeed}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-nexus-border/60 pt-4">
          <span className="text-xs font-medium text-nexus-muted">{c.industry}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext group-hover:text-nexus-cyan">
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

  // Detail view: /case-studies/:slug or /case-studies/:slug/
  if (splat.length === 1 && splat[0] !== "functional" && splat[0] !== "industry") {
    const study = caseStudyMap[splat[0]];
    if (!study) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-white">Case study not found</h1>
          <Link to="/case-studies/" className="text-nexus-cyan hover:underline">
            Return to all case studies
          </Link>
        </div>
      );
    }
    return <CaseStudyDetail study={study} />;
  }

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

  const hasActiveFilters = selectedDomain !== "All" || selectedIndustry !== "All";

  const handleResetFilters = () => {
    setSelectedDomain("All");
    setSelectedIndustry("All");
  };

  return (
    <>
      {/* Header */}
      <section className="hero-bg relative overflow-hidden pt-[140px] pb-14 lg:pt-[168px] lg:pb-20">
        <div className="page-container">
          <nav className="mb-8 flex items-center gap-1.5 text-xs text-nexus-muted">
            <Link to="/" className="transition-colors hover:text-nexus-cyan">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-nexus-muted/60" />
            <span className="text-nexus-subtext">Case Studies</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="h-px w-7 bg-nexus-cyan" />
              <span className="data-label !text-nexus-cyan">CASE STUDIES</span>
            </div>
            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              <span className="block text-white">See where AI</span>
              <span className="headline-gradient block">meets the work.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-nexus-subtext sm:text-xl">
              {caseStudiesOverview.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="border-b border-nexus-border bg-nexus-surface/50 py-8">
        <div className="page-container space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-nexus-cyan" />
              <span className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                Explore by domain and industry
              </span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-nexus-border bg-nexus-card px-3 py-1.5 text-xs text-nexus-muted transition-colors hover:border-nexus-cyan/40 hover:text-white"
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
                <Layers className="h-3.5 w-3.5 text-nexus-cyan" />
                <span>Functional domain:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDomain("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedDomain === "All"
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-cyan"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-white"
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
                        ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-cyan"
                        : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-white"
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
                <Building2 className="h-3.5 w-3.5 text-nexus-cyan" />
                <span>Industry:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedIndustry("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedIndustry === "All"
                      ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-cyan"
                      : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-white"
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
                        ? "border border-nexus-cyan/60 bg-nexus-cyan/15 text-nexus-cyan"
                        : "border border-nexus-border bg-nexus-card text-nexus-muted hover:text-white"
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
            <h3 className="font-heading text-lg font-semibold text-white">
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
      <section className="hero-bg relative overflow-hidden pt-[140px] pb-12 lg:pt-[160px] lg:pb-16">
        <div className="page-container">
          <nav className="mb-6 flex items-center gap-1.5 text-xs text-nexus-muted">
            <Link to="/" className="transition-colors hover:text-nexus-cyan">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-nexus-muted/60" />
            <Link to="/case-studies/" className="transition-colors hover:text-nexus-cyan">
              Case Studies
            </Link>
            <ChevronRight className="h-3 w-3 text-nexus-muted/60" />
            <span className="max-w-[280px] truncate text-nexus-subtext sm:max-w-md">
              {study.title}
            </span>
          </nav>

          <h1 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {study.title}
          </h1>

          {/* Engagement Metadata */}
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-nexus-border/60 pt-6 text-sm">
            <div>
              <span className="text-nexus-muted">Client: </span>
              <span className="font-medium text-white">{study.client}</span>
            </div>
            <div className="h-4 w-px bg-nexus-border" />
            <div>
              <span className="text-nexus-muted">Domain: </span>
              <span className="font-medium text-white">{study.domain}</span>
            </div>
            <div className="h-4 w-px bg-nexus-border" />
            <div>
              <span className="text-nexus-muted">Industry: </span>
              <span className="font-medium text-white">{study.industry}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="bg-nexus-bg py-12 lg:py-16">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            {/* Exactly the 4 copy deck sections */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h2 className="font-heading text-lg font-semibold text-white">The business need</h2>
                <p className="mt-3 text-base leading-relaxed text-nexus-subtext sm:text-lg">
                  {study.businessNeed}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h2 className="font-heading text-lg font-semibold text-white">The delivered work</h2>
                <p className="mt-3 text-base leading-relaxed text-nexus-subtext sm:text-lg">
                  {study.deliveredWork}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h2 className="font-heading text-lg font-semibold text-white">What the engagement demonstrates</h2>
                <p className="mt-3 text-base leading-relaxed text-nexus-subtext sm:text-lg">
                  {study.demonstrates}
                </p>
              </div>

              <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                <h2 className="font-heading text-lg font-semibold text-white">Applying the approach to your organisation</h2>
                <p className="mt-3 text-base leading-relaxed text-nexus-subtext sm:text-lg">
                  {study.applyingApproach}
                </p>
              </div>
            </div>

            {/* Sidebar with only CTA & Related Links from copy deck */}
            <aside className="space-y-6">
              {study.cta && (
                <div className="space-y-4 rounded-2xl border border-nexus-cyan/30 bg-nexus-cyan/5 p-6">
                  <h3 className="font-heading text-base font-semibold text-white">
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