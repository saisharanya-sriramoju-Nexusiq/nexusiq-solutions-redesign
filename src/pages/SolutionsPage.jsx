import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight, Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users } from "lucide-react";
import { motion } from "framer-motion";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

const SOLUTIONS = [
  {
    num: "01",
    title: "AI Transformation",
    icon: Brain,
    href: "/solutions/ai-transformation/",
    description:
      "Connect the decisions, systems and people behind AI adoption. NexusIQ brings five complementary services together to help you turn an opportunity into an operating capability.",
    cta: "Explore AI Transformation",
  },
  {
    num: "02",
    title: "Generative AI",
    icon: Sparkles,
    href: "/solutions/generative-ai/",
    description:
      "Help people find answers, understand documents and create useful content with enterprise copilots, RAG knowledge systems and LLM applications built around your information.",
    cta: "Explore Generative AI",
  },
  {
    num: "03",
    title: "Agentic AI",
    icon: Bot,
    href: "/solutions/agentic-ai/",
    description:
      "Connect AI reasoning with information and tools to support multi-step tasks. Build an agent workflow with a clear objective, defined permissions and accountable human oversight.",
    cta: "Explore Agentic AI",
  },
  {
    num: "04",
    title: "Intelligent Automation",
    icon: Workflow,
    href: "/solutions/intelligent-automation/",
    description:
      "Connect document understanding, email intelligence and voice interfaces to your business processes. Give teams a way to spend less effort interpreting inputs and more effort acting on them.",
    cta: "Explore Intelligent Automation",
  },
  {
    num: "05",
    title: "Predictive AI and Machine Learning",
    icon: LineChart,
    href: "/solutions/predictive-ai-machine-learning/",
    description:
      "Use patterns in your data to support pricing, prioritisation, customer understanding and recommendations. NexusIQ connects machine learning to the decisions your teams make.",
    cta: "Explore Predictive AI and Machine Learning",
  },
  {
    num: "06",
    title: "Computer Vision",
    icon: Eye,
    href: "/solutions/computer-vision/",
    description:
      "Turn field photographs and reference images into equipment information, searchable parts and useful operational inputs. Build visual AI around the conditions in which it will be used.",
    cta: "Explore Computer Vision",
  },
  {
    num: "07",
    title: "Data and Analytics",
    icon: Database,
    href: "/solutions/data-analytics/",
    description:
      "Make information easier to connect, understand and use. NexusIQ brings data engineering, quality improvement and analytics together around the applications and decisions your business depends on.",
    cta: "Explore Data and Analytics",
  },
  {
    num: "08",
    title: "AI Workforce Transformation",
    icon: Users,
    href: "/solutions/ai-workforce-transformation/",
    description:
      "Connect role-based learning, skills assessment and specialist talent to the work ahead. Help your people understand where AI fits and develop the expertise to use it.",
    cta: "Explore AI Workforce Transformation",
  },
];

export default function SolutionsPage() {
  useEffect(() => {
    document.title = "Enterprise AI Solutions | NexusIQ Solutions";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Find answers in enterprise knowledge. Explore solutions with NexusIQ Solutions."
      );
    }
  }, []);

  return (
    <>
      {/* Header */}
      <section className="hero-bg relative overflow-hidden pt-[140px] pb-14 lg:pt-[168px] lg:pb-20">
        <div className="page-container">
          <nav className="mb-8 flex items-center gap-1.5 text-xs text-nexus-muted">
            <Link to="/" className="transition-colors hover:text-nexus-cyan">Home</Link>
            <ChevronRight className="h-3 w-3 text-nexus-muted/60" />
            <span className="text-nexus-subtext">Solutions</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="h-px w-7 bg-nexus-cyan" />
              <span className="data-label !text-nexus-cyan">OUR SOLUTIONS</span>
            </div>
            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              <span className="block text-white">Put AI to work on your</span>
              <span className="headline-gradient block">business priorities.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-nexus-subtext sm:text-xl">
              Find answers in enterprise knowledge. Connect documents to actions. Use data to support decisions. Explore AI solutions around the work you want to improve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="bg-nexus-bg pb-24">
        <div className="page-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {SOLUTIONS.map((s, i) => {
              const IconComponent = s.icon;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-nexus-border bg-nexus-card p-8 transition-all duration-300 hover:border-nexus-cyan/40 hover:bg-nexus-surface/60"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-nexus-border bg-nexus-surface text-nexus-cyan transition-colors group-hover:border-nexus-cyan/40 group-hover:bg-nexus-cyan/10">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-nexus-muted/60 tracking-wider">
                        {s.num}
                      </span>
                    </div>

                    <h2 className="font-heading text-xl font-semibold text-white group-hover:text-nexus-cyan transition-colors sm:text-2xl">
                      {s.title}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-nexus-subtext sm:text-base">
                      {s.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-nexus-border/60">
                    <Link
                      to={s.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-nexus-cyan transition-transform group-hover:translate-x-1"
                    >
                      {s.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection
        badge="Your next step"
        title="Make your next AI move a meaningful one."
        subtitle="Bring your business challenge. Explore the way forward in a free technical consultation."
        buttonText="Discuss Your Priorities"
        buttonHref="/company/contact/"
      />
    </>
  );
}
