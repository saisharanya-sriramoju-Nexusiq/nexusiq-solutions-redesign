// Central navigation configuration for NexusIQ Solutions.
// Every non-Home item opens a premium full-width mega menu.
// Each item carries an `href` so navbar cards, footer links, and
// internal links all resolve to real routes — no dead links.

export const LOGO_URL =
  "https://media.base44.com/images/public/6a7174dcea486fa038959595/b30744faf_image.png";

export const navigation = [
  { label: "Home", type: "link", href: "/" },

  {
    label: "Why NexusIQ",
    type: "mega",
    href: "/why-nexusiq",
    sections: [
      {
        title: "Why NexusIQ",
        items: [
          { label: "Why NexusIQ", description: "The enterprise AI partner of record.", icon: "Sparkles", href: "/why-nexusiq" },
          { label: "Our Approach", description: "Strategy, build, scale — engineered as one.", icon: "Compass", href: "/why-nexusiq/our-approach" },
          { label: "Responsible AI & Governance", description: "Trust, safety, and compliance by design.", icon: "ShieldCheck", href: "/why-nexusiq/responsible-ai-governance" },
          { label: "Technology Ecosystem", description: "A curated stack of frontier platforms.", icon: "Network", href: "/why-nexusiq/technology-ecosystem" },
          { label: "Clients & Partnerships", description: "Outcomes delivered across the Fortune 500.", icon: "Handshake", href: "/why-nexusiq/clients-partnerships" },
        ],
      },
    ],
    featured: {
      tag: "Our Promise",
      title: "Sovereign, analytical, indisputable",
      description: "We turn AI ambition into durable, governed capability — measured by business outcomes.",
      cta: "Discover our approach",
      href: "/why-nexusiq",
    },
  },

  {
    label: "Solutions",
    type: "mega",
    href: "/solutions",
    sections: [
      {
        title: "Strategic Pillars",
        items: [
          { label: "AI Transformation", description: "Re-architect the enterprise around intelligence.", icon: "Brain", href: "/solutions/ai-transformation" },
          { label: "Generative AI", description: "Copilots, RAG, and LLM applications at scale.", icon: "Sparkles", href: "/solutions/generative-ai", children: [
            { label: "Enterprise Copilots", href: "/solutions/generative-ai/enterprise-copilots" },
            { label: "RAG & Knowledge Systems", href: "/solutions/generative-ai/rag-knowledge-systems" },
            { label: "LLM Applications", href: "/solutions/generative-ai/llm-applications" },
          ] },
          { label: "Agentic AI", description: "Autonomous agents and multi-agent workflows.", icon: "Bot", href: "/solutions/agentic-ai", children: [
            { label: "AI Agents", href: "/solutions/agentic-ai/ai-agents" },
            { label: "Multi-Agent Workflows", href: "/solutions/agentic-ai/multi-agent-workflows" },
          ] },
          { label: "Intelligent Automation", description: "End-to-end orchestration of knowledge work.", icon: "Workflow", href: "/solutions/intelligent-automation" },
        ],
      },
      {
        title: "Applied Intelligence",
        items: [
          { label: "Predictive AI & Machine Learning", description: "Forecast, optimize, and decide with confidence.", icon: "LineChart", href: "/solutions/predictive-ai-ml" },
          { label: "Computer Vision", description: "Perception systems for the physical world.", icon: "Eye", href: "/solutions/computer-vision" },
          { label: "Data & Analytics", description: "The data foundation that powers everything.", icon: "Database", href: "/solutions/data-analytics" },
          { label: "AI Workforce Transformation", description: "Reshape roles, skills, and operating models.", icon: "Users", href: "/solutions/ai-workforce-transformation" },
        ],
      },
    ],
    featured: {
      tag: "Featured Solution",
      title: "Enterprise Copilots on your data",
      description: "Grounded, governed copilots that deliver measurable productivity across every function.",
      cta: "Explore Generative AI",
      href: "/solutions/generative-ai",
    },
  },

  {
    label: "Services",
    type: "mega",
    href: "/services",
    sections: [
      {
        title: "Advisory & Delivery",
        items: [
          { label: "AI Consulting", description: "Strategy to execution across the AI lifecycle.", icon: "Compass", href: "/services/ai-consulting", children: [
            { label: "AI Strategy", href: "/services/ai-consulting/ai-strategy" },
            { label: "AI Readiness Assessment", href: "/services/ai-consulting/ai-readiness-assessment" },
            { label: "Use-Case Discovery", href: "/services/ai-consulting/use-case-discovery" },
            { label: "Architecture & Technology Advisory", href: "/services/ai-consulting/architecture-advisory" },
            { label: "AI Governance", href: "/services/ai-consulting/ai-governance" },
          ] },
          { label: "AI Product Development", description: "Production-grade AI products, end to end.", icon: "Boxes", href: "/services/ai-product-development", children: [
            { label: "Generative AI Applications", href: "/services/ai-product-development/generative-ai-applications" },
            { label: "AI Agents", href: "/services/ai-product-development/ai-agents" },
            { label: "ML Applications", href: "/services/ai-product-development/ml-applications" },
            { label: "Enterprise AI Applications", href: "/services/ai-product-development/enterprise-ai-applications" },
            { label: "MLOps / LLMOps", href: "/services/ai-product-development/mlops-llmops" },
          ] },
        ],
      },
      {
        title: "Talent & Enablement",
        items: [
          { label: "AI Talent Deployment", description: "Elite AI engineers, on demand or embedded.", icon: "Users", href: "/services/ai-talent-deployment", children: [
            { label: "AI Engineers", href: "/services/ai-talent-deployment/ai-engineers" },
            { label: "ML Engineers", href: "/services/ai-talent-deployment/ml-engineers" },
            { label: "GenAI Engineers", href: "/services/ai-talent-deployment/genai-engineers" },
            { label: "Data Scientists", href: "/services/ai-talent-deployment/data-scientists" },
            { label: "Data Engineers", href: "/services/ai-talent-deployment/data-engineers" },
            { label: "MLOps Engineers", href: "/services/ai-talent-deployment/mlops-engineers" },
            { label: "Engagement Models", href: "/services/ai-talent-deployment/engagement-models" },
          ] },
          { label: "Corporate AI Training", description: "Organization-wide AI fluency programs.", icon: "GraduationCap", href: "/services/corporate-ai-training", children: [
            { label: "Executive AI Programs", href: "/services/corporate-ai-training/executive-ai-programs" },
            { label: "GenAI Training", href: "/services/corporate-ai-training/genai-training" },
            { label: "AI Engineering Upskilling", href: "/services/corporate-ai-training/ai-engineering-upskilling" },
            { label: "Role-Based AI Programs", href: "/services/corporate-ai-training/role-based-ai-programs" },
            { label: "Enterprise AI Academies", href: "/services/corporate-ai-training/enterprise-ai-academies" },
          ] },
          { label: "Technology Consulting", description: "Cloud, data, and platform modernization.", icon: "Cloud", href: "/services/technology-consulting", children: [
            { label: "Cloud Transformation", href: "/services/technology-consulting/cloud-transformation" },
            { label: "Data Engineering", href: "/services/technology-consulting/data-engineering" },
            { label: "Application Modernisation", href: "/services/technology-consulting/application-modernisation" },
            { label: "DevOps", href: "/services/technology-consulting/devops" },
            { label: "Enterprise Architecture", href: "/services/technology-consulting/enterprise-architecture" },
          ] },
        ],
      },
    ],
    featured: {
      tag: "Engagement Models",
      title: "Individuals to managed AI teams",
      description: "Scale elastically — from a single specialist to a fully managed, outcome-driven AI team.",
      cta: "View engagement models",
      href: "/services/ai-talent-deployment/engagement-models",
    },
  },

  {
    label: "Industries",
    type: "mega",
    href: "/industries",
    sections: [
      {
        title: "Industries",
        items: [
          { label: "Automotive", description: "Connected, autonomous, intelligent mobility.", icon: "Car", href: "/industries/automotive" },
          { label: "Manufacturing", description: "Smart factories and predictive operations.", icon: "Factory", href: "/industries/manufacturing" },
          { label: "Banking & Financial Services", description: "Risk, fraud, and hyper-personalization.", icon: "Landmark", href: "/industries/banking-financial-services" },
          { label: "Technology", description: "AI-native products and platform scale.", icon: "Cpu", href: "/industries/technology" },
          { label: "Healthcare & Life Sciences", description: "Diagnostics, discovery, and care intelligence.", icon: "HeartPulse", href: "/industries/healthcare-life-sciences" },
        ],
      },
      {
        title: "More Sectors",
        items: [
          { label: "Retail & Consumer", description: "Demand forecasting and experience AI.", icon: "ShoppingBag", href: "/industries/retail-consumer" },
          { label: "Oil & Gas", description: "Asset intelligence and energy optimization.", icon: "Flame", href: "/industries/oil-gas" },
          { label: "Enterprise Services", description: "Operational AI for service organizations.", icon: "Building2", href: "/industries/enterprise-services" },
          { label: "Government & Public Sector", description: "Mission-grade, secure, responsible AI.", icon: "Scale", href: "/industries/government-public-sector" },
        ],
      },
    ],
    featured: {
      tag: "By Industry",
      title: "Purpose-built for your sector",
      description: "Domain-specific AI assets, accelerators, and reference architectures for nine industries.",
      cta: "Explore industries",
      href: "/industries",
    },
  },

  {
    label: "Products",
    type: "mega",
    href: "/products",
    sections: [
      {
        title: "NexusIQ Platforms",
        items: [
          { label: "NexSAA", description: "Skills assessment & analytics platform.", icon: "Gauge", isProduct: true, href: "/products/nexsaa" },
          { label: "NexEditor", description: "Governed generative AI content workspace.", icon: "PenLine", isProduct: true, href: "/products/nexeditor" },
          { label: "NexQuRe", description: "Enterprise query & retrieval intelligence.", icon: "Search", isProduct: true, href: "/products/nexqure" },
        ],
      },
    ],
    featured: {
      tag: "Flagship Product",
      title: "NexSAA — Measure your AI readiness",
      description: "Quantify capability gaps across every role and function, then close them with targeted programs.",
      cta: "Request a demo",
      href: "/products/nexsaa",
    },
  },

  {
    label: "Case Studies",
    type: "mega",
    href: "/case-studies",
    sections: [
      {
        title: "Explore Proof",
        items: [
          { label: "All Case Studies", description: "The full library of enterprise transformations.", icon: "Library", href: "/case-studies" },
          { label: "By Functional Domain", description: "Filter by AI capability and service line.", icon: "LayoutGrid", href: "/case-studies/functional/AI%20Consulting" },
          { label: "By Industry", description: "Filter by vertical and sector.", icon: "Building2", href: "/case-studies/industry/Automotive" },
        ],
      },
    ],
    featured: {
      tag: "Proof",
      title: "42% average ROI across engagements",
      description: "Empirical evidence of enterprise transformation across functional domains and industry verticals.",
      cta: "Browse all case studies",
      href: "/case-studies",
    },
  },

  {
    label: "Insights",
    type: "mega",
    href: "/insights",
    sections: [
      {
        title: "Thought Leadership",
        items: [
          { label: "Perspectives", description: "Point-of-view from our practitioners.", icon: "Lightbulb", href: "/insights/perspectives" },
          { label: "Research & Reports", description: "Original research on enterprise AI.", icon: "FileText", href: "/insights/research-reports" },
          { label: "Guides", description: "Practical playbooks for AI leaders.", icon: "BookOpen", href: "/insights/guides" },
          { label: "Webinars", description: "Live and on-demand sessions.", icon: "MonitorPlay", href: "/insights/webinars" },
          { label: "Videos", description: "Explainers and customer stories.", icon: "PlayCircle", href: "/insights/videos" },
          { label: "Blog", description: "Notes from the frontier of applied AI.", icon: "Newspaper", href: "/insights/blog" },
        ],
      },
    ],
    featured: {
      tag: "Latest",
      title: "The agentic enterprise",
      description: "Our newest perspective on moving from copilots to autonomous, governed workflows.",
      cta: "Read the perspective",
      href: "/insights/perspectives/agentic-enterprise",
    },
  },

  {
    label: "Company",
    type: "mega",
    href: "/company/about",
    sections: [
      {
        title: "Company",
        items: [
          { label: "About NexusIQ", description: "Who we are and what drives us.", icon: "Building2", href: "/company/about" },
          { label: "Leadership", description: "The team behind the strategy.", icon: "Users", href: "/company/leadership" },
          { label: "Careers", description: "Build the future of enterprise AI.", icon: "Briefcase", href: "/company/careers" },
          { label: "Partners", description: "Our technology alliances.", icon: "Handshake", href: "/company/partners" },
          { label: "Contact", description: "Start a conversation.", icon: "Mail", href: "/company/contact" },
        ],
      },
    ],
    featured: {
      tag: "Company",
      title: "Building the future of enterprise AI",
      description: "A team of 500+ practitioners across strategy, engineering, and applied science.",
      cta: "About NexusIQ",
      href: "/company/about",
    },
  },
];