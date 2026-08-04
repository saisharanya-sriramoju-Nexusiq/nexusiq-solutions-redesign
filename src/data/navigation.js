// Central navigation configuration for NexusIQ Solutions.
// Each mega-menu item describes columns of pillars + workstreams and an optional featured card.

export const LOGO_URL =
  "https://media.base44.com/images/public/user_6a707b6cd5acc68b7ed19e94/fa186b967_Screenshot2026-07-29143821.png";

export const navigation = [
  {
    label: "Home",
    type: "link",
    href: "/",
  },
  {
    label: "Why NexusIQ",
    type: "dropdown",
    sections: [
      {
        title: "Why NexusIQ",
        items: [
          { label: "Why NexusIQ", description: "The enterprise AI partner of record.", icon: "Sparkles", href: "#" },
          { label: "Our Approach", description: "Strategy, build, scale — engineered as one.", icon: "Compass", href: "#" },
          { label: "Responsible AI & Governance", description: "Trust, safety, and compliance by design.", icon: "ShieldCheck", href: "#" },
          { label: "Technology Ecosystem", description: "A curated stack of frontier platforms.", icon: "Network", href: "#" },
          { label: "Clients & Partnerships", description: "Outcomes delivered across the Fortune 500.", icon: "Handshake", href: "#" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    type: "mega",
    sections: [
      {
        title: "Strategic Pillars",
        items: [
          { label: "AI Transformation", description: "Re-architect the enterprise around intelligence.", icon: "Brain", href: "#" },
          { label: "Generative AI", description: "Copilots, RAG, and LLM applications at scale.", icon: "Sparkles", href: "#", children: ["Enterprise Copilots", "RAG & Knowledge Systems", "LLM Applications"] },
          { label: "Agentic AI", description: "Autonomous agents and multi-agent workflows.", icon: "Bot", href: "#", children: ["AI Agents", "Multi-Agent Workflows"] },
          { label: "Intelligent Automation", description: "End-to-end orchestration of knowledge work.", icon: "Workflow", href: "#" },
        ],
      },
      {
        title: "Applied Intelligence",
        items: [
          { label: "Predictive AI & Machine Learning", description: "Forecast, optimize, and decide with confidence.", icon: "LineChart", href: "#" },
          { label: "Computer Vision", description: "Perception systems for the physical world.", icon: "Eye", href: "#" },
          { label: "Data & Analytics", description: "The data foundation that powers everything.", icon: "Database", href: "#" },
          { label: "AI Workforce Transformation", description: "Reshape roles, skills, and operating models.", icon: "Users", href: "#" },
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
          { label: "AI Consulting", description: "Strategy to execution across the AI lifecycle.", icon: "Compass", href: "#", children: ["AI Strategy", "AI Readiness Assessment", "Use-Case Discovery", "Architecture & Technology Advisory", "AI Governance"] },
          { label: "AI Product Development", description: "Production-grade AI products, end to end.", icon: "Boxes", href: "#", children: ["Generative AI Applications", "AI Agents", "ML Applications", "Enterprise AI Applications", "MLOps / LLMOps"] },
        ],
      },
      {
        title: "Talent & Enablement",
        items: [
          { label: "AI Talent Deployment", description: "Elite AI engineers, on demand or embedded.", icon: "Users", href: "#", children: ["AI Engineers", "ML Engineers", "GenAI Engineers", "Data Scientists", "Data Engineers", "MLOps Engineers"] },
          { label: "Corporate AI Training", description: "Organization-wide AI fluency programs.", icon: "GraduationCap", href: "#", children: ["Executive AI Programs", "GenAI Training", "AI Engineering Upskilling", "Role-Based AI Programs", "Enterprise AI Academies"] },
          { label: "Technology Consulting", description: "Cloud, data, and platform modernization.", icon: "Cloud", href: "#", children: ["Cloud Transformation", "Data Engineering", "Application Modernisation", "DevOps", "Enterprise Architecture"] },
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
          { label: "Automotive", description: "Connected, autonomous, intelligent mobility.", icon: "Car", href: "#" },
          { label: "Manufacturing", description: "Smart factories and predictive operations.", icon: "Factory", href: "#" },
          { label: "Banking & Financial Services", description: "Risk, fraud, and hyper-personalization.", icon: "Landmark", href: "#" },
          { label: "Technology", description: "AI-native products and platform scale.", icon: "Cpu", href: "#" },
          { label: "Healthcare & Life Sciences", description: "Diagnostics, discovery, and care intelligence.", icon: "HeartPulse", href: "#" },
        ],
      },
      {
        title: "More Sectors",
        items: [
          { label: "Retail & Consumer", description: "Demand forecasting and experience AI.", icon: "ShoppingBag", href: "#" },
          { label: "Oil & Gas", description: "Asset intelligence and energy optimization.", icon: "Flame", href: "#" },
          { label: "Enterprise Services", description: "Operational AI for service organizations.", icon: "Building2", href: "#" },
          { label: "Government & Public Sector", description: "Mission-grade, secure, responsible AI.", icon: "Scale", href: "#" },
        ],
      },
    ],
  },
  {
    label: "Products",
    type: "mega",
    sections: [
      {
        title: "NexusIQ Platforms",
        items: [
          { label: "NexSAA", description: "Skills assessment & analytics platform.", icon: "Gauge", href: "#", children: ["Overview", "Capabilities", "Assessment Workflow", "Analytics", "Integrations", "Case Studies", "Request Demo"] },
          { label: "NexEditor", description: "Governed generative AI content workspace.", icon: "PenLine", href: "#", children: ["Overview", "Capabilities", "Use Cases", "Integrations", "Case Studies", "Request Demo"] },
          { label: "NexQuRe", description: "Enterprise query & retrieval intelligence.", icon: "Search", href: "#", children: ["Overview", "Capabilities", "Use Cases", "How It Works", "Integrations", "Case Studies", "Request Demo"] },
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
        title: "By Functional Domain",
        items: [
          { label: "AI Consulting", description: "", icon: "Compass", href: "#" },
          { label: "Generative AI", description: "", icon: "Sparkles", href: "#" },
          { label: "Agentic AI", description: "", icon: "Bot", href: "#" },
          { label: "AI Product Development", description: "", icon: "Boxes", href: "#" },
          { label: "Machine Learning & Predictive AI", description: "", icon: "LineChart", href: "#" },
          { label: "Computer Vision", description: "", icon: "Eye", href: "#" },
        ],
      },
      {
        title: "More Domains & Verticals",
        items: [
          { label: "Data & Analytics", description: "", icon: "Database", href: "#" },
          { label: "Intelligent Automation", description: "", icon: "Workflow", href: "#" },
          { label: "AI Talent Deployment", description: "", icon: "Users", href: "#" },
          { label: "Corporate AI Training", description: "", icon: "GraduationCap", href: "#" },
          { label: "Skills & Assessment", description: "", icon: "Gauge", href: "#" },
          { label: "Cloud & Technology Transformation", description: "", icon: "Cloud", href: "#" },
        ],
      },
    ],
    featured: {
      tag: "Proof",
      title: "42% average ROI across engagements",
      description: "Explore enterprise transformations by functional domain and industry vertical.",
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
          { label: "Perspectives", description: "Point-of-view from our practitioners.", icon: "Lightbulb", href: "#" },
          { label: "Research & Reports", description: "Original research on enterprise AI.", icon: "FileText", href: "#" },
          { label: "Guides", description: "Practical playbooks for AI leaders.", icon: "BookOpen", href: "#" },
          { label: "Webinars", description: "Live and on-demand sessions.", icon: "MonitorPlay", href: "#" },
          { label: "Videos", description: "Explainers and customer stories.", icon: "PlayCircle", href: "#" },
          { label: "Blog", description: "Notes from the frontier of applied AI.", icon: "Newspaper", href: "#" },
        ],
      },
    ],
  },
  {
    label: "Company",
    type: "dropdown",
    sections: [
      {
        title: "Company",
        items: [
          { label: "About NexusIQ", description: "Who we are and what drives us.", icon: "Building2", href: "#" },
          { label: "Leadership", description: "The team behind the strategy.", icon: "Users", href: "#" },
          { label: "Careers", description: "Build the future of enterprise AI.", icon: "Briefcase", href: "#" },
          { label: "Partners", description: "Our technology alliances.", icon: "Handshake", href: "#" },
          { label: "Contact", description: "Start a conversation.", icon: "Mail", href: "#" },
        ],
      },
    ],
  },
];