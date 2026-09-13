// SERVICES section tree. Variable depth (AI Talent Deployment has nested groups).

export const serviceNodes = [
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    blurb: "Strategy to execution across the AI lifecycle.",
    icon: "Compass",
    content: {
      eyebrow: "Services",
      heroTitle: "AI Consulting",
      heroSubtitle: "Strategy to execution across the AI lifecycle — advisory that ends in shipped, governed systems.",
      intro: [
        "Our AI Consulting practice turns ambition into a concrete plan and a shipped product. We advise on strategy, assess readiness, discover use cases, design architectures, and establish governance — then help you execute.",
        "This is sample content for the AI Consulting service. Replace it with your real service descriptions and engagements.",
      ],
      capabilities: [
        { icon: "Compass", title: "AI strategy", description: "A portfolio approach that balances quick wins with strategic platforms." },
        { icon: "Gauge", title: "Readiness assessment", description: "A structured diagnosis of data, talent, and operating-model readiness." },
        { icon: "Lightbulb", title: "Use-case discovery", description: "Workshops that surface and prioritize high-value AI opportunities." },
        { icon: "ShieldCheck", title: "Governance setup", description: "The policies, roles, and controls that make adoption safe and auditable." },
      ],
      benefits: [
        { title: "Clear roadmap", description: "A prioritized path that aligns investment with enterprise value." },
        { title: "De-risked execution", description: "Architecture and governance decisions made before money is spent." },
        { title: "Faster consensus", description: "Shared frameworks align stakeholders around what to build and why." },
      ],
    },
    children: [
      { slug: "ai-strategy", title: "AI Strategy", blurb: "A portfolio approach aligned to enterprise value.", icon: "Compass" },
      { slug: "ai-readiness-assessment", title: "AI Readiness Assessment", blurb: "A structured diagnosis of data, talent, and operating-model readiness.", icon: "Gauge" },
      { slug: "use-case-discovery", title: "Use-Case Discovery", blurb: "Workshops that surface and prioritize high-value opportunities.", icon: "Lightbulb" },
      { slug: "architecture-advisory", title: "Architecture & Technology Advisory", blurb: "Target architectures and technology decisions before you build.", icon: "Layers" },
      { slug: "ai-governance", title: "AI Governance", blurb: "Policies, roles, and controls that make adoption safe and auditable.", icon: "ShieldCheck" },
    ],
  },
  {
    slug: "ai-product-development",
    title: "AI Product Development",
    blurb: "Production-grade AI products, end to end.",
    icon: "Boxes",
    content: {
      eyebrow: "Services",
      heroTitle: "AI Product Development",
      heroSubtitle: "Production-grade AI products, end to end — from prototype to a governed, operated platform.",
      intro: [
        "Our AI Product Development practice builds the software. We design, engineer, and operate production AI applications — generative, agentic, predictive, and enterprise — with the rigor enterprise software demands.",
        "This is sample content for the AI Product Development service. Replace it with your real delivery capabilities and accelerators.",
      ],
      capabilities: [
        { icon: "Rocket", title: "Product engineering", description: "Full-stack engineering for AI applications, from UX to inference to integration." },
        { icon: "Cog", title: "MLOps / LLMOps", description: "Pipelines, evaluation, serving, and observability for production AI." },
        { icon: "ShieldCheck", title: "Production governance", description: "Guardrails, evaluation, and auditability engineered into the product." },
        { icon: "Server", title: "Platform build-out", description: "Reusable platforms that turn one-off builds into compounding assets." },
      ],
      benefits: [
        { title: "Shipped, not piloted", description: "Products built to run in production, not just demo in a showcase." },
        { title: "Reusable foundations", description: "Platform thinking lowers the cost of every subsequent build." },
        { title: "Operated capability", description: "We can run what we build, with SLAs and continuous improvement." },
      ],
    },
    children: [
      { slug: "generative-ai-applications", title: "Generative AI Applications", blurb: "Copilots, RAG, and LLM apps built for production.", icon: "Sparkles" },
      { slug: "ai-agents", title: "AI Agents", blurb: "Goal-driven agents with governed autonomy.", icon: "Bot" },
      { slug: "ml-applications", title: "ML Applications", blurb: "Predictive and optimization applications embedded in operations.", icon: "LineChart" },
      { slug: "enterprise-ai-applications", title: "Enterprise AI Applications", blurb: "AI woven into core enterprise systems and workflows.", icon: "Building2" },
      { slug: "mlops-llmops", title: "MLOps / LLMOps", blurb: "Pipelines, evaluation, serving, and observability for production AI.", icon: "Cog" },
    ],
  },
  {
    slug: "ai-talent-deployment",
    title: "AI Talent Deployment",
    blurb: "Elite AI engineers, on demand or embedded.",
    icon: "Users",
    content: {
      eyebrow: "Services",
      heroTitle: "AI Talent Deployment",
      heroSubtitle: "Elite AI engineers, on demand or embedded — scale elastically from a single specialist to a managed team.",
      intro: [
        "Sometimes you need capability now. Our AI Talent Deployment practice provides vetted AI, ML, GenAI, data, and MLOps engineers — as individual specialists, team augmentation, dedicated teams, or fully managed AI teams.",
        "This is sample content for the AI Talent Deployment service. Replace it with your real talent models and engagement terms.",
      ],
      capabilities: [
        { icon: "Users", title: "Vetted specialists", description: "Engineers with proven enterprise delivery across the AI stack." },
        { icon: "Boxes", title: "Team augmentation", description: "Specialists embedded into your teams to accelerate delivery." },
        { icon: "Building2", title: "Dedicated teams", description: "Cross-functional pods assembled around your initiative." },
        { icon: "Settings", title: "Managed AI teams", description: "Outcome-driven teams we recruit, operate, and account for." },
      ],
      benefits: [
        { title: "Elastic scale", description: "Scale teams up or down without long hiring cycles." },
        { title: "Instant capability", description: "Specialists who are productive from week one." },
        { title: "Outcome accountability", description: "Managed teams are accountable for results, not just hours." },
      ],
    },
    children: [
      { slug: "ai-engineers", title: "AI Engineers", blurb: "Full-stack AI engineers for application delivery.", icon: "Cpu" },
      { slug: "ml-engineers", title: "ML Engineers", blurb: "Modeling and MLOps specialists for production ML.", icon: "Brain" },
      { slug: "genai-engineers", title: "GenAI Engineers", blurb: "LLM, RAG, and agent engineering specialists.", icon: "Sparkles" },
      { slug: "data-scientists", title: "Data Scientists", blurb: "Modeling and analytics specialists for decision science.", icon: "BarChart3" },
      { slug: "data-engineers", title: "Data Engineers", blurb: "Pipeline and platform engineers for reliable data foundations.", icon: "Database" },
      { slug: "mlops-engineers", title: "MLOps Engineers", blurb: "Serving, observability, and CI/CD for production AI.", icon: "Cog" },
      {
        slug: "engagement-models",
        title: "Engagement Models",
        blurb: "From individual specialists to managed AI teams.",
        icon: "Settings",
        children: [
          { slug: "individual-specialists", title: "Individual Specialists", blurb: "Single vetted experts embedded in your team.", icon: "Users" },
          { slug: "team-augmentation", title: "Team Augmentation", blurb: "A cluster of specialists accelerating your delivery.", icon: "Boxes" },
          { slug: "dedicated-ai-teams", title: "Dedicated AI Teams", blurb: "Cross-functional pods built around your initiative.", icon: "Building2" },
          { slug: "managed-ai-teams", title: "Managed AI Teams", blurb: "Outcome-driven teams we recruit, operate, and account for.", icon: "Settings" },
        ],
      },
    ],
  },
  {
    slug: "corporate-ai-training",
    title: "Corporate AI Training",
    blurb: "Organization-wide AI fluency programs.",
    icon: "GraduationCap",
    content: {
      eyebrow: "Services",
      heroTitle: "Corporate AI Training",
      heroSubtitle: "Organization-wide AI fluency — from executive programs to enterprise AI academies.",
      intro: [
        "Adoption depends on capability. Our Corporate AI Training practice builds durable AI fluency across every level — executives, engineers, and entire functions — through role-based programs and enterprise academies.",
        "This is sample content for the Corporate AI Training service. Replace it with your real curricula and delivery models.",
      ],
      capabilities: [
        { icon: "Briefcase", title: "Executive programs", description: "Strategy and governance fluency for senior leadership." },
        { icon: "Sparkles", title: "GenAI training", description: "Hands-on fluency with generative AI tools and methods." },
        { icon: "Cpu", title: "Engineering upskilling", description: "Deep technical upskilling for AI, ML, and platform engineers." },
        { icon: "Building2", title: "Enterprise academies", description: "Enduring internal academies that sustain capability over time." },
      ],
      benefits: [
        { title: "Durable fluency", description: "Programs designed to build lasting capability, not one-off training." },
        { title: "Role relevance", description: "Curricula tailored to each role's real workflow." },
        { title: "Measurable progress", description: "Assessments that track capability growth over time." },
      ],
    },
    children: [
      { slug: "executive-ai-programs", title: "Executive AI Programs", blurb: "Strategy and governance fluency for leadership.", icon: "Briefcase" },
      { slug: "genai-training", title: "GenAI Training", blurb: "Hands-on fluency with generative AI tools and methods.", icon: "Sparkles" },
      { slug: "ai-engineering-upskilling", title: "AI Engineering Upskilling", blurb: "Deep technical upskilling for engineers.", icon: "Cpu" },
      { slug: "role-based-ai-programs", title: "Role-Based AI Programs", blurb: "Curricula tailored to each role's workflow.", icon: "Users" },
      { slug: "enterprise-ai-academies", title: "Enterprise AI Academies", blurb: "Enduring internal academies that sustain capability.", icon: "Building2" },
    ],
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    blurb: "Cloud, data, and platform modernization.",
    icon: "Cloud",
    content: {
      eyebrow: "Services",
      heroTitle: "Technology Consulting",
      heroSubtitle: "Cloud, data, and platform modernization — the foundations every AI program depends on.",
      intro: [
        "AI runs on modern foundations. Our Technology Consulting practice modernizes cloud, data, applications, and DevOps so your AI initiatives sit on solid ground.",
        "This is sample content for the Technology Consulting service. Replace it with your real capabilities and engagements.",
      ],
      capabilities: [
        { icon: "Cloud", title: "Cloud transformation", description: "Migration, architecture, and FinOps for AI-ready cloud platforms." },
        { icon: "Database", title: "Data engineering", description: "Lakehouse, pipelines, and governance for trustworthy data." },
        { icon: "GitBranch", title: "Application modernization", description: "Replatforming and rearchitecting legacy systems for AI integration." },
        { icon: "Cog", title: "DevOps", description: "CI/CD, platform engineering, and reliability for AI workloads." },
      ],
      benefits: [
        { title: "AI-ready foundations", description: "Modernized cloud and data platforms accelerate every AI initiative." },
        { title: "Lower run cost", description: "FinOps and modernization reduce the cost of running workloads." },
        { title: "Faster delivery", description: "DevOps and platform engineering speed up every team." },
      ],
    },
    children: [
      { slug: "cloud-transformation", title: "Cloud Transformation", blurb: "Migration, architecture, and FinOps for AI-ready cloud.", icon: "Cloud" },
      { slug: "data-engineering", title: "Data Engineering", blurb: "Lakehouse, pipelines, and governance for trustworthy data.", icon: "Database" },
      { slug: "application-modernisation", title: "Application Modernisation", blurb: "Replatforming legacy systems for AI integration.", icon: "GitBranch" },
      { slug: "devops", title: "DevOps", blurb: "CI/CD, platform engineering, and reliability for AI workloads.", icon: "Cog" },
      { slug: "enterprise-architecture", title: "Enterprise Architecture", blurb: "Target architectures that connect AI to core systems.", icon: "Layers" },
    ],
  },
];