const SEO_FIELDS = [
  { name: "meta_title", label: "SEO title", type: "text" },
  { name: "meta_description", label: "SEO description", type: "textarea", rows: 2 },
];

export const CONTENT_TYPES = {
  case: {
    label: "Case Studies",
    singular: "case study",
    entity: "CaseStudy",
    publicPath: "/case-studies",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", hint: "Generated from the title. Must be unique." },
      { name: "client_name", label: "Client name", type: "text" },
      { name: "industry", label: "Industry", type: "text", hint: "Used by the public industry filter." },
      { name: "domains", label: "Functional domains", type: "text", hint: "Separate several with a semicolon." },
      { name: "cover_image", label: "Cover image", type: "image" },
      { name: "summary", label: "Summary", type: "textarea", rows: 3 },
      { name: "challenge", label: "Challenge", type: "rich" },
      { name: "solution", label: "Solution", type: "rich" },
      { name: "results", label: "Results", type: "rich" },
      { name: "applying_approach", label: "Applying the approach (optional)", type: "rich" },
      { name: "published_date", label: "Published date", type: "date" },
      ...SEO_FIELDS,
    ],
  },
  insight: {
    label: "Insights",
    singular: "insight",
    entity: "Insight",
    publicPath: "/insights",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", hint: "Generated from the title. Must be unique." },
      { name: "author", label: "Author", type: "text" },
      { name: "category", label: "Category", type: "category" },
      { name: "cover_image", label: "Cover image", type: "image" },
      { name: "summary", label: "Summary", type: "textarea", rows: 3 },
      { name: "body", label: "Body", type: "rich" },
      { name: "published_date", label: "Published date", type: "date" },
      ...SEO_FIELDS,
    ],
  },
};