import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import RichContent from "@/components/content/RichContent";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";
import { Timeline, Bento } from "@/components/content/CaseWorkflow";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";
import { splitCaseStudy, sentences } from "@/lib/caseStudyParts";
import { stripHtml } from "@/lib/stripHtml";
import { CASE_DETAILS } from "@/data/content/caseWorkflows";

const DEFAULT_CTA = {
  title: "Have a similar requirement?",
  description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
  buttonText: "Discuss a Similar Project",
  buttonHref: "/company/contact/",
};

const SECTIONS = [
  ["The business need", "challenge"],
  ["The delivered work", "solution"],
  ["What the engagement demonstrates", "results"],
  ["Applying the approach to your organisation", "applying_approach"],
];

function Heading({ kicker, children }) {
  return (
    <div className="mb-8 max-w-2xl">
      <div className="data-label mb-2.5">{kicker}</div>
      <h2 className="heading-bar font-heading text-section-title font-semibold text-nexus-navy text-balance">{children}</h2>
    </div>
  );
}

export default function CaseStudyDetail({ study }) {
  useEffect(() => {
    document.title = study.meta_title || `${study.title} | NexusIQ Case Study`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && study.meta_description) metaDesc.setAttribute("content", study.meta_description);
  }, [study]);

  const cta = {
    title: study.cta_title || DEFAULT_CTA.title,
    description: study.cta_description || DEFAULT_CTA.description,
    buttonText: study.cta_button_text || DEFAULT_CTA.buttonText,
    buttonHref: study.cta_button_href || DEFAULT_CTA.buttonHref,
    supportingText: study.cta_supporting_text,
  };

  const exportHtml = study.content
    ? stripLeadingTitle(study.content, study.title)
    : SECTIONS.filter(([, key]) => study[key]).map(([heading, key]) => `<h2>${heading}</h2>${study[key]}`).join("");

  const parts = splitCaseStudy(study);
  const details = CASE_DETAILS[study.slug];
  const summary = stripHtml(study.summary) || sentences(parts.need)[0] || "";
  const meta = [["Client", study.client_name], ["Domain", study.domains], ["Industry", study.industry]].filter(([, v]) => v);

  return (
    <>
      {/* Split hero */}
      <section className="hero-bg pt-[80px] sm:pt-[84px] pb-12 lg:pb-16">
        <div className="page-container">
          <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
            <Link to="/" className="hover:text-nexus-blue hover:underline">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/case-studies/" className="hover:text-nexus-blue hover:underline">Case Studies</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-nexus-text">{study.title}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-nexus-muted">
                Case study{study.domains ? ` / ${study.domains}` : ""}
              </div>
              <h1 className="heading-bar font-heading text-page-title font-semibold leading-[1.12] text-nexus-text text-balance">{study.title}</h1>
              {summary && <p className="mt-5 max-w-xl text-base leading-relaxed text-nexus-subtext">{summary}</p>}
              <div className="mt-5 flex flex-wrap gap-2">
                {meta.map(([label, v]) => (
                  <span key={label} className="rounded-md border border-nexus-border bg-nexus-card px-3 py-1 text-xs text-nexus-muted">
                    {label}: <span className="font-medium text-nexus-navy">{v}</span>
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to={cta.buttonHref} className="btn-aurora inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-medium !text-white sm:w-auto">
                  {cta.buttonText} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            {study.cover_image && (
              <Image src={study.cover_image} alt={study.title} className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-nexus-border" />
            )}
          </div>
        </div>
      </section>

      {/* Business challenge */}
      {parts.need && (
        <section className="bg-nexus-bg section-pad">
          <div className="page-container">
            <Heading kicker="The business need">What the organisation needed</Heading>
            <div className="nx-card max-w-3xl border-l-4 !border-l-nexus-cyan p-6 sm:p-8">
              <RichContent html={parts.need} />
            </div>
          </div>
        </section>
      )}

      {/* Delivered work */}
      {parts.work && (
        <section className="bg-nexus-surface section-pad border-t border-nexus-border">
          <div className="page-container">
            <Heading kicker="The delivered work">{details ? "How the solution works" : "What was delivered"}</Heading>
            {details ? (
              <>
                <Timeline steps={details.workflow} />
                <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr]">
                  <div className="max-w-md"><RichContent html={parts.work} /></div>
                  <Bento items={details.capabilities} />
                </div>
              </>
            ) : (
              <div className="max-w-3xl"><RichContent html={parts.work} /></div>
            )}
          </div>
        </section>
      )}

      {/* Outcomes */}
      {parts.outcome && (
        <section className="bg-nexus-bg section-pad border-t border-nexus-border">
          <div className="page-container">
            <Heading kicker="What the engagement demonstrates">Confirmed outcomes</Heading>
            <div className="max-w-3xl"><RichContent html={parts.outcome} /></div>
          </div>
        </section>
      )}

      {/* Applying the approach */}
      {parts.apply && (
        <section className="bg-nexus-surface section-pad border-t border-nexus-border">
          <div className="page-container">
            <Heading kicker="Applying the approach to your organisation">Applying this to your organisation</Heading>
            <div className="max-w-3xl"><RichContent html={parts.apply} /></div>
          </div>
        </section>
      )}

      {/* Downloads + similar-project CTA */}
      <section className="aurora-glow section-pad">
        <div className="page-container grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-heading text-section-title font-semibold !text-white">{cta.title}</h2>
            <p className="mt-3 max-w-xl text-base text-nexus-on-navy">{cta.description}</p>
            {cta.supportingText && <p className="mt-3 text-xs text-nexus-on-navy">{cta.supportingText}</p>}
            <Link to={cta.buttonHref} className="btn-cyan mt-6 inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold sm:w-auto">
              {cta.buttonText} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl bg-nexus-card p-6">
            <p className="mb-3 text-sm font-medium text-nexus-navy">Take this case study with you</p>
            <DownloadLeadButtons contentType="Case Study" title={study.title} slug={study.slug} html={exportHtml} />
          </div>
        </div>
      </section>
    </>
  );
}