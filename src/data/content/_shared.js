// Shared content-building utilities for the NexusIQ inner pages.
// Lets us author rich content for top-level pages while generating
// consistent, substantive (clearly dummy) content for deep sub-pages.

export const DEFAULT_STATS = [
  { value: "42%", label: "Average ROI uplift", note: "Illustrative" },
  { value: "6w", label: "Typical time-to-value", note: "Illustrative" },
  { value: "70%", label: "Routine task automation", note: "Illustrative" },
  { value: "3x", label: "Adoption acceleration", note: "Illustrative" },
];

const GENERIC_CAPABILITIES = [
  { icon: "Compass", title: "Discovery & scoping", description: "We define the problem, success metrics, and the highest-leverage use cases for your context." },
  { icon: "Layers", title: "Architecture design", description: "We design the target architecture — data, models, orchestration, and governance layers." },
  { icon: "Cpu", title: "Build & integration", description: "Production-grade engineering that plugs into your systems of record and existing tooling." },
  { icon: "ShieldCheck", title: "Governance & operations", description: "Evaluation, guardrails, monitoring, and observability engineered into every layer." },
  { icon: "Gauge", title: "Measurement & optimization", description: "Continuous benchmarking against business KPIs with iterative improvement loops." },
  { icon: "Rocket", title: "Scale & adoption", description: "Rollout playbooks, change management, and enablement to drive enterprise-wide adoption." },
];

const GENERIC_BENEFITS = [
  { title: "Faster time-to-value", description: "Accelerated path from concept to measurable business impact, with reusable accelerators." },
  { title: "Reduced operational cost", description: "Automation and optimization lower manual effort and unit cost across target workflows." },
  { title: "Governed and secure by design", description: "Compliance, safety, and auditability built in — not bolted on after the fact." },
  { title: "Scalable across the enterprise", description: "Reference architectures that extend from a pilot to a platform serving the whole organization." },
];

const GENERIC_PROCESS = [
  { title: "Discover", description: "Workshops, data assessment, and opportunity mapping to prioritize the highest-value bets." },
  { title: "Design", description: "Target architecture, operating model, and governance framework tailored to your enterprise." },
  { title: "Build", description: "Engineering sprints that deliver a production-grade solution integrated with your stack." },
  { title: "Scale", description: "Rollout, enablement, and continuous optimization to embed AI into how the business runs." },
];

const GENERIC_FEATURES = [
  { icon: "Database", title: "Data foundation", description: "Unified, governed data pipelines that give every intelligent system a single source of truth." },
  { icon: "Brain", title: "Model layer", description: "Curated frontier and open models, fine-tuned and evaluated for your domain and policies." },
  { icon: "Workflow", title: "Orchestration", description: "Workflow and agent runtimes that coordinate systems, tools, and human-in-the-loop steps." },
  { icon: "Activity", title: "Observability", description: "Telemetry, evaluation, and guardrails that keep production AI safe, compliant, and improving." },
];

function rotate(arr, start, count) {
  const out = [];
  for (let i = 0; i < count; i++) out.push(arr[(start + i) % arr.length]);
  return out;
}

/**
 * Build a ContentPage-shaped object from a tree node and its context.
 * Explicit `content` on the node is merged; missing fields are generated.
 */
export function buildContent(node, ctx) {
  const explicit = node.content;
  const sectionLabel = ctx.sectionLabel;

  if (explicit) {
    return {
      eyebrow: explicit.eyebrow || sectionLabel,
      title: explicit.title || node.title,
      heroTitle: explicit.heroTitle || node.title,
      heroSubtitle: explicit.heroSubtitle || node.blurb,
      capabilities: explicit.capabilities || [],
      capabilitiesTitle: explicit.capabilitiesTitle,
      capabilitiesSubtitle: explicit.capabilitiesSubtitle,
      capabilitiesKicker: explicit.capabilitiesKicker,
      benefits: explicit.benefits || [],
      benefitsTitle: explicit.benefitsTitle,
      benefitsSubtitle: explicit.benefitsSubtitle,
      benefitsKicker: explicit.benefitsKicker,
      process: explicit.process || [],
      processTitle: explicit.processTitle,
      processSubtitle: explicit.processSubtitle,
      processKicker: explicit.processKicker,
      faqs: explicit.faqs || [],
      features: explicit.features || [],
      featuresTitle: explicit.featuresTitle,
      featuresSubtitle: explicit.featuresSubtitle,
      featuresKicker: explicit.featuresKicker,
      stats: explicit.stats || [],
      statsTitle: explicit.statsTitle,
      subPages: explicit.subPages || [],
      related: explicit.related && explicit.related.length ? explicit.related : (ctx.related.length ? ctx.related : []),
      intro: explicit.intro || [],
      primaryCta: explicit.primaryCta,
      secondaryCta: explicit.secondaryCta,
      supportingText: explicit.supportingText,
      cta: explicit.cta,
      seoTitle: explicit.seoTitle,
      metaDescription: explicit.metaDescription,
      ...explicit,
    };
  }

  const generated = {
    eyebrow: sectionLabel,
    title: node.title,
    heroTitle: node.title,
    heroSubtitle: node.blurb || `How NexusIQ helps enterprises succeed with ${node.title.toLowerCase()}.`,
    intro: [],
    capabilities: rotate(GENERIC_CAPABILITIES, ctx.index % GENERIC_CAPABILITIES.length, 4),
    capabilitiesTitle: "What we deliver",
    capabilitiesSubtitle: "An end-to-end engagement model spanning discovery, design, build, and scale.",
    benefits: GENERIC_BENEFITS,
    benefitsTitle: "Benefits & business outcomes",
    process: GENERIC_PROCESS,
    processTitle: "Our engagement process",
    processSubtitle: "A proven, four-phase approach that de-risks delivery and ties every step to outcomes.",
    features: [],
    stats: [],
    subPages: ctx.subPages,
    related: ctx.related,
  };

  return generated;
}

/**
 * Flatten a section's node tree into a Map<path, content>.
 * sectionPath is like "/solutions". Each node has { slug, title, blurb, icon, content?, children? }.
 * Also registers a section overview page at sectionPath itself.
 */
export function flattenSection(nodes, sectionPath, sectionLabel, out, overview) {
  // Section overview page
  const generatedOverview = {
    eyebrow: sectionLabel,
    title: `${sectionLabel}`,
    heroTitle: `${sectionLabel}`,
    heroSubtitle: `Explore our ${sectionLabel.toLowerCase()} practice — strategy, engineering, and governance for enterprise AI.`,
    intro: [
      `Our ${sectionLabel.toLowerCase()} practice brings together the strategy, engineering, and operating-model capabilities enterprises need to adopt AI with confidence.`,
      "Each area below is a dedicated practice with its own methods, accelerators, and outcome frameworks. This is sample content that can be replaced with your real portfolio.",
    ],
    subPages: nodes.map((n) => ({
      label: n.title,
      href: `${sectionPath}/${n.slug}`,
      description: n.blurb,
      icon: n.icon || "Boxes",
    })),
    capabilities: [],
    benefits: [],
    process: [],
    features: [],
    stats: [],
    related: [],
  };
  out.set(sectionPath, overview ? { ...generatedOverview, ...overview } : generatedOverview);

  function walk(list, accPath, parent, siblings) {
    list.forEach((node, index) => {
      const path = accPath ? `${accPath}/${node.slug}` : node.slug;
      const full = `${sectionPath}/${path}`;
      const childNodes = node.children || [];
      const subPages = childNodes.map((c) => ({
        label: c.title,
        href: `${full}/${c.slug}`,
        description: c.blurb,
        icon: c.icon || "Boxes",
      }));
      const parentPath = accPath ? `${sectionPath}/${accPath}` : sectionPath;
      const related = [];
      if (parent) {
        related.push({
          label: parent.title,
          href: parentPath,
          description: parent.blurb,
          icon: "ArrowUpRight",
        });
      }
      siblings.filter((s) => s.slug !== node.slug).slice(0, 2).forEach((s) => {
        related.push({
          label: s.title,
          href: `${sectionPath}/${accPath ? accPath + "/" : ""}${s.slug}`,
          description: s.blurb,
          icon: s.icon || "Lightbulb",
        });
      });
      const ctx = { sectionLabel, index, subPages, related };
      out.set(full, buildContent(node, ctx));
      if (childNodes.length) walk(childNodes, path, node, childNodes);
    });
  }
  walk(nodes, "", null, nodes);
}