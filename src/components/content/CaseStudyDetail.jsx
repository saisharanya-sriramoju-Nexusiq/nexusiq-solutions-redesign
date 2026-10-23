import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import RichContent from "@/components/content/RichContent";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";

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

  return (
    <>
      <PageHero
        title={study.title}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies/" },
          { label: study.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-6 border-t border-nexus-border/60 pt-6 text-sm">
          {study.client_name && (
            <div>
              <span className="text-nexus-muted">Client: </span>
              <span className="font-medium text-nexus-navy">{study.client_name}</span>
            </div>
          )}
          {study.domains && (
            <>
              <div className="h-4 w-px bg-nexus-border" />
              <div>
                <span className="text-nexus-muted">Domain: </span>
                <span className="font-medium text-nexus-navy">{study.domains}</span>
              </div>
            </>
          )}
          {study.industry && (
            <>
              <div className="h-4 w-px bg-nexus-border" />
              <div>
                <span className="text-nexus-muted">Industry: </span>
                <span className="font-medium text-nexus-navy">{study.industry}</span>
              </div>
            </>
          )}
        </div>
      </PageHero>

      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              <DownloadLeadButtons contentType="Case Study" title={study.title} slug={study.slug} html={exportHtml} />
              {study.cover_image && (
                <Image src={study.cover_image} alt={study.title} className="aspect-video w-full rounded-2xl" />
              )}
              {study.content && (
                <div className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                  <RichContent html={stripLeadingTitle(study.content, study.title)} />
                </div>
              )}
              {!study.content && SECTIONS.filter(([, key]) => study[key]).map(([heading, key]) => (
                <div key={key} className="rounded-2xl border border-nexus-border bg-nexus-card/70 p-8">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-nexus-navy">{heading}</h3>
                  <RichContent html={study[key]} />
                </div>
              ))}
            </div>

            <aside className="space-y-6">
              <div className="space-y-4 rounded-2xl border border-nexus-cyan/30 bg-nexus-cyan/5 p-6">
                <h3 className="font-heading text-base font-semibold text-nexus-navy">{cta.title}</h3>
                <p className="text-xs leading-relaxed text-nexus-subtext">{cta.description}</p>
                <Link
                  to={cta.buttonHref}
                  className="btn-aurora inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
                >
                  {cta.buttonText}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {cta.supportingText && (
                  <p className="text-[11px] leading-relaxed text-nexus-muted">{cta.supportingText}</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}