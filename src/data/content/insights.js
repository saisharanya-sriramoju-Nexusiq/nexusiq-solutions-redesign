// Official Insights content from NexusIQ_Website_Content - New.docx (Page 44)
// Single hub with six approved category filters.
// No fabricated articles, reports, webinars, or downloads.

export const insightCategories = [
  { slug: "all", label: "All resources", icon: "Boxes", description: "All published insights, perspectives, and practical guidance." },
  { slug: "perspectives", label: "Perspectives", icon: "Lightbulb", description: "Point-of-view from our practitioners." },
  { slug: "research-reports", label: "Research & Reports", icon: "FileText", description: "Original research on enterprise AI." },
  { slug: "guides", label: "Guides", icon: "BookOpen", description: "Practical playbooks for AI leaders." },
  { slug: "webinars", label: "Webinars", icon: "MonitorPlay", description: "Live and on-demand sessions." },
  { slug: "videos", label: "Videos", icon: "PlayCircle", description: "Explainers and customer stories." },
  { slug: "blog", label: "Blog", icon: "Newspaper", description: "Notes from the frontier of applied AI." },
];

export const insightsOverview = {
  eyebrow: "Insights",
  title: "Make your next AI decision an informed one.",
  subtitle: "Explore the thinking behind useful AI applications, stronger engineering teams and practical business adoption.",
  seoTitle: "AI Transformation Insights and Guides | NexusIQ",
  metaDescription: "Explore the thinking behind useful AI applications, stronger engineering teams and practical business adoption.",
  primarySearchIntent: "AI transformation insights",
  emptyState: {
    title: "Fresh perspectives are on the way.",
    description: "Looking for ideas you can apply today? Explore our project experience or bring your AI challenge to our team.",
    buttonText: "Explore Our Work",
    buttonHref: "/case-studies/",
    secondaryText: "Discuss Your Priorities",
    secondaryHref: "/company/contact/",
  }
};

// No fabricated articles — ready for real published resources as they are created.
export const insights = [];
export const insightMap = {};
export const insightCategoryMap = Object.fromEntries(insightCategories.map((c) => [c.slug, c]));
