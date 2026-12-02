// Extra content for the desktop mega-menu panels (see components/layout/Navbar.jsx).
// Every line here is copied from wording that already exists elsewhere on the site, so the
// menu says the same thing as the pages it links to:
//   solutions  -> src/components/home/SolutionsOrbital.jsx (taglines)
//   services   -> src/pages/ServicesPage.jsx (first sentence of each description)
//   industries -> src/pages/IndustriesPage.jsx (first sentence of each description)
//   products   -> src/components/home/ProductsSection.jsx
//   case studies -> src/components/home/CaseStudies.jsx
// Items without an entry simply show their title.

export const MEGA_DESCRIPTIONS = {
  // Solutions
  "/solutions/ai-transformation": "From vision to real business impact.",
  "/solutions/generative-ai": "Create. Innovate. Scale.",
  "/solutions/agentic-ai": "Autonomous agents for real impact.",
  "/solutions/intelligent-automation": "Automate. Optimize. Scale.",
  "/solutions/predictive-ai-machine-learning": "Forecast. Detect. Decide.",
  "/solutions/computer-vision": "See more. Do more.",
  "/solutions/data-analytics": "Turn data into decisions.",
  "/solutions/ai-workforce-transformation": "Empower people with AI.",

  // Services
  "/services/ai-consulting": "Give your AI programme a business case and a path to delivery.",
  "/services/corporate-training": "Give your people the skills to build, use and lead with AI.",
  "/services/ai-talent-deployment": "Bring AI, ML and data specialists into the work that needs them.",
  "/services/product-development": "Turn a business idea into an application people can use.",
  "/services/technology-consulting": "Connect your cloud, data and applications to the way your business needs to work.",

  // Industries
  "/industries/automotive": "Give automotive teams better ways to use technical information, handle supplier documents and build AI capability.",
  "/industries/manufacturing": "Help manufacturing teams find equipment information, work with consistent material records and make better use of field images.",
  "/industries/banking-financial-services": "Support document workflows, data analysis and workforce learning across financial services.",
  "/industries/technology": "Turn product opportunities into applications, add specialist engineering capacity and develop practical workforce skills.",
  "/industries/healthcare-life-sciences": "Support the information work around healthcare and life sciences organisations.",
  "/industries/retail-consumer": "Make product information, customer insight and operational data more useful.",
  "/industries/oil-gas": "Help teams navigate complex documentation, support repeatable information workflows and build technology skills.",
  "/industries/enterprise-services": "Connect AI to the documents, messages and requests your teams handle every day.",
  "/industries/government-public-sector": "Support public-sector work with focused AI applications, connected technology and practical workforce skills.",

  // Products
  "/products/nexsaa": "Build assessments, evaluate responses and turn results into a clearer view of skills and learning needs.",
  "/products/nexeditor": "Give your users a configurable rich text editor inside the applications they already use.",
  "/products/flowgenai": "Explore an MVP bringing AI into test generation and automation for SAP GUI and Fiori workflows.",

  // Case studies
  "/case-studies/invoice-processing": "Turn varied supplier invoices into structured information for downstream processing.",
  "/case-studies/material-data-harmonisation": "Find duplicate records and reconcile inconsistent material descriptions across business data.",
  "/case-studies/equipment-image-analysis": "Read equipment identifiers from field photographs using vision-assisted analysis.",
};
