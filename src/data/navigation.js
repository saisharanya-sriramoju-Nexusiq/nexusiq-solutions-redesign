// Central navigation configuration for NexusIQ Solutions.
// Each mega menu is a plain list of page links (label + route) — no icons,
// descriptions, tags, or section group headers in the dropdown itself.
// `icon` is retained per item only for the mobile drawer.

export const LOGO_URL =
  "https://media.base44.com/images/public/6a7174dcea486fa038959595/b30744faf_image.png";

export const navigation = [
  {
    label: "Why NexusIQ",
    type: "mega",
    href: "/why-nexusiq",
    sections: [
      {
        title: "Why NexusIQ",
        items: [
          { label: "Why NexusIQ", href: "/why-nexusiq", icon: "Sparkles" },
          { label: "Our Approach", href: "/why-nexusiq/our-approach", icon: "Compass" },
          { label: "Responsible AI and Governance", href: "/why-nexusiq/responsible-ai-governance", icon: "ShieldCheck" },
          { label: "Technology Ecosystem", href: "/why-nexusiq/technology-ecosystem", icon: "Network" },
          { label: "Clients and Partnerships", href: "/why-nexusiq/clients-partnerships", icon: "Handshake" },
        ],
      },
    ],
  },

  {
    label: "Solutions",
    type: "mega",
    href: "/solutions",
    sections: [
      {
        title: "Solutions",
        items: [
          { label: "Solutions", href: "/solutions", icon: "LayoutGrid" },
          { label: "AI Transformation", href: "/solutions/ai-transformation", icon: "Brain" },
          { label: "Generative AI", href: "/solutions/generative-ai", icon: "Sparkles" },
          { label: "Agentic AI", href: "/solutions/agentic-ai", icon: "Bot" },
          { label: "Intelligent Automation", href: "/solutions/intelligent-automation", icon: "Workflow" },
          { label: "Predictive AI and Machine Learning", href: "/solutions/predictive-ai-machine-learning", icon: "LineChart" },
          { label: "Computer Vision", href: "/solutions/computer-vision", icon: "Eye" },
          { label: "Data and Analytics", href: "/solutions/data-analytics", icon: "Database" },
          { label: "AI Workforce Transformation", href: "/solutions/ai-workforce-transformation", icon: "Users" },
        ],
      },
    ],
  },

  {
    label: "Services",
    type: "mega",
    href: "/services",
    sections: [
      {
        title: "Services",
        items: [
          { label: "Services", href: "/services", icon: "LayoutGrid" },
          { label: "AI Consulting", href: "/services/ai-consulting", icon: "Compass" },
          { label: "Corporate Training", href: "/services/corporate-training", icon: "GraduationCap" },
          { label: "AI Talent Deployment", href: "/services/ai-talent-deployment", icon: "Users" },
          { label: "Product Development", href: "/services/product-development", icon: "Boxes" },
          { label: "Technology Consulting", href: "/services/technology-consulting", icon: "Cloud" },
        ],
      },
    ],
  },

  {
    label: "Industries",
    type: "mega",
    href: "/industries",
    sections: [
      {
        title: "Industries",
        items: [
          { label: "Industries", href: "/industries", icon: "LayoutGrid" },
          { label: "Automotive", href: "/industries/automotive", icon: "Car" },
          { label: "Manufacturing", href: "/industries/manufacturing", icon: "Factory" },
          { label: "Banking and Financial Services", href: "/industries/banking-financial-services", icon: "Landmark" },
          { label: "Technology", href: "/industries/technology", icon: "Cpu" },
          { label: "Healthcare and Life Sciences", href: "/industries/healthcare-life-sciences", icon: "HeartPulse" },
          { label: "Retail and Consumer", href: "/industries/retail-consumer", icon: "ShoppingBag" },
          { label: "Oil and Gas", href: "/industries/oil-gas", icon: "Flame" },
          { label: "Enterprise Services", href: "/industries/enterprise-services", icon: "Building2" },
          { label: "Government and Public Sector", href: "/industries/government-public-sector", icon: "Scale" },
        ],
      },
    ],
  },

  {
    label: "Products",
    type: "mega",
    href: "/products",
    sections: [
      {
        title: "Products",
        items: [
          { label: "Products", href: "/products", icon: "LayoutGrid" },
          { label: "NexSAA", href: "/products/nexsaa", icon: "Gauge" },
          { label: "NexEditor", href: "/products/nexeditor", icon: "PenLine" },
          { label: "FlowGenAI", href: "/products/flowgenai", icon: "Bot" },
        ],
      },
    ],
  },

  {
    label: "Case Studies",
    type: "mega",
    href: "/case-studies",
    sections: [
      {
        title: "Case Studies",
        items: [
          { label: "Case Studies", href: "/case-studies", icon: "Library" },
          { label: "AI assisted supplier invoice processing", href: "/case-studies/invoice-processing", icon: "FileText" },
          { label: "Customer email automation", href: "/case-studies/customer-email-automation", icon: "FileText" },
          { label: "Material data harmonisation", href: "/case-studies/material-data-harmonisation", icon: "FileText" },
          { label: "Equipment image analysis", href: "/case-studies/equipment-image-analysis", icon: "FileText" },
          { label: "Enterprise knowledge assistance", href: "/case-studies/knowledge-assistant", icon: "FileText" },
          { label: "Customer segmentation", href: "/case-studies/customer-segmentation", icon: "FileText" },
          { label: "Corporate AI training engagement", href: "/case-studies/corporate-ai-training", icon: "FileText" },
        ],
      },
    ],
  },

  { label: "Insights", type: "link", href: "/insights" },

  {
    label: "Company",
    type: "mega",
    href: "/company/about",
    sections: [
      {
        title: "Company",
        items: [
          { label: "About NexusIQ", href: "/company/about", icon: "Building2" },
          { label: "Leadership", href: "/company/leadership", icon: "Users" },
          { label: "Careers", href: "/company/careers", icon: "Briefcase" },
          { label: "Partners", href: "/company/partners", icon: "Handshake" },
          { label: "Contact", href: "/company/contact", icon: "Mail" },
        ],
      },
    ],
  },
];