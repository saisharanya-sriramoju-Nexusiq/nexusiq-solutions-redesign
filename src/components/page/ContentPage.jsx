import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "./PageHero";
import SectionShell from "./SectionShell";
import CapabilityGrid from "./CapabilityGrid";
import InteractiveCapabilitiesSection from "./InteractiveCapabilitiesSection";
import BenefitsSection from "./BenefitsSection";
import EditorialSplitSection from "./EditorialSplitSection";
import ProcessSection from "./ProcessSection";
import StatsBand from "./StatsBand";
import SubPageGrid from "./SubPageGrid";
import FaqSection from "./FaqSection";
import CTASection from "@/components/home/CTASection";
import CinematicCTA from "@/components/ui/CinematicCTA";
import WhyNexusIQOverview from "@/components/why/WhyNexusIQOverview";
import WhySubPage from "@/components/why/WhySubPage";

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

  if (content.layout === "why-overview") {
    return <WhyNexusIQOverview content={content} breadcrumb={breadcrumb} />;
  }
  if (content.layout === "why-sub") {
    return <WhySubPage content={content} breadcrumb={breadcrumb} />;
  }

  const {
    eyebrow, title, heroTitle, heroSubtitle, intro = [],
    capabilities = [], benefits = [], process = [], stats = [],
    features = [], related = [], subPages = [],
  } = content;

  const isCinematic = Boolean(
    content.cta?.useCinematicFooter || content.useCinematicFooter || content.slug === "ai-consulting"
  );

  const mainSections = (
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
          <div className="max-w-3xl space-y-3">
            {intro.map((p, i) => (
              <p key={i} className="text-sm sm:text-base leading-relaxed text-nexus-subtext">{p}</p>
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

      {content.capabilitiesLayout === "interactive-tabs" ? (
        <InteractiveCapabilitiesSection
          title={capabilityTitle(content)}
          subtitle={content.capabilitiesSubtitle}
          kicker={content.capabilitiesKicker}
          items={capabilities}
          bg="bg-nexus-bg"
        />
      ) : capabilities.length > 0 ? (
        <SectionShell
          bg="bg-nexus-bg"
          kicker={content.capabilitiesKicker}
          title={capabilityTitle(content)}
          subtitle={content.capabilitiesSubtitle}
        >
          <CapabilityGrid items={capabilities} columns={content.capabilityColumns || 3} />
        </SectionShell>
      ) : null}

      {content.benefitsLayout === "editorial-split" || (content.benefitsQuestions && content.benefitsQuestions.length > 0) ? (
        <EditorialSplitSection
          id={content.benefitsId}
          bg="bg-nexus-surface"
          kicker={content.benefitsKicker}
          title={content.benefitsTitle || "Advice informed by implementation experience"}
          description={content.benefitsDescription || content.benefitsSubtitle}
          questionsIntro={content.benefitsQuestionsIntro}
          questions={content.benefitsQuestions}
          items={benefits}
        />
      ) : benefits.length > 0 ? (
        <SectionShell
          id={content.benefitsId}
          bg="bg-nexus-surface"
          kicker={content.benefitsKicker}
          title={content.benefitsTitle || "Benefits & business outcomes"}
          subtitle={content.benefitsSubtitle}
        >
          <BenefitsSection items={benefits} />
        </SectionShell>
      ) : null}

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
              <p key={pIdx} className="text-xs sm:text-sm leading-relaxed text-nexus-subtext">{p}</p>
            ))}
            {sec.button && (
              <div className="pt-2">
                <Link
                  to={sec.button.href}
                  className="btn-outline-navy inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  {sec.button.text} &rarr;
                </Link>
              </div>
            )}
            {sec.link && (
              <div className="pt-2">
                <Link to={sec.link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-nexus-blue hover:underline">
                  {sec.link.text} &rarr;
                </Link>
              </div>
            )}
            {sec.links && sec.links.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-3">
                {sec.links.map((lnk, lIdx) => (
                  <Link key={lIdx} to={lnk.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-nexus-blue hover:underline">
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
        <FaqSection items={content.faqs} />
      )}
    </>
  );

  if (isCinematic) {
    return (
      <>
        <div className="relative z-20 bg-nexus-bg border-b border-nexus-border">
          {mainSections}
        </div>

        {/* Animated Cinematic CTA Section */}
        <CinematicCTA
          eyebrow={content.cta?.eyebrow || "YOUR NEXT STEP"}
          title={content.cta?.title || "Give your AI initiative a clear starting point"}
          subtitle={content.cta?.subtitle || content.cta?.description || "Make your next AI decision with a clearer view of what it will take to succeed."}
          buttonText={content.cta?.buttonText || "Book Your Free AI Consultation"}
          buttonHref={content.cta?.buttonHref || "/company/contact/?service=ai-consulting"}
          giantText="NEXUSIQ"
        />
      </>
    );
  }

  return (
    <>
      {mainSections}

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