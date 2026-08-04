// Central navigation configuration for NexusIQ Solutions.
// Every non-Home item opens a premium full-width mega menu.

// High-resolution source logo (1024x489). The on-screen navbar/footer variants
// are cropped from this client-side in src/lib/logoAssets.js.
export const LOGO_URL =
  "https://media.base44.com/images/public/6a7174dcea486fa038959595/b30744faf_image.png";

export const navigation = [
  { label: "Home", type: "link", href: "/" },

  {
    label: "Why NexusIQ",
    type: "mega",
    sections: [
      {
        title: "Why NexusIQ",
        items: [
          { label: "Why NexusIQ", description: "The enterprise AI partner of record.", icon: "Sparkles" },
          { label: "Our Approach", description: "Strategy, build, scale — engineered as one.", icon: "Compass" },
          { label: "Responsible AI & Governance", description: "Trust, safety, and compliance by design.", icon: "ShieldCheck" },
          { label: "Technology Ecosystem", description: "A curated stack of frontier platforms.", icon: "Network" },
          { label: "Clients & Partnerships", description: "Outcomes delivered across the Fortune 500.", icon: "Handshake" },
        ],
      },
    ],
    featured: {
      tag: "Our Promise",
      title: "Sovereign, analytical, indisputable",
      description: "We turn AI ambition into durable, governed capability — measured by business outcomes.",
      cta: "Discover our approach",
    },
  },

  {
    label: "Solutions",
    type: "mega",
    sections: [
      {
        title: "Strategic Pillars",
        items: [
          { label: "AI Transformation", description: "Re-architect the enterprise around intelligence.", icon: "Brain" },
          { label: "Generative AI", description: "Copilots, RAG, and LLM applications at scale.", icon: "Sparkles", children: ["Enterprise Copilots", "RAG & Knowledge Systems", "LLM Applications"] },
          { label: "Agentic AI", description: "Autonomous agents and multi-agent workflows.", icon: "Bot", children: ["AI Agents", "Multi-Agent Workflows"] },
          { label: "Intelligent Automation", description: "End-to-end orchestration of knowledge work.", icon: "Workflow" },
        ],
      },
      {
        title: "Applied Intelligence",
        items: [
          { label: "Predictive AI & Machine Learning", description: "Forecast, optimize, and decide with confidence.", icon: "LineChart" },
          { label: "Computer Vision", description: "Perception systems for the physical world.", icon: "Eye" },
          { label: "Data & Analytics", description: "The data foundation that powers everything.", icon: "Database" },
          { label: "AI Workforce Transformation", description: "Reshape roles, skills, and operating models.", icon: "Users" },
        ],
      },
    ],
    featured: {
      tag: "Featured Solution",
      title: "Enterprise Copilots on your data",
      description: "Grounded, governed copilots that deliver measurable productivity across every function.",
      cta: "Explore Generative AI",
    },
  },

  {
    label: "Services",
    type: "mega",
    sections: [
      {
        title: "Advisory & Delivery",
        items: [
          { label: "AI Consulting", description: "Strategy to execution across the AI lifecycle.", icon: "Compass", children: ["AI Strategy", "AI Readiness Assessment", "Use Case Discovery", "Architecture & Technology Advisory", "AI Governance"] },
          { label: "AI Product Development", description: "Production-grade AI products, end to end.", icon: "Boxes", children: ["Generative AI Applications", "AI Agents", "ML Applications", "Enterprise AI Applications", "MLOps / LLMOps"] },
        ],
      },
      {
        title: "Talent & Enablement",
        items: [
          { label: "AI Talent Deployment", description: "Elite AI engineers, on demand or embedded.", icon: "Users", children: ["AI Engineers", "ML Engineers", "GenAI Engineers", "Data Scientists", "Data Engineers", "MLOps Engineers"] },
          { label: "Corporate AI Training", description: "Organization-wide AI fluency programs.", icon: "GraduationCap", children: ["Executive AI Programs", "GenAI Training", "AI Engineering Upskilling", "Role-Based AI Programs", "Enterprise AI Academies"] },
          { label: "Technology Consulting", description: "Cloud, data, and platform modernization.", icon: "Cloud", children: ["Cloud Transformation", "Data Engineering", "Application Modernisation", "DevOps", "Enterprise Architecture"] },
        ],
      },
    ],
    featured: {
      tag: "Engagement Models",
      title: "Individuals to managed AI teams",
      description: "Scale elastically — from a single specialist to a fully managed, outcome-driven AI team.",
      cta: "View engagement models",
    },
  },

  {
    label: "Industries",
    type: "mega",
    sections: [
      {
        title: "Industries",
        items: [
          { label: "Automotive", description: "Connected, autonomous, intelligent mobility.", icon: "Car" },
          { label: "Manufacturing", description: "Smart factories and predictive operations.", icon: "Factory" },
          { label: "Banking & Financial Services", description: "Risk, fraud, and hyper-personalization.", icon: "Landmark" },
          { label: "Technology", description: "AI-native products and platform scale.", icon: "Cpu" },
          { label: "Healthcare & Life Sciences", description: "Diagnostics, discovery, and care intelligence.", icon: "HeartPulse" },
        ],
      },
      {
        title: "More Sectors",
        items: [
          { label: "Retail & Consumer", description: "Demand forecasting and experience AI.", icon: "ShoppingBag" },
          { label: "Oil & Gas", description: "Asset intelligence and energy optimization.", icon: "Flame" },
          { label: "Enterprise Services", description: "Operational AI for service organizations.", icon: "Building2" },
          { label: "Government & Public Sector", description: "Mission-grade, secure, responsible AI.", icon: "Scale" },
        ],
      },
    ],
    featured: {
      tag: "By Industry",
      title: "Purpose-built for your sector",
      description: "Domain-specific AI assets, accelerators, and reference architectures for nine industries.",
      cta: "Explore industries",
    },
  },

  {
    label: "Products",
    type: "mega",
    sections: [
      {
        title: "NexusIQ Platforms",
        items: [
          { label: "NexSAA", description: "Skills assessment & analytics platform.", icon: "Gauge", isProduct: true },
          { label: "NexEditor", description: "Governed generative AI content workspace.", icon: "PenLine", isProduct: true },
          { label: "NexQuRe", description: "Enterprise query & retrieval intelligence.", icon: "Search", isProduct: true },
        ],
      },
    ],
    featured: {
      tag: "Flagship Product",
      title: "NexSAA — Measure your AI readiness",
      description: "Quantify capability gaps across every role and function, then close them with targeted programs.",
      cta: "Request a demo",
    },
  },

  {
    label: "Case Studies",
    type: "mega",
    sections: [
      {
        title: "Explore Proof",
        items: [
          { label: "All Case Studies", description: "The full library of enterprise transformations.", icon: "Library" },
          { label: "By Functional Domain", description: "Filter by AI capability and service line.", icon: "LayoutGrid" },
          { label: "By Industry", description: "Filter by vertical and sector.", icon: "Building2" },
        ],
      },
    ],
    featured: {
      tag: "Proof",
      title: "42% average ROI across engagements",
      description: "Empirical evidence of enterprise transformation across functional domains and industry verticals.",
      cta: "Browse all case studies",
    },
  },

  {
    label: "Insights",
    type: "mega",
    sections: [
      {
        title: "Thought Leadership",
        items: [
          { label: "Perspectives", description: "Point-of-view from our practitioners.", icon: "Lightbulb" },
          { label: "Research & Reports", description: "Original research on enterprise AI.", icon: "FileText" },
          { label: "Guides", description: "Practical playbooks for AI leaders.", icon: "BookOpen" },
          { label: "Webinars", description: "Live and on-demand sessions.", icon: "MonitorPlay" },
          { label: "Videos", description: "Explainers and customer stories.", icon: "PlayCircle" },
          { label: "Blog", description: "Notes from the frontier of applied AI.", icon: "Newspaper" },
        ],
      },
    ],
    featured: {
      tag: "Latest",
      title: "The agentic enterprise",
      description: "Our newest perspective on moving from copilots to autonomous, governed workflows.",
      cta: "Read the perspective",
    },
  },

  {
    label: "Company",
    type: "mega",
    sections: [
      {
        title: "Company",
        items: [
          { label: "About NexusIQ", description: "Who we are and what drives us.", icon: "Building2" },
          { label: "Leadership", description: "The team behind the strategy.", icon: "Users" },
          { label: "Careers", description: "Build the future of enterprise AI.", icon: "Briefcase" },
          { label: "Partners", description: "Our technology alliances.", icon: "Handshake" },
          { label: "Contact", description: "Start a conversation.", icon: "Mail" },
        ],
      },
    ],
    featured: {
      tag: "Company",
      title: "Building the future of enterprise AI",
      description: "A team of 500+ practitioners across strategy, engineering, and applied science.",
      cta: "About NexusIQ",
    },
  },
];