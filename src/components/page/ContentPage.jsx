import PageHero from "./PageHero";
import SectionShell from "./SectionShell";
import CapabilityGrid from "./CapabilityGrid";
import BenefitsSection from "./BenefitsSection";
import ProcessSection from "./ProcessSection";
import StatsBand from "./StatsBand";
import RelatedLinks from "./RelatedLinks";
import SubPageGrid from "./SubPageGrid";
import CTASection from "@/components/home/CTASection";

export default function ContentPage({ content, breadcrumb = [] }) {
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
      />

      {intro.length > 0 && (
        <SectionShell bg="bg-nexus-bg">
          <div className="max-w-3xl">
            {intro.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-nexus-subtext">{p}</p>
            ))}
          </div>
        </SectionShell>
      )}

      {subPages.length > 0 && (
        <SectionShell bg="bg-nexus-surface" kicker="In this section" title="Explore the practice">
          <SubPageGrid items={subPages} title="" />
        </SectionShell>
      )}

      {capabilities.length > 0 && (
        <SectionShell
          bg="bg-nexus-bg"
          kicker="Capabilities"
          title={capabilityTitle(content)}
          subtitle={content.capabilitiesSubtitle}
        >
          <CapabilityGrid items={capabilities} columns={content.capabilityColumns || 3} />
        </SectionShell>
      )}

      {benefits.length > 0 && (
        <SectionShell
          bg="bg-nexus-surface"
          kicker="Outcomes"
          title={content.benefitsTitle || "Benefits & business outcomes"}
          subtitle={content.benefitsSubtitle}
        >
          <BenefitsSection items={benefits} />
        </SectionShell>
      )}

      {process.length > 0 && (
        <SectionShell
          bg="bg-nexus-bg"
          kicker="How we work"
          title={content.processTitle || "Our engagement process"}
          subtitle={content.processSubtitle}
        >
          <ProcessSection items={process} />
        </SectionShell>
      )}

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

      {related.length > 0 && (
        <SectionShell bg="bg-nexus-surface">
          <RelatedLinks items={related} title="Related" />
        </SectionShell>
      )}

      <CTASection />
    </>
  );
}

function capabilityTitle(content) {
  return content.capabilitiesTitle || "Capabilities";
}