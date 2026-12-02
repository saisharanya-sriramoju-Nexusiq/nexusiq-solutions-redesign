import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageIcon from "@/components/page/PageIcon";
import FaqSection from "@/components/page/FaqSection";
import CTASection from "@/components/home/CTASection";
import WhyHero from "./WhyHero";
import GovernanceShowcase from "./GovernanceShowcase";
import TechVariants, { TechSwitch, TECH_VARIANTS } from "./TechVariants";
import { CenterHead, Para, Split, TiltCard, useScrollMotion } from "./WhyNexusIQOverview";

/** Column span (6-col desktop grid) so 5 items sit 3 + 2, 4 items 2 x 2, 3 items in a row. */
const spanFor = (count, i) => {
  if (count === 5) return i >= 3 ? "lg:col-span-3" : "lg:col-span-2";
  if (count === 4) return "lg:col-span-3";
  if (count === 3) return "lg:col-span-2";
  return "lg:col-span-2";
};

function Kicker({ children }) {
  if (!children) return null;
  return (
    <div data-reveal className="data-label mb-3 text-center">
      {children}
    </div>
  );
}

/** "Start with X. Then the detail." -> bold lead sentence + lighter detail (wording unchanged). */
function splitLead(text = "") {
  const m = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  return m ? { lead: m[1], rest: m[2] } : { lead: text, rest: "" };
}

function StageText({ it, size = "base", showIcon = true }) {
  const obj = typeof it === "object" && it !== null;
  const title = obj ? it.title : null;
  const { lead, rest } = splitLead(obj ? it.description || it.text : it);
  const leadCls = size === "lg" ? "text-lg" : "text-base";
  const restCls = size === "lg" ? "text-base" : "text-sm md:text-base";
  return (
    <>
      {showIcon && obj && it.icon && (
        <div className="nx-icon-tile mb-4">
          <PageIcon name={it.icon} className="h-5 w-5 text-nexus-blue" />
        </div>
      )}
      {title && (
        <h3 className={`font-heading font-semibold leading-snug text-nexus-text ${size === "lg" ? "text-2xl sm:text-3xl" : "text-xl"}`}>{title}</h3>
      )}
      {lead && <p className={`${title ? "mt-3" : ""} ${leadCls} font-medium leading-relaxed text-nexus-text`}>{lead}</p>}
      {rest && <p className={`mt-2 ${restCls} leading-relaxed text-nexus-subtext`}>{rest}</p>}
    </>
  );
}

const pad = (i) => String(i + 1).padStart(2, "0");

/* Vertical zig-zag: centre line, stages alternate left and right */
function ZigZag({ items }) {
  return (
    <div data-line-scope className="relative mt-14">
      <div aria-hidden="true" className="absolute inset-y-0 left-8 w-[2px] -translate-x-1/2 lg:left-1/2">
        <div className="absolute inset-0 bg-nexus-border" />
        <div data-line="y" className="absolute inset-0 bg-gradient-to-b from-nexus-cyan to-nexus-orange" />
      </div>
      <div className="space-y-10 lg:space-y-14">
        {items.map((it, i) => (
          <div key={i} data-reveal className="relative grid grid-cols-1 pl-20 lg:grid-cols-2 lg:pl-0">
            <div className="absolute left-8 top-0 -translate-x-1/2 lg:left-1/2">
              <div
                data-node
                className="flex h-16 w-16 items-center justify-center rounded-full border border-nexus-cyan bg-nexus-card font-mono text-base font-bold text-nexus-text"
              >
                {pad(i)}
              </div>
            </div>
            <div className={i % 2 === 0 ? "lg:col-start-1 lg:pr-16" : "lg:col-start-2 lg:pl-16"}>
              <TiltCard className="p-6 sm:p-7">
                <StageText it={it} />
              </TiltCard>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessLayout({ items }) {
  return <ZigZag items={items} />;
}

function CardGrid({ items }) {
  return (
    <div data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {items.map((it, i) => (
        <TiltCard key={it.title} className={`p-6 ${spanFor(items.length, i)}`}>
          <div className="flex items-center justify-between">
            <div className="nx-icon-tile">
              <PageIcon name={it.icon} className="h-5 w-5 text-nexus-blue" />
            </div>
            <span className="hud-readout opacity-60" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-5 font-heading text-lg font-semibold text-nexus-text md:text-xl">{it.title}</h3>
          {it.description && <p className="mt-2 text-sm leading-relaxed text-nexus-subtext md:text-base">{it.description}</p>}
          {it.deliverable && (
            <p className="mt-4 border-t border-nexus-border pt-3 text-sm leading-relaxed text-nexus-text md:text-base">{it.deliverable}</p>
          )}
        </TiltCard>
      ))}
    </div>
  );
}

export default function WhySubPage({ content, breadcrumb = [] }) {
  const root = useRef(null);
  const [techVariant, setTechVariant] = useState(() => {
    try {
      const v = new URLSearchParams(window.location.search).get("tech");
      return TECH_VARIANTS.some(([k]) => k === v) ? v : "map";
    } catch {
      return "map";
    }
  });
  useScrollMotion(root, [techVariant]);

  const { intro = [], capabilities = [], benefits = [], process = [], features = [], textSections = [], faqs = [] } = content;
  const objectBenefits = benefits.filter((b) => typeof b === "object" && b !== null && b.title);
  let bgFlip = 0;
  const nextBg = () => (bgFlip++ % 2 === 0 ? "bg-nexus-bg" : "bg-nexus-surface");
  const shell = (bg) => `relative ${bg} section-pad border-t border-nexus-border`;

  return (
    <div ref={root}>
      <WhyHero
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
        breadcrumb={breadcrumb}
        primaryCta={content.primaryCta}
      />

      {intro.length > 0 && (
        <section className={shell(nextBg())}>
          <div className="page-container">
            <div className="mx-auto max-w-3xl space-y-4">
              {intro.map((p, i) => (
                <Para key={i} lead={i === 0}>{p}</Para>
              ))}
            </div>
          </div>
        </section>
      )}

      {process.length > 0 && (
        <section className={shell(nextBg())}>
          <div className="page-container">
            <Kicker>{content.processKicker}</Kicker>
            <CenterHead title={content.processTitle || "Our engagement process"} />
            {content.processSubtitle && (
              <p data-reveal className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-nexus-subtext">{content.processSubtitle}</p>
            )}
            <ProcessLayout items={process} />
          </div>
        </section>
      )}

      {capabilities.length > 0 && (
        <section className={shell(nextBg())}>
          <div className="page-container">
            <Kicker>{content.capabilitiesKicker}</Kicker>
            <CenterHead title={content.capabilitiesTitle || "Capabilities"} />
            {content.capabilitiesSubtitle && (
              <p data-reveal className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-nexus-subtext">{content.capabilitiesSubtitle}</p>
            )}
            {content.capabilitiesLayout === "tech-variants" ? (
              <>
                <TechSwitch variant={techVariant} setVariant={setTechVariant} />
                <TechVariants key={techVariant} items={capabilities} variant={techVariant} />
              </>
            ) : content.capabilitiesLayout === "showcase" ? (
              <GovernanceShowcase items={capabilities} />
            ) : content.capabilitiesLayout === "stages" ? (
              <ProcessLayout items={capabilities} />
            ) : (
              <CardGrid items={capabilities} />
            )}
          </div>
        </section>
      )}

      {objectBenefits.length > 0 && (
        <section className={shell(nextBg())}>
          <div className="page-container">
            <Kicker>{content.benefitsKicker}</Kicker>
            <CenterHead title={content.benefitsTitle || "Benefits & business outcomes"} />
            <CardGrid items={objectBenefits} />
          </div>
        </section>
      )}

      {features.length > 0 && (
        <section className={shell(nextBg())}>
          <div className="page-container">
            <Kicker>{content.featuresKicker}</Kicker>
            <CenterHead title={content.featuresTitle || "Technology & features"} />
            <CardGrid items={features} />
          </div>
        </section>
      )}

      {textSections.map((sec, i) => (
        <Split key={sec.title} id={`section-${i + 1}`} bg={nextBg()} title={sec.title}>
          {(sec.paragraphs || []).map((p, pi) => (
            <Para key={pi} lead={pi === 0}>{p}</Para>
          ))}
          {sec.button && (
            <div data-reveal className="pt-2">
              <Link to={sec.button.href} className="btn-outline-navy inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold">
                {sec.button.text} &rarr;
              </Link>
            </div>
          )}
          {sec.link && (
            <div data-reveal>
              <Link to={sec.link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-nexus-blue hover:underline">
                {sec.link.text} &rarr;
              </Link>
            </div>
          )}
        </Split>
      ))}

      {faqs.length > 0 && <FaqSection items={faqs} />}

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
    </div>
  );
}
