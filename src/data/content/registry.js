import { flattenSection } from "./_shared";
import { whyNodes } from "./whyNexusIQ";
import { solutionNodes } from "./solutions";
import { serviceNodes } from "./services";
import { industryNodes } from "./industries";

// Build the content map at module load.
const map = new Map();

// Why NexusIQ — the rich "Why NexusIQ" page is the section landing.
flattenSection(whyNodes.slice(1), "/why-nexusiq", "Why NexusIQ", map, whyNodes[0].content);

// Solutions, Services, Industries — generic section overview + rich top-level pages,
// with generated content for deeper sub-pages.
flattenSection(solutionNodes, "/solutions", "Solutions", map);
flattenSection(serviceNodes, "/services", "Services", map);
flattenSection(industryNodes, "/industries", "Industries", map);

export function getContent(path) {
  return map.get(path) || null;
}

export function listSectionChildren(sectionPath) {
  // Return the top-level child pages of a section (for nav / related use).
  const root = map.get(sectionPath);
  return root?.subPages || [];
}