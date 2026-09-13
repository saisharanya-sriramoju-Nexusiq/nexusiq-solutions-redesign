// SOLUTIONS section tree.

export const solutionNodes = [
  {
    slug: "ai-transformation",
    title: "AI Transformation",
    blurb: "Re-architect the enterprise around intelligence.",
    icon: "Brain",
    content: {
      eyebrow: "Solutions",
      heroTitle: "AI Transformation",
      heroSubtitle: "Re-architect the enterprise around intelligence — strategy, operating model, and execution as one motion.",
      intro: [
        "AI Transformation is the enterprise-wide shift from isolated experiments to a coherent, governed capability that compounds. We help organizations redesign strategy, process, data, and talent around intelligent systems — and execute the shift end to end.",
        "This is sample solution content describing the transformation thesis and approach. Replace it with your real point of view and evidence.",
      ],
      capabilities: [
        { icon: "Compass", title: "Transformation strategy", description: "A North Star and roadmap that connects AI investments to enterprise value." },
        { icon: "Layers", title: "Operating model design", description: "New structures for funding, governing, and operating AI across the organization." },
        { icon: "Network", title: "Platform architecture", description: "A reusable AI platform blueprint that turns one-off builds into a compounding asset." },
        { icon: "Users", title: "Workforce enablement", description: "Role redesign, upskilling, and change management for an AI-native organization." },
      ],
      benefits: [
        { title: "Compounding capability", description: "A platform mindset turns each delivery into reusable assets for the next." },
        { title: "Aligned investment", description: "A portfolio approach balances quick wins with strategic platforms." },
        { title: "Sustainable adoption", description: "Operating-model changes ensure AI becomes how work gets done, not a side project." },
      ],
      process: [
        { title: "Ambition", description: "Align leadership on the target state and the value thesis for transformation." },
        { title: "Blueprint", description: "Design the platform, operating model, and governance that make transformation durable." },
        { title: "Mobilize", description: "Stand up the foundation and deliver flagship proofs that build momentum." },
        { title: "Scale", description: "Expand the platform across functions and embed AI into core operations." },
      ],
    },
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    blurb: "Copilots, RAG, and LLM applications at scale.",
    icon: "Sparkles",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Generative AI",
      heroSubtitle: "Enterprise copilots, RAG knowledge systems, and LLM applications — grounded, governed, and production-grade.",
      intro: [
        "Generative AI reshapes how enterprises create, find, and act on knowledge. We build grounded, governed generative applications that deliver measurable productivity — from copilots that assist experts to RAG systems that surface the right knowledge at the right moment.",
        "This is sample content for the Generative AI solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Bot", title: "Enterprise copilots", description: "Assistants grounded in your data that accelerate expert workflows across functions." },
        { icon: "Search", title: "RAG & knowledge systems", description: "Retrieval architectures that ground generation in your trusted knowledge base." },
        { icon: "Wand2", title: "LLM applications", description: "Custom applications built around frontier models, evaluated and governed for production." },
        { icon: "PenLine", title: "Content & document AI", description: "Generation, summarization, and extraction over enterprise documents at scale." },
      ],
      benefits: [
        { title: "Measurable productivity", description: "Copilots that cut research and drafting time for knowledge workers." },
        { title: "Grounded, trusted answers", description: "RAG keeps generation tethered to your verified knowledge, with citations." },
        { title: "Governed by design", description: "Safety, evaluation, and auditability built into every generative surface." },
      ],
    },
    children: [
      { slug: "enterprise-copilots", title: "Enterprise Copilots", blurb: "Grounded assistants that accelerate expert workflows.", icon: "Bot" },
      { slug: "rag-knowledge-systems", title: "RAG & Knowledge Systems", blurb: "Retrieval architectures that ground generation in trusted knowledge.", icon: "Search" },
      { slug: "llm-applications", title: "LLM Applications", blurb: "Custom applications built around frontier models, governed for production.", icon: "Wand2" },
    ],
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI",
    blurb: "Autonomous agents and multi-agent workflows.",
    icon: "Bot",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Agentic AI",
      heroSubtitle: "Autonomous agents and multi-agent workflows that execute complex, multi-step business processes.",
      intro: [
        "Agentic AI moves from assistance to execution — systems that plan, use tools, and complete multi-step processes with human oversight. We design and operate governed agent systems that take on real work, with the guardrails enterprises require.",
        "This is sample content for the Agentic AI solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Bot", title: "AI agents", description: "Goal-driven agents that plan, use tools, and complete tasks with human oversight." },
        { icon: "Workflow", title: "Multi-agent workflows", description: "Teams of specialist agents that collaborate to execute complex processes end to end." },
        { icon: "Sliders", title: "Human-in-the-loop", description: "Configurable checkpoints where humans approve, redirect, or audit agent actions." },
        { icon: "ShieldCheck", title: "Agent governance", description: "Guardrails, policy controls, and audit trails for autonomous execution." },
      ],
      benefits: [
        { title: "End-to-end automation", description: "Agents handle multi-step processes that defeat simple bots and macros." },
        { title: "Adaptive execution", description: "Agents reason around changes and exceptions instead of failing brittle scripts." },
        { title: "Controlled autonomy", description: "Governance tiers match autonomy to risk for every process." },
      ],
    },
    children: [
      { slug: "ai-agents", title: "AI Agents", blurb: "Goal-driven agents that plan and act with oversight.", icon: "Bot" },
      { slug: "multi-agent-workflows", title: "Multi-Agent Workflows", blurb: "Collaborating specialist agents executing complex processes.", icon: "Workflow" },
    ],
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Automation",
    blurb: "End-to-end orchestration of knowledge work.",
    icon: "Workflow",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Intelligent Automation",
      heroSubtitle: "End-to-end orchestration of knowledge work across every function and system of record.",
      intro: [
        "Intelligent Automation combines AI, process orchestration, and integration to automate the long tail of knowledge work. We design automations that read, reason, and act across your systems — cutting cycle time and freeing people for higher-value work.",
        "This is sample content for the Intelligent Automation solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Workflow", title: "Process orchestration", description: "Workflows that coordinate AI, humans, and systems across end-to-end processes." },
        { icon: "Plug", title: "System integration", description: "Connectors to ERP, CRM, and core systems that let automation take real action." },
        { icon: "Eye", title: "Document understanding", description: "Vision and language models that read documents and extract structured data." },
        { icon: "Repeat", title: "Continuous optimization", description: "Telemetry and analytics that find the next automation opportunities." },
      ],
      benefits: [
        { title: "Shorter cycles", description: "Automating complex knowledge work cuts cycle times dramatically." },
        { title: "Lower unit cost", description: "Process automation reduces manual effort and operational cost." },
        { title: "Higher consistency", description: "Standardized automation improves quality and compliance." },
      ],
    },
  },
  {
    slug: "predictive-ai-ml",
    title: "Predictive AI & Machine Learning",
    blurb: "Forecast, optimize, and decide with confidence.",
    icon: "LineChart",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Predictive AI & Machine Learning",
      heroSubtitle: "Forecast, optimize, and decide with confidence — production ML that drives real decisions.",
      intro: [
        "Predictive AI turns historical data into forward-looking decisions. We build the data foundations, models, and decision services that embed prediction into operational systems — from demand forecasting to risk scoring.",
        "This is sample content for the Predictive AI & ML solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "LineChart", title: "Forecasting", description: "Demand, revenue, and volume forecasting tuned to your operational cadence." },
        { icon: "BarChart3", title: "Optimization", description: "Prescriptive models that recommend the best action, not just the prediction." },
        { icon: "TrendingUp", title: "Risk & scoring", description: "Credit, fraud, churn, and propensity models that drive decisions in real time." },
        { icon: "Server", title: "Decision services", description: "Low-latency model serving embedded into operational systems and APIs." },
      ],
      benefits: [
        { title: "Better decisions", description: "Predictions embedded where decisions happen, not in a separate dashboard." },
        { title: "Operational efficiency", description: "Optimization models reduce waste and improve resource allocation." },
        { title: "Proactive operations", description: "Forecasting shifts teams from reactive to proactive." },
      ],
    },
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    blurb: "Perception systems for the physical world.",
    icon: "Eye",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Computer Vision",
      heroSubtitle: "Perception systems for the physical world — inspection, safety, and spatial intelligence at scale.",
      intro: [
        "Computer Vision turns cameras and sensors into operational intelligence. We build vision systems for manufacturing inspection, safety monitoring, retail analytics, and more — deployed at the edge and in the cloud.",
        "This is sample content for the Computer Vision solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Eye", title: "Defect detection", description: "Vision models that catch defects earlier and more reliably than human inspection." },
        { icon: "ShieldCheck", title: "Safety monitoring", description: "Real-time detection of safety hazards and compliance violations." },
        { icon: "Activity", title: "Operational analytics", description: "Spatial analytics that turn camera feeds into operational metrics." },
        { icon: "CircuitBoard", title: "Edge deployment", description: "Optimized models running on edge hardware for low-latency, resilient operation." },
      ],
      benefits: [
        { title: "Higher quality", description: "Automated inspection improves detection rates and consistency." },
        { title: "Safer operations", description: "Continuous monitoring prevents incidents before they escalate." },
        { title: "New visibility", description: "Camera networks become a source of operational truth." },
      ],
    },
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    blurb: "The data foundation that powers everything.",
    icon: "Database",
    content: {
      eyebrow: "Solutions",
      heroTitle: "Data & Analytics",
      heroSubtitle: "The governed data foundation that powers every intelligent system — one source of truth, at scale.",
      intro: [
        "AI is only as good as the data beneath it. We build the lakehouse, governance, and analytics foundations that give every intelligent system a single, trusted source of truth — and the analytics layers that turn data into decisions.",
        "This is sample content for the Data & Analytics solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Database", title: "Lakehouse foundation", description: "Unified storage and compute for structured and unstructured data at scale." },
        { icon: "Lock", title: "Data governance", description: "Catalog, lineage, and access controls that make data trustworthy and compliant." },
        { icon: "BarChart3", title: "Analytics & BI", description: "Self-service analytics and semantic layers that democratize decisions." },
        { icon: "GitBranch", title: "Data engineering", description: "Reliable pipelines that keep foundational data fresh and governed." },
      ],
      benefits: [
        { title: "One source of truth", description: "A governed foundation eliminates conflicting numbers across teams." },
        { title: "Faster insight", description: "Self-service analytics shorten the path from question to decision." },
        { title: "AI-ready data", description: "A clean foundation accelerates every downstream AI initiative." },
      ],
    },
  },
  {
    slug: "ai-workforce-transformation",
    title: "AI Workforce Transformation",
    blurb: "Reshape roles, skills, and operating models.",
    icon: "Users",
    content: {
      eyebrow: "Solutions",
      heroTitle: "AI Workforce Transformation",
      heroSubtitle: "Reshape roles, skills, and operating models for an AI-native organization.",
      intro: [
        "Adopting AI changes how work is organized. We help enterprises redesign roles, close skill gaps, and build the operating models that let people and AI work together effectively — so adoption sticks.",
        "This is sample content for the AI Workforce Transformation solution. Replace it with your real capabilities and case evidence.",
      ],
      capabilities: [
        { icon: "Users", title: "Role redesign", description: "Redefined roles and workflows that pair people with AI for maximum leverage." },
        { icon: "Gauge", title: "Skill assessment", description: "Capability mapping that quantifies gaps across every role and function." },
        { icon: "GraduationCap", title: "Upskilling programs", description: "Role-based learning programs that build durable AI fluency." },
        { icon: "Building2", title: "Operating model", description: "New structures for funding, governing, and scaling AI adoption." },
      ],
      benefits: [
        { title: "Sustainable adoption", description: "People and process changes ensure AI becomes embedded, not bypassed." },
        { title: "Closed skill gaps", description: "Targeted upskilling builds the capability the transformation requires." },
        { title: "Higher engagement", description: "Clear role evolution turns uncertainty into confidence." },
      ],
    },
  },
];