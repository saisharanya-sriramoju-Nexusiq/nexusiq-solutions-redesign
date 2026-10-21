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
    singleEditor: true,
    fields: [
      { name: "content", label: "Case study", type: "rich", required: true, hint: "Write the whole case study here. The first line becomes the title and the web address." },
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
      { name: "summary", label: "Summary", type: "rich" },
      { name: "body", label: "Body", type: "rich" },
      { name: "published_date", label: "Published date", type: "date" },
      ...SEO_FIELDS,
    ],
  },
};