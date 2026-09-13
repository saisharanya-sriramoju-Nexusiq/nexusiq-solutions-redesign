// PRODUCTS — NexSAA, NexEditor, NexQuRe. Each has a distinct tab set.

export const products = [
  {
    slug: "nexsaa",
    name: "NexSAA",
    tagline: "Skills assessment & analytics platform",
    icon: "Gauge",
    accent: "from-nexus-brand/50 to-nexus-card",
    heroSubtitle: "Quantify capability gaps across every role and function, then close them with targeted programs.",
    description:
      "NexSAA is a skills assessment and analytics platform that measures AI readiness across your workforce — by role, function, and competency — and prescribes the programs that close the gaps.",
    tabs: [
      {
        id: "overview", label: "Overview", kind: "overview",
        paragraphs: [
          "NexSAA gives enterprises a quantified view of AI capability across the organisation. It assesses individuals against role-based competency frameworks, aggregates the results into a capability map, and highlights the highest-leverage gaps to close.",
          "The platform is designed for organisations running large-scale AI transformation programs that need to prove readiness is improving — not just assume it. This is sample product content; replace it with your real product narrative.",
        ],
        highlights: [
          { icon: "Gauge", title: "Capability scoring", description: "Role-based competency scores across the AI stack." },
          { icon: "BarChart3", title: "Gap analytics", description: "Heatmaps that show where capability is thin." },
          { icon: "GraduationCap", title: "Program prescription", description: "Targeted learning recommendations per gap." },
        ],
      },
      {
        id: "capabilities", label: "Capabilities", kind: "capabilities",
        items: [
          { icon: "Gauge", title: "Role-based frameworks", description: "Configurable competency frameworks for every AI role." },
          { icon: "Fingerprint", title: "Adaptive assessments", description: "Adaptive questions that pinpoint true capability." },
          { icon: "BarChart3", title: "Capability heatmaps", description: "Org-wide heatmaps by function, role, and competency." },
          { icon: "TrendingUp", title: "Trend tracking", description: "Longitudinal tracking of capability growth over time." },
          { icon: "Lock", title: "Governed access", description: "Role-based access that protects individual assessments." },
          { icon: "Plug", title: "HRIS integration", description: "Sync with HR systems to map results to the org structure." },
        ],
      },
      {
        id: "workflow", label: "Assessment Workflow", kind: "steps",
        items: [
          { title: "Define", description: "Configure role frameworks and competency targets for your organisation." },
          { title: "Invite", description: "Send adaptive assessments to individuals or cohorts." },
          { title: "Assess", description: "Run timed, adaptive assessments that measure true capability." },
          { title: "Analyse", description: "Generate capability heatmaps and gap reports by function." },
          { title: "Prescribe", description: "Recommend targeted programs to close the highest-leverage gaps." },
          { title: "Track", description: "Re-assess over time to prove capability is compounding." },
        ],
      },
      {
        id: "analytics", label: "Analytics", kind: "analytics",
        stats: [
          { value: "9", label: "Competency domains", note: "Sample" },
          { value: "60+", label: "Role frameworks", note: "Sample" },
          { value: "12k", label: "Assessments per program", note: "Sample" },
          { value: "3x", label: "Faster gap closure", note: "Sample" },
        ],
        text: "NexSAA's analytics layer turns assessment data into a living capability map — with drill-downs by function, role, geography, and tenure, and benchmark comparisons across the cohort.",
      },
      {
        id: "integrations", label: "Integrations", kind: "integrations",
        items: [
          { icon: "Plug", title: "HRIS / HCM", description: "Workday, SuccessFactors, and generic HRIS connectors." },
          { icon: "GraduationCap", title: "LMS", description: "Push prescriptions to your learning management system." },
          { icon: "GitBranch", title: "SSO", description: "SAML/OIDC single sign-on for enterprise access." },
          { icon: "Server", title: "Data export", description: "Export results to your warehouse for custom analytics." },
        ],
      },
      {
        id: "case-studies", label: "Case Studies", kind: "casestudies",
        items: [
          { title: "Sample: Capability baseline for a 12,000-person function", domain: "AI Workforce Transformation", metric: "94% assessed in 6 weeks" },
          { title: "Sample: Closing a GenAI engineering gap", domain: "Corporate AI Training", metric: "Gap closed in 1 quarter" },
        ],
      },
      { id: "demo", label: "Request Demo", kind: "demo" },
    ],
  },
  {
    slug: "nexeditor",
    name: "NexEditor",
    tagline: "Governed generative AI content workspace",
    icon: "PenLine",
    accent: "from-nexus-cyan/20 to-nexus-card",
    heroSubtitle: "A governed workspace for generative content creation — grounded in your brand, policies, and knowledge.",
    description:
      "NexEditor is a governed generative AI workspace for enterprise content teams — drafting, editing, and approving AI-assisted content within a brand- and policy-aware environment.",
    tabs: [
      {
        id: "overview", label: "Overview", kind: "overview",
        paragraphs: [
          "NexEditor brings generative AI into the content workflow safely. It grounds generation in your brand voice, style guides, and source knowledge — and routes drafts through review and approval workflows that keep humans in control.",
          "Built for marketing, communications, and knowledge teams that need to scale content production without sacrificing brand integrity or governance. This is sample product content; replace it with your real product narrative.",
        ],
        highlights: [
          { icon: "PenLine", title: "Brand-grounded drafting", description: "Generation grounded in your brand voice and style." },
          { icon: "ShieldCheck", title: "Policy guardrails", description: "Automatic compliance and brand-safety checks." },
          { icon: "CheckCircle2", title: "Review workflows", description: "Human approval steps before anything publishes." },
        ],
      },
      {
        id: "capabilities", label: "Capabilities", kind: "capabilities",
        items: [
          { icon: "Wand2", title: "Guided drafting", description: "Templated, brand-aware generation for common content types." },
          { icon: "Search", title: "Knowledge grounding", description: "Ground drafts in approved source material with citations." },
          { icon: "ShieldCheck", title: "Brand & policy checks", description: "Automated checks against your brand and compliance rules." },
          { icon: "Workflow", title: "Approval workflows", description: "Configurable review and approval before publishing." },
          { icon: "PenLine", title: "Editorial tooling", description: "Editing, rewriting, and variant generation built in." },
          { icon: "Activity", title: "Audit & analytics", description: "Full audit trail of AI-assisted content and approvals." },
        ],
      },
      {
        id: "use-cases", label: "Use Cases", kind: "useCases",
        items: [
          { icon: "Newspaper", title: "Marketing content", description: "Scale on-brand marketing copy across channels." },
          { icon: "FileText", title: "Comms & policy", description: "Draft and review internal communications and policy." },
          { icon: "BookOpen", title: "Knowledge articles", description: "Generate and maintain knowledge base content." },
          { icon: "Globe", title: "Localization", description: "Generate and adapt content across languages." },
        ],
      },
      {
        id: "integrations", label: "Integrations", kind: "integrations",
        items: [
          { icon: "Plug", title: "CMS connectors", description: "Publish to leading content management systems." },
          { icon: "Database", title: "Knowledge sources", description: "Ground generation in approved enterprise knowledge." },
          { icon: "GitBranch", title: "SSO", description: "Enterprise single sign-on and access control." },
          { icon: "Server", title: "Webhooks", description: "Trigger downstream workflows on approval." },
        ],
      },
      {
        id: "case-studies", label: "Case Studies", kind: "casestudies",
        items: [
          { title: "Sample: Scaling on-brand marketing content", domain: "Generative AI", metric: "3x content throughput" },
          { title: "Sample: Governed comms drafting for a regulated firm", domain: "Generative AI", metric: "−40% drafting time" },
        ],
      },
      { id: "demo", label: "Request Demo", kind: "demo" },
    ],
  },
  {
    slug: "nexqure",
    name: "NexQuRe",
    tagline: "Enterprise query & retrieval intelligence",
    icon: "Search",
    accent: "from-nexus-brand2/30 to-nexus-card",
    heroSubtitle: "Enterprise query and retrieval intelligence — accurate, cited answers grounded in your data.",
    description:
      "NexQuRe is an enterprise query and retrieval platform that gives employees accurate, cited answers grounded in your trusted knowledge — with the governance enterprises require.",
    tabs: [
      {
        id: "overview", label: "Overview", kind: "overview",
        paragraphs: [
          "NexQuRe turns your enterprise knowledge into an accurate, governed question-answering experience. It retrieves from approved sources, synthesises cited answers, and routes queries to the right tool when action is needed.",
          "Built for organisations that need employees to find trusted answers fast — without the hallucinations and governance gaps of consumer tools. This is sample product content; replace it with your real product narrative.",
        ],
        highlights: [
          { icon: "Search", title: "Cited answers", description: "Every answer grounded in sources you can verify." },
          { icon: "Plug", title: "Source connectors", description: "Retrieve from your documents, wikis, and systems." },
          { icon: "ShieldCheck", title: "Access-aware", description: "Answers respect the user's permissions." },
        ],
      },
      {
        id: "capabilities", label: "Capabilities", kind: "capabilities",
        items: [
          { icon: "Search", title: "Hybrid retrieval", description: "Vector and keyword retrieval tuned for enterprise corpora." },
          { icon: "FileText", title: "Cited synthesis", description: "Answers with citations back to the source passage." },
          { icon: "Lock", title: "Access controls", description: "Retrieval respects document-level permissions." },
          { icon: "Plug", title: "Source connectors", description: "Connectors for documents, wikis, and systems of record." },
          { icon: "Bot", title: "Action routing", description: "Route queries to tools and agents when action is needed." },
          { icon: "Activity", title: "Feedback loops", description: "Capture feedback to improve retrieval over time." },
        ],
      },
      {
        id: "use-cases", label: "Use Cases", kind: "useCases",
        items: [
          { icon: "Briefcase", title: "Employee knowledge", description: "Trusted answers for everyday employee questions." },
          { icon: "Headset", title: "Support deflection", description: "Surface answers before a ticket is raised." },
          { icon: "FileText", title: "Policy & compliance", description: "Accurate answers from policy and compliance sources." },
          { icon: "Users", title: "Sales enablement", description: "Fast answers for customer-facing teams." },
        ],
      },
      {
        id: "how-it-works", label: "How It Works", kind: "steps",
        items: [
          { title: "Connect", description: "Connect approved knowledge sources via connectors." },
          { title: "Index", description: "Index content with permissions and metadata preserved." },
          { title: "Retrieve", description: "Hybrid retrieval finds the most relevant passages." },
          { title: "Synthesize", description: "The model synthesises a cited answer from sources." },
          { title: "Govern", description: "Access controls, logging, and feedback keep it trustworthy." },
        ],
      },
      {
        id: "integrations", label: "Integrations", kind: "integrations",
        items: [
          { icon: "Database", title: "Document stores", description: "SharePoint, Drive, and document repositories." },
          { icon: "BookOpen", title: "Wikis & intranets", description: "Confluence, Notion, and internal wikis." },
          { icon: "GitBranch", title: "SSO", description: "Enterprise single sign-on and access control." },
          { icon: "Server", title: "API", description: "Embed query intelligence into your own apps." },
        ],
      },
      {
        id: "case-studies", label: "Case Studies", kind: "casestudies",
        items: [
          { title: "Sample: Trusted employee answers at scale", domain: "Generative AI", metric: "−50% time-to-answer" },
          { title: "Sample: Support deflection for a global service desk", domain: "Intelligent Automation", metric: "−30% ticket volume" },
        ],
      },
      { id: "demo", label: "Request Demo", kind: "demo" },
    ],
  },
];

export const productMap = Object.fromEntries(products.map((p) => [p.slug, p]));