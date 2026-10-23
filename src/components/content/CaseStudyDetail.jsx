import { useEffect } from "react";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";
import { parseCaseStudy } from "@/lib/parseCaseStudy";
import { stripHtml } from "@/lib/stripHtml";
import RichContent from "@/components/content/RichContent";
import CaseHero from "@/components/content/case/CaseHero";
import CaseChallenge from "@/components/content/case/CaseChallenge";
import CaseTimeline from "@/components/content/case/CaseTimeline";
import CaseBento from "@/components/content/case/CaseBento";
import CaseOutcomes from "@/components/content/case/CaseOutcomes";
import CaseCta from "@/components/content/case/CaseCta";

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

  const sections = parseCaseStudy(`<h1>x</h1>${exportHtml}`);
  const [challenge, delivered, outcomes, approach] = sections;
  const structured = sections.length >= 3;

  // The intro line repeats the first section on most pages, so only show it when it adds something.
  const summary = stripHtml(study.summary || "");
  const subtitle = summary && !(challenge && challenge.items.join(" ") === summary) ? summary : "";

  return (
    <>
      <CaseHero study={study} exportHtml={exportHtml} subtitle={subtitle} />
      {structured ? (
        <>
          <CaseChallenge section={challenge} />
          <CaseTimeline section={delivered} />
          <CaseBento study={study} section={approach} />
          <CaseOutcomes section={outcomes} />
        </>
      ) : (
        <section className="bg-nexus-bg section-pad">
          <div className="page-container max-w-3xl">
            <RichContent html={exportHtml} />
          </div>
        </section>
      )}
      <CaseCta cta={cta} />
    </>
  );
}