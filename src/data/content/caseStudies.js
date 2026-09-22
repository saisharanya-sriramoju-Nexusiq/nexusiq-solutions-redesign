// Official Case Studies content from NexusIQ_Website_Content - New.docx (Pages 36-43)
// 7 documented engagements. Client identities kept confidential. No fabricated totals or metrics.

export const FUNCTIONAL_DOMAINS = [
  "AI Consulting",
  "Generative AI",
  "Agentic AI",
  "AI Product Development",
  "Machine Learning and Predictive AI",
  "Computer Vision",
  "Data and Analytics",
  "Intelligent Automation",
  "AI Talent Deployment",
  "Corporate AI Training",
  "Skills and Assessment",
  "Cloud and Technology Transformation",
];

export const INDUSTRY_VERTICALS = [
  "Automotive",
  "Manufacturing",
  "Banking and Financial Services",
  "Technology",
  "Healthcare and Life Sciences",
  "Retail and Consumer",
  "Oil and Gas",
  "Enterprise Services",
  "Government and Public Sector",
];

export const caseStudiesOverview = {
  eyebrow: "Case Studies",
  title: "See where AI meets the work.",
  subtitle:
    "Explore delivered engagements across operations, data, knowledge and workforce development. Each story connects a business challenge to the work delivered, with client identities kept confidential.",
  seoTitle: "AI Project Case Studies and Delivery Experience | NexusIQ",
  metaDescription:
    "Explore anonymised NexusIQ engagements across document AI, customer operations, knowledge systems, data quality, computer vision and corporate training.",
  primarySearchIntent: "AI project case studies",
  emptyState: {
    title: "No case study matches these filters yet.",
    description: "Tell us about your requirement to discuss relevant capabilities.",
    buttonText: "Discuss Your Requirement",
    buttonHref: "/company/contact/",
  },
};

export const caseStudies = [
  {
    slug: "invoice-processing",
    url: "/case-studies/invoice-processing/",
    seoTitle: "Document AI for Supplier Invoices | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in ai assisted supplier invoice processing: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "AI invoice processing case study",
    title: "Turning complex invoices into usable information.",
    client: "Confidential",
    domain: "Intelligent Automation; Data and Analytics",
    domains: ["Intelligent Automation", "Data and Analytics"],
    industry: "Enterprise Services",
    businessNeed:
      "Invoice extraction struggled with the complexity of incoming supplier documents. The organisation needed a way to capture the key details its finance process depended on.",
    deliveredWork:
      "NexusIQ introduced AI-based extraction for supplier invoices. The solution was deployed and used to process incoming documents.",
    demonstrates:
      "The delivered application turned an information-extraction challenge into a defined AI workflow for finance operations.",
    applyingApproach:
      "Start with representative invoices, the required fields and the receiving system. Establish validation rules and a review path for exceptions.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "customer-email-automation",
    url: "/case-studies/customer-email-automation/",
    seoTitle: "Customer Email Automation | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in customer email automation: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "customer email automation case study",
    title: "From incoming email to the next service action.",
    client: "Confidential",
    domain: "Intelligent Automation; Data and Analytics",
    domains: ["Intelligent Automation", "Data and Analytics"],
    industry: "Enterprise Services",
    businessNeed:
      "Customer service teams needed to interpret messages, identify requests and decide what should happen next.",
    deliveredWork:
      "The deployed solution reads incoming email, classifies content and sentiment, supports callback creation and prepares draft responses.",
    demonstrates:
      "AI was connected to the service process: interpreting the message and supporting the action it required.",
    applyingApproach:
      "Define your message categories, callback rules and review requirements. Connect the application to the operational system handling the request.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "material-data-harmonisation",
    url: "/case-studies/material-data-harmonisation/",
    seoTitle: "Material Data Harmonisation | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in material data harmonisation: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "master data harmonisation case study",
    title: "Making material records easier to trust and use.",
    client: "Confidential",
    domain: "Data and Analytics",
    domains: ["Data and Analytics"],
    industry: "Manufacturing",
    businessNeed:
      "Material information from multiple sources contained duplicates and inconsistent descriptions, making a consistent view difficult.",
    deliveredWork:
      "The project analysed records, identified duplicate entries and highlighted descriptions requiring normalisation.",
    demonstrates:
      "The delivered analysis gave the organisation a basis for reviewing and harmonising its material information.",
    applyingApproach:
      "Agree what counts as a duplicate, who approves record changes and how information will be maintained across systems.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "equipment-image-analysis",
    url: "/case-studies/equipment-image-analysis/",
    seoTitle: "Equipment Image Analysis with OCR | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in equipment image analysis: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "equipment OCR case study",
    title: "Finding equipment information inside field photographs.",
    client: "Confidential",
    domain: "Computer Vision",
    domains: ["Computer Vision"],
    industry: "Manufacturing",
    businessNeed:
      "The organisation needed to identify a specific equipment category and extract version information from field images.",
    deliveredWork:
      "The delivered project used OCR to extract identifying details from photographs and locate records matching the target category.",
    demonstrates:
      "The work applied image-based information extraction to a defined equipment-identification task.",
    applyingApproach:
      "Evaluate representative photographs, label visibility and equipment variation. Agree how uncertain or incomplete images should be handled.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "knowledge-assistant",
    url: "/case-studies/knowledge-assistant/",
    seoTitle: "Enterprise Knowledge Assistant | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in enterprise knowledge assistance: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "enterprise knowledge assistant case study",
    title: "Bringing pricing knowledge closer to the decision.",
    client: "Confidential",
    domain: "Generative AI",
    domains: ["Generative AI"],
    industry: "Enterprise Services",
    businessNeed:
      "Pricing specialists needed more accessible information and guidance to support their work.",
    deliveredWork:
      "The project delivered a role-specific knowledge assistant supporting guided learning for pricing specialists. The application was deployed for the intended users.",
    demonstrates:
      "The application connected enterprise knowledge with a focused business role, giving specialists a new way to access relevant guidance.",
    applyingApproach:
      "Identify recurring questions, approved source information and review expectations. Use feedback to uncover missing content and improve usefulness.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "customer-segmentation",
    url: "/case-studies/customer-segmentation/",
    seoTitle: "AI Customer Segmentation | NexusIQ Case Study",
    metaDescription:
      "Explore an anonymised NexusIQ engagement in customer segmentation: the business need, delivered scope and considerations for a similar application.",
    primarySearchIntent: "customer segmentation case study",
    title: "Turning customer records into a clearer business view.",
    client: "Confidential",
    domain: "Machine Learning and Predictive AI; Data and Analytics",
    domains: ["Machine Learning and Predictive AI", "Data and Analytics"],
    industry: "Enterprise Services",
    businessNeed:
      "The organisation needed to group customers by business type or engagement profile so the collection could support more focused analysis.",
    deliveredWork:
      "The project applied AI-supported segmentation to the customer records and delivered the resulting classification.",
    demonstrates:
      "The output organised the customer base around meaningful characteristics, creating a structured foundation for further analysis.",
    applyingApproach:
      "Define the categories around how teams will use them. Review the available inputs and agree how users will assess and apply the segments.",
    cta: {
      title: "Have a similar requirement?",
      description: "Tell us about the challenge in your organisation. Explore what a similar approach would require.",
      buttonText: "Discuss a Similar Project",
      buttonHref: "/company/contact/",
    },
  },
  {
    slug: "corporate-ai-training",
    url: "/case-studies/corporate-ai-training/",
    seoTitle: "Corporate AI Training at Cohort Scale | NexusIQ",
    metaDescription:
      "Explore how NexusIQ delivers corporate AI and data training across employee batches. Discuss a customised learning programme for your organisation.",
    primarySearchIntent: "corporate AI training case study",
    title: "Building AI skills across repeated employee cohorts.",
    client: "Confidential",
    domain: "Corporate AI Training",
    domains: ["Corporate AI Training"],
    industry: "Technology",
    businessNeed:
      "A corporate client needed to develop AI and technology skills across multiple employee batches and technical topics.",
    deliveredWork:
      "NexusIQ delivered programmes spanning generative AI, data engineering, AI-assisted coding and practical hackathons. Delivery was organised into repeated cohorts of 30 participants.",
    demonstrates:
      "The engagement demonstrates delivery across repeated technical cohorts, with learning organised around a large organisation’s programme requirements.",
    applyingApproach:
      "Define the audience, starting knowledge and desired skills. Agree the course structure, batch schedule and assessment approach around those needs.",
    cta: {
      title: "Plan a programme for your teams",
      description: "Build a programme around your people and priorities.",
      buttonText: "Get Your Custom Training Structure",
      buttonHref: "/company/contact/?service=corporate-training",
      supportingText:
        "Your consultation and customised course structure are free. Training delivery is scoped separately.",
    },
  },
];

export const caseStudyMap = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));
