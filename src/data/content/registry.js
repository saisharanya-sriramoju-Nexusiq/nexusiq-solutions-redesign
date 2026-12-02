import { flattenSection } from "./_shared";
import { whyNodes } from "./whyNexusIQ";
import { solutionNodes } from "./solutions";
import { serviceNodes } from "./services";
import { industryNodes, industriesOverview } from "./industries";

// Build the content map at module load.
const map = new Map();

// Why NexusIQ — the rich "Why NexusIQ" page is the section landing.
flattenSection(whyNodes.slice(1), "/why-nexusiq", "Why NexusIQ", map, whyNodes[0].content);
// Sub-pages of Why NexusIQ use the animated, interactive page layout.
for (const [path, value] of map) {
  if (path.startsWith("/why-nexusiq/")) map.set(path, { ...value, layout: "why-sub" });
}

// Solutions overview aligned with Page 08 Solutions copy deck
const solutionsOverview = {
  seoTitle: "Enterprise AI Solutions | NexusIQ Solutions",
  metaDescription: "Find answers in enterprise knowledge. Explore solutions with NexusIQ Solutions.",
  heroTitle: "Put AI to work on your business priorities.",
  heroSubtitle: "Find answers in enterprise knowledge. Connect documents to actions. Use data to support decisions. Explore AI solutions around the work you want to improve.",
  intro: [],
  cta: {
    title: "Make your next AI move a meaningful one.",
    subtitle: "Bring your business challenge. Explore the way forward in a free technical consultation.",
    buttonText: "Discuss Your Priorities",
    buttonHref: "/company/contact/",
  },
};

flattenSection(solutionNodes, "/solutions", "Solutions", map, solutionsOverview);
flattenSection(serviceNodes, "/services", "Services", map);
flattenSection(industryNodes, "/industries", "Industries", map, industriesOverview);

// Register aliases for seamless URL compatibility
const aliases = [
  ["/services/corporate-ai-training", "/services/corporate-training"],
  ["/services/ai-product-development", "/services/product-development"],
  ["/solutions/predictive-ai-ml", "/solutions/predictive-ai-machine-learning"],
];
for (const [alias, target] of aliases) {
  const targetContent = map.get(target);
  if (targetContent) {
    map.set(alias, targetContent);
  }
}

export function getContent(path) {
  if (!path) return null;
  const clean = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  return map.get(clean) || map.get(path) || null;
}

export function listSectionChildren(sectionPath) {
  // Return the top-level child pages of a section (for nav / related use).
  const root = map.get(sectionPath);
  return root?.subPages || [];
}