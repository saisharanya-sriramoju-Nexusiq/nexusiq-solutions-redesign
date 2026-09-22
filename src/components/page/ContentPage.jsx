import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "./PageHero";
import SectionShell from "./SectionShell";
import CapabilityGrid from "./CapabilityGrid";
import BenefitsSection from "./BenefitsSection";
import ProcessSection from "./ProcessSection";
import StatsBand from "./StatsBand";
import SubPageGrid from "./SubPageGrid";
import CTASection from "@/components/home/CTASection";

export default function ContentPage({ content, breadcrumb = [] }) {
  useEffect(() => {
    if (content?.seoTitle) {
      document.title = content.seoTitle;
    } else if (content?.title) {
      document.title = `${content.title} | NexusIQ Solutions`;
    }
    if (content?.metaDescription) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", content.metaDescription);
      }
    }
  }, [content]);

  if (!content) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center pt-32">
        <p className="text-nexus-muted">Page content is being prepared.</p>
      </div>
    );
  }

  const {
    eyebrow, title, heroTitle, heroSubtitle, intro = [],
    capabilities = [], benefits = [], process = [], stats = [],
    features = [], related = [], subPages = [],
  } = content;

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={heroTitle || title}
        subtitle={heroSubtitle}
        breadcrumb={breadcrumb}
        primaryCta={content.primaryCta}
        secondaryCta={content.secondaryCta}
        supportingText={content.supportingText}
      />

      {intro.length > 0 && (
        <SectionShell bg="bg-nexus-bg" title={content.introTitle}>
          <div className="max-w-3xl space-y-4">
            {intro.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-nexus-subtext">{p}</p>
            ))}
          </div>
        </SectionShell>
      )}

      {subPages.length > 0 && (
        <SectionShell
          bg="bg-nexus-surface"
          kicker={content.subPagesKicker !== undefined ? content.subPagesKicker : "In this section"}
          title={content.subPagesTitle !== undefined ? content.subPagesTitle : "Explore the practice"}
        >
          <SubPageGrid items={subPages} title="" />
        </SectionShell>
      )}

      {capabilities.length > 0 && (
        <SectionShell
          bg="bg-nexus-bg"
          kicker={content.capabilitiesKicker}
          title={capabilityTitle(content)}
          subtitle={content.capabilitiesSubtitle}
        >
          <CapabilityGrid items={capabilities} columns={content.capabilityColumns || 3} />
        </SectionShell>
      )}

      {benefits.length > 0 && (
        <SectionShell
          id={content.benefitsId}
          bg="bg-nexus-surface"
          kicker={content.benefitsKicker}
          title={content.benefitsTitle || "Benefits & business outcomes"}
          subtitle={content.benefitsSubtitle}
        >
          <BenefitsSection items={benefits} />
        </SectionShell>
      )}

      {process.length > 0 && (
        <SectionShell
          bg="bg-nexus-bg"
          kicker={content.processKicker}
          title={content.processTitle || "Our engagement process"}
          subtitle={content.processSubtitle}
        >
          <ProcessSection items={process} />
        </SectionShell>
      )}

      {content.textSections && content.textSections.map((sec, i) => (
        <SectionShell key={i} bg={i % 2 === 0 ? "bg-nexus-bg" : "bg-nexus-surface"} title={sec.title}>
          <div className="max-w-3xl space-y-4">
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-nexus-subtext sm:text-lg">{p}</p>
            ))}
            {sec.button && (
              <div className="pt-2">
                <Link
                  to={sec.button.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-nexus-cyan/15 px-5 py-2.5 text-sm font-semibold text-nexus-cyan border border-nexus-cyan/30 hover:bg-nexus-cyan/25 transition-colors"
                >
                  {sec.button.text} &rarr;
                </Link>
              </div>
            )}
            {sec.link && (
              <div className="pt-2">
                <Link to={sec.link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan hover:underline">
                  {sec.link.text} &rarr;
                </Link>
              </div>
            )}
            {sec.links && sec.links.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-3">
                {sec.links.map((lnk, lIdx) => (
                  <Link key={lIdx} to={lnk.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan hover:underline">
                    {lnk.text} &rarr;
                  </Link>
                ))}
              </div>
            )}
          </div>
        </SectionShell>
      ))}

      {features.length > 0 && (
        <SectionShell
          bg="bg-nexus-surface"
          kicker={content.featuresKicker || "Technology"}
          title={content.featuresTitle || "Technology & features"}
          subtitle={content.featuresSubtitle}
        >
          <CapabilityGrid items={features} columns={content.featureColumns || 3} />
        </SectionShell>
      )}

      {stats.length > 0 && (
        <SectionShell bg="bg-nexus-bg" kicker="By the numbers" title={content.statsTitle || "Illustrative impact"}>
          <StatsBand items={stats} />
        </SectionShell>
      )}

      {content.faqs && content.faqs.length > 0 && (
        <SectionShell bg="bg-nexus-surface" kicker="FAQ" title="Frequently asked questions">
          <div className="max-w-3xl space-y-4">
            {content.faqs.map((f, i) => (
              <div key={i} className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
                <h4 className="font-heading text-base font-semibold text-white">{f.q || f.question}</h4>
                <p className="mt-3 text-sm leading-relaxed text-nexus-subtext">{f.a || f.answer}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      )}



      {content.cta ? (
        <CTASection
          eyebrow={content.cta.eyebrow}
          title={content.cta.title}
          subtitle={content.cta.subtitle || content.cta.description}
          buttonText={content.cta.buttonText}
          buttonHref={content.cta.buttonHref}
        />
      ) : (
        <CTASection />
      )}
    </>
  );
}

function capabilityTitle(content) {
  return content.capabilitiesTitle || "Capabilities";
}