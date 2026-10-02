import { useState, useEffect } from "react";
import { useParams, Link, Navigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Send, CheckCircle2, Globe2 } from "lucide-react";
import { company } from "@/data/content/company";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

export default function CompanyPage() {
  const params = useParams();
  const page = params.page || "about";
  const data = company[page];

  useEffect(() => {
    if (data?.seoTitle) {
      document.title = data.seoTitle;
    }
    if (data?.metaDescription) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", data.metaDescription);
      }
    }
  }, [data]);

  if (!data) {
    return <Navigate to="/company/about" replace />;
  }

  return (
    <>
      <PageHero
        eyebrow={data.eyebrow}
        title={data.heroTitle}
        subtitle={data.heroSubtitle}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Company", href: "/company/about" },
          { label: page.charAt(0).toUpperCase() + page.slice(1) },
        ]}
      />

      {page === "about" && <AboutSection data={data} />}
      {page === "leadership" && <LeadershipSection data={data} />}
      {page === "careers" && <CareersSection data={data} />}
      {page === "partners" && <PartnersSection data={data} />}
      {page === "contact" && <ContactSection data={data} />}

      <CTASection
        title={data.cta?.title || "Make your next AI move a meaningful one."}
        subtitle={data.cta?.description || "Bring your business challenge. Explore the way forward in a free technical consultation."}
        buttonText={data.cta?.buttonText || "Discuss Your Priorities"}
        buttonHref={data.cta?.buttonHref || "/company/contact"}
      />
    </>
  );
}

// Venn layout (xl+): 1000x790 canvas, 470px circles. Below xl the circles become stacked cards.
const VENN_ITEMS = [
  { rgb: "34, 145, 226", accent: "text-[#5AB4F2]", position: "xl:left-[265px] xl:top-0 xl:z-30" },
  { rgb: "0, 174, 239", accent: "text-[#00AEEF]", position: "xl:left-[50px] xl:top-[320px] xl:z-20" },
  { rgb: "31, 202, 227", accent: "text-nexus-cyan", position: "xl:left-[480px] xl:top-[320px] xl:z-10" },
];

// Dots sitting on the dashed orbit ring (centre 500,448 / radius 430)
const VENN_DOTS = [
  { left: 196, top: 144, size: 12, rgb: "34, 145, 226" },
  { left: 804, top: 144, size: 8, rgb: "31, 202, 227" },
  { left: 285, top: 820, size: 10, rgb: "0, 174, 239" },
  { left: 715, top: 820, size: 12, rgb: "31, 202, 227" },
];

function VennTitle({ title, highlight, accent }) {
  const idx = highlight ? title.lastIndexOf(highlight) : -1;
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <span className={accent}>{highlight}</span>
      {title.slice(idx + highlight.length)}
    </>
  );
}

function AboutSection({ data }) {
  return (
    <SectionShell bg="bg-nexus-bg">
      <div className="relative grid gap-5 md:grid-cols-3 xl:mx-auto xl:mb-24 xl:block xl:h-[790px] xl:w-[1000px]">
        {/* Decorative orbit, inner rings and glow (xl only) */}
        <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
          <div className="absolute left-[200px] top-[150px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(34,145,226,0.14)_0%,rgba(0,174,239,0.08)_45%,transparent_70%)] blur-2xl" />
          <div className="absolute left-[70px] top-[18px] h-[860px] w-[860px] rounded-full border border-dashed border-white/10" />
          <div className="absolute left-[340px] top-[288px] h-[320px] w-[320px] rounded-full border border-white/[0.06]" />
          <div className="absolute left-[400px] top-[348px] h-[200px] w-[200px] rounded-full border border-white/[0.05]" />
          {VENN_DOTS.map((d, i) => (
            <span
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                background: `rgb(${d.rgb})`,
                boxShadow: `0 0 14px rgba(${d.rgb}, 0.8)`,
              }}
            />
          ))}
        </div>

        {data.sections.map((sec, i) => {
          const item = VENN_ITEMS[i % VENN_ITEMS.length];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
              className={`relative flex flex-col items-center rounded-3xl p-6 text-center backdrop-blur-md sm:p-8 xl:absolute xl:h-[470px] xl:w-[470px] xl:justify-center xl:rounded-full xl:px-[70px] xl:py-12 ${item.position}`}
              style={{
                background: `radial-gradient(circle at 50% 18%, rgba(${item.rgb}, 0.2) 0%, rgba(8, 20, 52, 0.72) 62%)`,
                border: `1px solid rgba(${item.rgb}, 0.45)`,
                boxShadow: `0 0 60px -10px rgba(${item.rgb}, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 40px rgba(${item.rgb}, 0.08)`,
              }}
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-heading text-xl font-bold ${item.accent}`}
                style={{
                  background: `rgba(${item.rgb}, 0.12)`,
                  border: `1px solid rgba(${item.rgb}, 0.4)`,
                  boxShadow: `0 0 20px rgba(${item.rgb}, 0.25)`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-white text-balance sm:text-xl xl:text-2xl">
                <VennTitle title={sec.title} highlight={sec.highlight} accent={item.accent} />
              </h2>
              <span className="mt-3 h-0.5 w-10 rounded-full" style={{ background: `rgb(${item.rgb})` }} />
              <div className="mt-4 space-y-3 text-left">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs leading-relaxed text-nexus-subtext sm:text-sm">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}

function LeadershipSection({ data }) {
  return (
    <SectionShell bg="bg-nexus-bg">
      <div className="max-w-3xl rounded-2xl border border-nexus-border bg-nexus-card/80 p-8 sm:p-10">
        <h2 className="font-heading text-xl font-semibold text-white sm:text-2xl">{data.content.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-nexus-subtext sm:text-lg">
          {data.content.description}
        </p>
        <div className="mt-8">
          <Link
            to={data.content.ctaHref}
            className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium"
          >
            {data.content.ctaText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionShell>
  );
}

function CareersSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg" kicker="Openings" title={data.emptyNotice.title}>
        <div className="rounded-2xl border border-nexus-border bg-nexus-card/60 p-8 max-w-3xl">
          <h3 className="font-heading text-lg font-medium text-white">{data.emptyNotice.subtitle}</h3>
          <p className="mt-3 text-base text-nexus-subtext">{data.emptyNotice.message}</p>
        </div>
      </SectionShell>

      <SectionShell bg="bg-nexus-surface" kicker="Opportunities" title={data.submission.title}>
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.submission.description}</p>
          <div className="mt-8">
            <Link
              to={data.submission.buttonHref}
              className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium"
            >
              {data.submission.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-3 text-xs text-nexus-muted">{data.submission.supportingText}</p>
        </div>
      </SectionShell>
    </>
  );
}

function PartnersSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg" kicker="Collaboration" title="Areas of partnership">
        <div className="grid gap-6 md:grid-cols-3">
          {data.collaborations.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
              className="rounded-2xl border border-nexus-border bg-nexus-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <PageIcon name={c.icon} className="h-5 w-5 text-nexus-cyan" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-nexus-subtext">{c.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      <SectionShell bg="bg-nexus-surface" kicker="Connect" title={data.cta.title}>
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.cta.description}</p>
          <div className="mt-8">
            <Link
              to={data.cta.buttonHref}
              className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium"
            >
              {data.cta.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function ContactSection({ data }) {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service");
  const productParam = searchParams.get("product");
  const enquiryParam = searchParams.get("enquiry");

  // Determine initial selection based on URL params
  const getInitialTopic = () => {
    if (serviceParam === "ai-consulting") return "AI and ML Consulting";
    if (serviceParam === "corporate-training") return "Corporate Training";
    if (serviceParam === "ai-talent-deployment") return "AI Talent Deployment";
    if (serviceParam === "product-development") return "Product Development";
    if (serviceParam === "technology-consulting") return "Technology Consulting";
    if (productParam === "nexsaa") return "NexSAA Demo";
    if (productParam === "nexeditor") return "NexEditor Demo";
    if (productParam === "flowgenai") return "FlowGenAI MVP Demo";
    if (enquiryParam === "careers") return "Careers";
    if (enquiryParam === "partnership") return "Partnership";
    return "AI and ML Consulting";
  };

  const [topic, setTopic] = useState(getInitialTopic);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    country: "",
    phone: "",
    participants: "",
    trainingTopic: "",
    cvLink: "",
    goal: ""
  });

  useEffect(() => {
    setTopic(getInitialTopic());
  }, [serviceParam, productParam, enquiryParam]);

  const isTraining = topic === "Corporate Training";
  const isCareers = topic === "Careers";
  const isProductDemo = topic === "NexSAA Demo" || topic === "NexEditor Demo" || topic === "FlowGenAI MVP Demo";
  const isPartnership = topic === "Partnership";

  const getButtonText = () => {
    if (isTraining) return "Request My Custom Training Structure";
    if (isProductDemo) return "Request My Product Demo";
    if (isCareers) return "Submit My Profile";
    if (isPartnership) return "Send Partnership Enquiry";
    return "Request My Free Consultation";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 600);
  };

  return (
    <SectionShell bg="bg-nexus-bg">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Form */}
        <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6 sm:p-8">
          <div className="data-label mb-2">Let&apos;s talk</div>
          <h2 className="font-heading text-xl font-semibold text-white sm:text-2xl mb-6">
            Give your next step a clear direction.
          </h2>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center space-y-4"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-nexus-cyan" />
              <h3 className="font-heading text-xl font-semibold text-white">Your enquiry has been saved.</h3>
              <p className="text-nexus-subtext max-w-md mx-auto text-sm leading-relaxed">
                Thank you for sharing your requirements. Your details are ready for the NexusIQ team to review.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFormData({
                    name: "",
                    email: "",
                    org: "",
                    country: "",
                    phone: "",
                    participants: "",
                    trainingTopic: "",
                    cvLink: "",
                    goal: ""
                  });
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-nexus-cyan/40 bg-nexus-cyan/10 px-6 py-2.5 text-sm font-medium text-nexus-cyan hover:bg-nexus-cyan/20"
              >
                Send another enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                  What would you like to discuss? *
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white focus:border-nexus-cyan/50 focus:outline-none"
                >
                  {data.formOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-nexus-card text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                    Full name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                    {isCareers ? "Email *" : "Work email *"}
                  </label>
                  <input
                    required
                    type="email"
                    placeholder={isCareers ? "you@email.com" : "you@company.com"}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                    {isCareers ? "Area of expertise / role interest *" : "Company or organisation *"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={isCareers ? "e.g. AI Engineering, ML, Data" : "Company name"}
                    value={formData.org}
                    onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                    className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                    Country or region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. India, United States, UAE"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                  Phone number (optional)
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                />
              </div>

              {/* Training fields */}
              {isTraining && (
                <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-nexus-cyan/20 bg-nexus-cyan/5 p-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-cyan">
                      Number of participants
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 30, 60, 200"
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                      className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-2.5 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-cyan">
                      Training topic
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Generative AI, MLOps, PySpark"
                      value={formData.trainingTopic}
                      onChange={(e) => setFormData({ ...formData, trainingTopic: e.target.value })}
                      className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-2.5 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Careers field */}
              {isCareers && (
                <div className="rounded-xl border border-nexus-cyan/20 bg-nexus-cyan/5 p-4">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-cyan">
                    CV or portfolio link
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/... or portfolio URL"
                    value={formData.cvLink}
                    onChange={(e) => setFormData({ ...formData, cvLink: e.target.value })}
                    className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-2.5 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexus-muted">
                  {isCareers ? "Tell us about your experience *" : "What would you like to achieve? *"}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  placeholder={
                    isTraining
                      ? "Topics, roles, experience levels and your preferred timeframe…"
                      : isCareers
                      ? "Share your background, recent projects and the type of role you are seeking…"
                      : "Briefly describe your goal, current challenge and any important timeline…"
                  }
                  className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-aurora group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium disabled:opacity-50 sm:w-auto"
                >
                  {status === "submitting" ? "Saving your enquiry…" : getButtonText()}
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                {topic === "FlowGenAI MVP Demo" && (
                  <p className="mt-2 text-xs text-nexus-muted">
                    FlowGenAI is an MVP in development. Demo covers currently supported workflows.
                  </p>
                )}
              </div>

              <p className="text-xs text-nexus-muted leading-relaxed pt-2 border-t border-nexus-border/40">
                We store the information you provide to respond to your enquiry. Please do not include passwords or confidential business data. Read the enquiry privacy notice.
              </p>
            </form>
          )}
        </div>

        {/* Informational sidebar from document */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
            <div className="flex items-center gap-2 text-nexus-cyan mb-3">
              <Globe2 className="h-5 w-5" />
              <div className="text-xs font-semibold uppercase tracking-wider">Markets and audiences</div>
            </div>
            <div className="text-base font-medium text-white">{data.marketFocus.regions}</div>
            <p className="mt-2 text-sm text-nexus-subtext">{data.marketFocus.audience}</p>
          </div>

          <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-nexus-muted">What is included?</div>
            {isTraining ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-white">Customised Course Structure</h4>
                <p className="text-xs text-nexus-subtext leading-relaxed">
                  Your consultation and customised course structure are free. Training delivery is a separately scoped engagement.
                </p>
              </div>
            ) : isProductDemo ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-white">Technical Product Demo</h4>
                <p className="text-xs text-nexus-subtext leading-relaxed">
                  A discussion of your product requirements and a demonstration of relevant capabilities.
                </p>
              </div>
            ) : isCareers ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-white">Talent Profile Review</h4>
                <p className="text-xs text-nexus-subtext leading-relaxed">
                  Our team will review your profile and contact you if a matching opportunity is open.
                </p>
              </div>
            ) : isPartnership ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-white">Collaboration Discussion</h4>
                <p className="text-xs text-nexus-subtext leading-relaxed">
                  An initial discussion of mutual value, complementary expertise and partnership scope.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-white">Free Technical Consultation</h4>
                <p className="text-xs text-nexus-subtext leading-relaxed">
                  An initial requirements discussion and recommendation. Formal assessments, prototypes and project deliverables are scoped and priced separately.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}