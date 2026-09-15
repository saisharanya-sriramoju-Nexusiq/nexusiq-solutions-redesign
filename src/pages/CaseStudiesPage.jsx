import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, LayoutGrid, Building2, Library, CheckCircle2 } from "lucide-react";
import {
  caseStudies, caseStudyMap, FUNCTIONAL_DOMAINS, INDUSTRY_VERTICALS, slugify,
} from "@/data/content/caseStudies";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import StatsBand from "@/components/page/StatsBand";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

const SUMMARY_STATS = [
  { value: "12", label: "Sample case studies", note: "Illustrative" },
  { value: "12", label: "Functional domains", note: "Illustrative" },
  { value: "9", label: "Industry verticals", note: "Illustrative" },
  { value: "42%", label: "Average ROI uplift", note: "Illustrative" },
];

function CaseCard({ c, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <Link
        to={`/case-studies/${c.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
      >
        <div className="flex items-center justify-between">
          <span className="data-label !text-nexus-cyan">{c.domain}</span>
          <span className="font-mono text-xs font-medium text-white">{c.metric}</span>
        </div>
        <h3 className="mt-4 font-heading text-lg font-semibold text-white group-hover:text-nexus-cyan">{c.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-nexus-muted">{c.summary}</p>
        <div className="mt-5 flex items-center justify-between border-t border-nexus-border/60 pt-4">
          <span className="text-xs text-nexus-muted">{c.industry}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext">
            Read case study <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function FilterChip({ label, to, active }) {
  return (
    <Link
      to={to}
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-nexus-cyan/50 bg-nexus-cyan/10 text-nexus-cyan"
          : "border-nexus-border bg-nexus-card text-nexus-muted hover:border-nexus-cyan/30 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );
}

export default function CaseStudiesPage() {
  const params = useParams();
  const splat = (params["*"] || "").split("/").filter(Boolean);
  const [filter, setFilter] = useState("all");

  // Determine filter context
  const isFunctional = splat[0] === "functional" && splat[1];
  const isIndustry = splat[0] === "industry" && splat[1];
  const activeDomain = isFunctional ? decodeURIComponent(splat[1]) : null;
  const activeIndustry = isIndustry ? decodeURIComponent(splat[1]) : null;

  const list = useMemo(() => {
    if (activeDomain) return caseStudies.filter((c) => c.domain === activeDomain);
    if (activeIndustry) return caseStudies.filter((c) => c.industry === activeIndustry);
    if (filter === "functional") return caseStudies;
    if (filter === "industry") return caseStudies;
    return caseStudies;
  }, [activeDomain, activeIndustry, filter]);

  // Detail view: /case-studies/:slug (single segment, not functional/industry)
  if (splat.length === 1 && splat[0] !== "functional" && splat[0] !== "industry") {
    const study = caseStudyMap[splat[0]];
    if (!study) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-white">Case study not found</h1>
          <Link to="/case-studies" className="text-nexus-cyan hover:underline">Return to all case studies</Link>
        </div>
      );
    }
    return <CaseStudyDetail study={study} />;
  }


  const heading = activeDomain
    ? `${activeDomain} case studies`
    : activeIndustry
    ? `${activeIndustry} case studies`
    : "All case studies";

  const subheading = activeDomain
    ? `Illustrative sample engagements in ${activeDomain}.`
    : activeIndustry
    ? `Illustrative sample engagements in the ${activeIndustry} sector.`
    : "A library of illustrative, sample enterprise AI transformations — clearly labeled as dummy content.";

  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Proof in practice"
        subtitle="Illustrative sample engagements across functional domains and industry verticals. Every study is clearly labeled as dummy content — replace with your real client evidence."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          ...(activeDomain ? [{ label: activeDomain }] : []),
          ...(activeIndustry ? [{ label: activeIndustry }] : []),
        ]}
      />

      <SectionShell bg="bg-nexus-bg" kicker="Illustrative impact" title="By the numbers">
        <StatsBand items={SUMMARY_STATS} />
      </SectionShell>

      {/* Browse modes */}
      <section className="border-y border-nexus-border bg-nexus-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-10">
          <div className="grid gap-4 md:grid-cols-3">
            <BrowseCard icon={Library} label="All Case Studies" desc="The full library of sample transformations." to="/case-studies" active={!activeDomain && !activeIndustry} />
            <BrowseCard icon={LayoutGrid} label="By Functional Domain" desc="Filter by AI capability and service line." to="/case-studies/functional/AI%20Consulting" active={!!activeDomain} />
            <BrowseCard icon={Building2} label="By Industry Vertical" desc="Filter by sector and vertical." to="/case-studies/industry/Automotive" active={!!activeIndustry} />
          </div>
        </div>
      </section>

      {/* Filter list */}
      {(activeDomain || activeIndustry) && (
        <section className="bg-nexus-bg py-8">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="mb-4 data-label">
              {activeDomain ? "Functional domains" : "Industry verticals"}
            </div>
            <div className="flex flex-wrap gap-2">
              {(activeDomain ? FUNCTIONAL_DOMAINS : INDUSTRY_VERTICALS).map((label) => {
                const enc = encodeURIComponent(label);
                const to = activeDomain ? `/case-studies/functional/${enc}` : `/case-studies/industry/${enc}`;
                const active = (activeDomain || activeIndustry) === label;
                return <FilterChip key={label} label={label} to={to} active={active} />;
              })}
            </div>
          </div>
        </section>
      )}

      <SectionShell bg="bg-nexus-bg" kicker={activeDomain || activeIndustry ? "Filtered" : "Library"} title={heading} subtitle={subheading}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => <CaseCard key={c.slug} c={c} index={i} />)}
        </div>
        {list.length === 0 && (
          <p className="text-nexus-muted">No sample case studies match this filter yet.</p>
        )}
      </SectionShell>

      <CTASection />
    </>
  );
}

function BrowseCard({ icon: Icon, label, desc, to, active }) {
  return (
    <Link
      to={to}
      className={`group flex items-start gap-4 rounded-2xl border p-5 transition-all ${
        active ? "border-nexus-cyan/50 bg-nexus-cyan/5" : "border-nexus-border bg-nexus-card hover:border-nexus-cyan/30"
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block font-heading text-base font-semibold text-white">{label}</span>
        <span className="mt-1 block text-sm text-nexus-muted">{desc}</span>
      </span>
    </Link>
  );
}

function CaseStudyDetail({ study }) {
  const next = caseStudies.find((c) => c.slug !== study.slug);
  return (
    <>
      <PageHero
        eyebrow={`Case Study · ${study.domain}`}
        title={study.title}
        subtitle={study.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.title },
        ]}
      />

      <SectionShell bg="bg-nexus-bg">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <DetailBlock label="Challenge" text={study.challenge} />
            <DetailBlock label="Approach" text={study.approach} />
            <DetailBlock label="Outcome" text={study.outcome} />
          </div>
          <aside className="space-y-4">
            <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
              <div className="data-label mb-4">Engagement snapshot</div>
              <dl className="space-y-3 text-sm">
                <Row label="Client" value={study.client} />
                <Row label="Industry" value={study.industry} />
                <Row label="Domain" value={study.domain} />
                <Row label="Duration" value={study.duration} />
              </dl>
              <div className="mt-5 border-t border-nexus-border/60 pt-4">
                <div className="data-label mb-2">Headline result</div>
                <div className="font-heading text-2xl font-semibold text-nexus-cyan">{study.metric}</div>
              </div>
            </div>
            <div className="rounded-2xl border border-nexus-cyan/20 bg-gradient-to-br from-nexus-brand/30 to-nexus-card p-6">
              <div className="data-label mb-2 !text-nexus-cyan">Sample content</div>
              <p className="text-sm text-nexus-subtext">This case study is illustrative and clearly labeled as dummy content. Replace it with your real engagement details.</p>
            </div>
          </aside>
        </div>
      </SectionShell>

      <SectionShell bg="bg-nexus-surface" kicker="Keep reading" title="More sample case studies">
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.filter((c) => c.slug !== study.slug).slice(0, 2).map((c, i) => (
            <CaseCard key={c.slug} c={c} index={i} />
          ))}
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}

function DetailBlock({ label, text }) {
  return (
    <div>
      <div className="data-label mb-3">{label}</div>
      <p className="text-lg leading-relaxed text-nexus-subtext">{text}</p>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-nexus-muted">{label}</dt>
      <dd className="text-right font-medium text-white">{value}</dd>
    </div>
  );
}