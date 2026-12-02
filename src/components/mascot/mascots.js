// NexusIQ mascot poses (transparent cut-outs in /public/images/mascot).
const BASE = "/images/mascot";

export const mascot = (slug) => `${BASE}/${slug}.png`;

// Topics used by the switcher + orbit demos: one pose per thing NexusIQ helps with.
export const TOPICS = [
  { slug: "analytics", label: "Analytics", text: "Dashboards that turn your data into decisions." },
  { slug: "calendar", label: "Planning", text: "Roadmaps and schedules your teams can actually keep." },
  { slug: "compliance", label: "Compliance", text: "Guardrails and governance built in from day one." },
  { slug: "search", label: "Search", text: "Find the answer across every document in seconds." },
  { slug: "library", label: "Knowledge", text: "One searchable library for everything you know." },
  { slug: "settings", label: "Automation", text: "Workflows tuned to how your team already works." },
  { slug: "idea", label: "Strategy", text: "Use cases picked for impact, not for hype." },
  { slug: "success", label: "Results", text: "Pilots that go live, and stay live." },
];
