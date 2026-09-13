// INDUSTRIES section tree.

export const industryNodes = [
  {
    slug: "automotive", title: "Automotive", blurb: "Connected, autonomous, intelligent mobility.", icon: "Car",
    content: {
      eyebrow: "Industries", heroTitle: "Automotive", heroSubtitle: "Connected, autonomous, intelligent mobility — AI across engineering, manufacturing, and the customer journey.",
      intro: ["NexusIQ helps automotive organizations embed AI across the value chain — from connected vehicles and engineering simulation to manufacturing quality and dealer experience.", "This is sample industry content. Replace it with your real automotive IP and case evidence."],
      capabilities: [
        { icon: "Car", title: "Connected vehicle intelligence", description: "Data platforms and models that turn telematics into product and service insight." },
        { icon: "Eye", title: "Manufacturing quality", description: "Computer vision for defect detection across production lines." },
        { icon: "CircuitBoard", title: "Engineering acceleration", description: "AI-assisted design, simulation, and validation cycles." },
        { icon: "BarChart3", title: "Dealer & customer AI", description: "Personalization and forecasting across the sales and service journey." },
      ],
      benefits: [
        { title: "Higher quality", description: "Vision-based inspection improves defect detection and reduces rework." },
        { title: "Faster engineering", description: "AI-assisted simulation compresses development cycles." },
        { title: "Smarter services", description: "Connected-vehicle data unlocks new revenue and retention." },
      ],
    },
  },
  {
    slug: "manufacturing", title: "Manufacturing", blurb: "Smart factories and predictive operations.", icon: "Factory",
    content: {
      eyebrow: "Industries", heroTitle: "Manufacturing", heroSubtitle: "Smart factories and predictive operations — AI for quality, uptime, and throughput.",
      intro: ["NexusIQ helps manufacturers turn the shop floor into a source of intelligent decision-making — predictive maintenance, vision quality, and operational optimization at scale.", "This is sample industry content. Replace it with your real manufacturing IP and case evidence."],
      capabilities: [
        { icon: "Gauge", title: "Predictive maintenance", description: "Models that predict failures and schedule intervention before downtime." },
        { icon: "Eye", title: "Vision quality control", description: "Defect detection across lines with edge-deployed vision models." },
        { icon: "LineChart", title: "Throughput optimization", description: "Optimization models that balance yield, cycle time, and energy." },
        { icon: "Workflow", title: "Operational orchestration", description: "Workflow automation across planning, scheduling, and supply." },
      ],
      benefits: [
        { title: "More uptime", description: "Predictive maintenance reduces unplanned downtime." },
        { title: "Higher yield", description: "Vision and optimization improve first-pass yield." },
        { title: "Lower cost", description: "Energy and throughput optimization reduce unit cost." },
      ],
    },
  },
  {
    slug: "banking-financial-services", title: "Banking & Financial Services", blurb: "Risk, fraud, and hyper-personalization.", icon: "Landmark",
    content: {
      eyebrow: "Industries", heroTitle: "Banking & Financial Services", heroSubtitle: "Risk, fraud, and hyper-personalization — governed AI for regulated financial services.",
      intro: ["NexusIQ helps banks and insurers deploy AI within the guardrails of regulation — from risk and fraud to advice and operations.", "This is sample industry content. Replace it with your real financial services IP and case evidence."],
      capabilities: [
        { icon: "ShieldCheck", title: "Risk & fraud", description: "Real-time fraud and risk models with explainability for regulators." },
        { icon: "Sparkles", title: "Advice copilots", description: "Grounded copilots that assist advisors and analysts." },
        { icon: "BarChart3", title: "Personalization", description: "Next-best-action models across the customer journey." },
        { icon: "Cog", title: "Operations automation", description: "Intelligent automation for high-volume back-office processes." },
      ],
      benefits: [
        { title: "Reduced losses", description: "Sharper fraud and risk models cut losses without hurting customers." },
        { title: "Advisor productivity", description: "Copilots reduce research and drafting time for advisors." },
        { title: "Compliant by design", description: "Explainability and audit trails satisfy supervisory expectations." },
      ],
    },
  },
  {
    slug: "technology", title: "Technology", blurb: "AI-native products and platform scale.", icon: "Cpu",
    content: {
      eyebrow: "Industries", heroTitle: "Technology", heroSubtitle: "AI-native products and platform scale — for the companies building the future.",
      intro: ["NexusIQ helps technology companies embed AI into their products and scale the platforms that run them.", "This is sample industry content. Replace it with your real technology IP and case evidence."],
      capabilities: [
        { icon: "Boxes", title: "AI-native products", description: "Designing and building AI features into software products." },
        { icon: "Server", title: "Platform scale", description: "Inference and data platforms that scale to millions of users." },
        { icon: "GitBranch", title: "Engineering velocity", description: "DevOps and platform engineering for fast, reliable AI delivery." },
        { icon: "Brain", title: "Applied research", description: "Applied science for proprietary models and capabilities." },
      ],
      benefits: [
        { title: "Differentiated products", description: "AI features that create defensible product value." },
        { title: "Scalable platforms", description: "Foundations that handle growth without rework." },
        { title: "Faster shipping", description: "Platform engineering shortens time-to-market." },
      ],
    },
  },
  {
    slug: "healthcare-life-sciences", title: "Healthcare & Life Sciences", blurb: "Diagnostics, discovery, and care intelligence.", icon: "HeartPulse",
    content: {
      eyebrow: "Industries", heroTitle: "Healthcare & Life Sciences", heroSubtitle: "Diagnostics, discovery, and care intelligence — governed AI for health and science.",
      intro: ["NexusIQ helps health and life-sciences organizations apply AI responsibly — from clinical decision support to drug discovery and operations.", "This is sample industry content. Replace it with your real healthcare IP and case evidence."],
      capabilities: [
        { icon: "HeartPulse", title: "Clinical decision support", description: "Grounded models that assist clinicians with evidence and triage." },
        { icon: "Eye", title: "Diagnostics imaging", description: "Vision models for radiology and pathology workflows." },
        { icon: "Brain", title: "Drug discovery", description: "Applied ML for target identification and molecule screening." },
        { icon: "Cog", title: "Operations & access", description: "Automation and forecasting for care operations and access." },
      ],
      benefits: [
        { title: "Better decisions", description: "Decision support improves diagnostic accuracy and speed." },
        { title: "Faster discovery", description: "ML accelerates research and reduces trial cost." },
        { title: "Improved access", description: "Operational AI improves patient access and throughput." },
      ],
    },
  },
  {
    slug: "retail-consumer", title: "Retail & Consumer", blurb: "Demand forecasting and experience AI.", icon: "ShoppingBag",
    content: {
      eyebrow: "Industries", heroTitle: "Retail & Consumer", heroSubtitle: "Demand forecasting and experience AI — from shelf to checkout to loyalty.",
      intro: ["NexusIQ helps retailers apply AI across demand, supply, and experience — forecasting, personalization, and store operations.", "This is sample industry content. Replace it with your real retail IP and case evidence."],
      capabilities: [
        { icon: "LineChart", title: "Demand forecasting", description: "Granular forecasting that improves availability and reduces waste." },
        { icon: "BarChart3", title: "Personalization", description: "Recommendation and next-best-action models across channels." },
        { icon: "Workflow", title: "Supply orchestration", description: "Agentic workflows for inventory rebalancing and replenishment." },
        { icon: "Eye", title: "Store intelligence", description: "Vision analytics for shelf, traffic, and loss prevention." },
      ],
      benefits: [
        { title: "Higher availability", description: "Better forecasting keeps shelves stocked at lower inventory cost." },
        { title: "Stronger loyalty", description: "Personalization lifts conversion and retention." },
        { title: "Leaner operations", description: "Automation reduces manual effort across the supply chain." },
      ],
    },
  },
  {
    slug: "oil-gas", title: "Oil & Gas", blurb: "Asset intelligence and energy optimization.", icon: "Flame",
    content: {
      eyebrow: "Industries", heroTitle: "Oil & Gas", heroSubtitle: "Asset intelligence and energy optimization — AI for safety, uptime, and emissions.",
      intro: ["NexusIQ helps energy operators apply AI to asset integrity, production optimization, and safety — within demanding operational constraints.", "This is sample industry content. Replace it with your real energy IP and case evidence."],
      capabilities: [
        { icon: "Gauge", title: "Asset integrity", description: "Predictive models for rotating equipment and pipeline integrity." },
        { icon: "LineChart", title: "Production optimization", description: "Optimization models that improve recovery and reduce energy use." },
        { icon: "ShieldCheck", title: "Safety & emissions", description: "Monitoring for hazards, leaks, and emissions compliance." },
        { icon: "Workflow", title: "Field operations", description: "Automation for planning, dispatch, and reporting workflows." },
      ],
      benefits: [
        { title: "More uptime", description: "Predictive integrity reduces unplanned outages." },
        { title: "Lower emissions", description: "Monitoring and optimization cut energy use and leaks." },
        { title: "Safer operations", description: "Continuous hazard monitoring protects people and assets." },
      ],
    },
  },
  {
    slug: "enterprise-services", title: "Enterprise Services", blurb: "Operational AI for service organizations.", icon: "Building2",
    content: {
      eyebrow: "Industries", heroTitle: "Enterprise Services", heroSubtitle: "Operational AI for service organizations — automation and intelligence for BPO and shared services.",
      intro: ["NexusIQ helps service organizations automate knowledge work and improve service quality with governed AI.", "This is sample industry content. Replace it with your real services IP and case evidence."],
      capabilities: [
        { icon: "Workflow", title: "Process automation", description: "Intelligent automation for high-volume service processes." },
        { icon: "Bot", title: "Service copilots", description: "Copilots that assist agents with knowledge and drafting." },
        { icon: "BarChart3", title: "Quality & analytics", description: "Analytics that monitor quality, SLA, and opportunity." },
        { icon: "Plug", title: "Platform integration", description: "Connectors that let AI act across client systems." },
      ],
      benefits: [
        { title: "Lower cost-to-serve", description: "Automation reduces manual effort and unit cost." },
        { title: "Higher quality", description: "Copilots and analytics improve consistency and accuracy." },
        { title: "Faster turnaround", description: "Automation shortens cycle times for clients." },
      ],
    },
  },
  {
    slug: "government-public-sector", title: "Government & Public Sector", blurb: "Mission-grade, secure, responsible AI.", icon: "Scale",
    content: {
      eyebrow: "Industries", heroTitle: "Government & Public Sector", heroSubtitle: "Mission-grade, secure, responsible AI — for agencies serving the public.",
      intro: ["NexusIQ helps public-sector organizations adopt AI responsibly — with sovereign delivery, security, and governance fit for mission-critical use.", "This is sample industry content. Replace it with your real public-sector IP and case evidence."],
      capabilities: [
        { icon: "ShieldCheck", title: "Secure delivery", description: "Sovereign, secure delivery models that respect data residency and clearance." },
        { icon: "FileText", title: "Document & case AI", description: "AI that accelerates case processing and document-heavy workflows." },
        { icon: "BarChart3", title: "Service analytics", description: "Analytics that improve service delivery and resource allocation." },
        { icon: "Lock", title: "Responsible governance", description: "Governance frameworks for transparent, accountable public AI." },
      ],
      benefits: [
        { title: "Faster services", description: "Document and case AI reduce backlogs and wait times." },
        { title: "Accountable AI", description: "Governance ensures transparency and public trust." },
        { title: "Secure by design", description: "Delivery models meet security and residency requirements." },
      ],
    },
  },
];