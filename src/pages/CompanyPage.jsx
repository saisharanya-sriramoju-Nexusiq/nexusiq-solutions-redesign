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
// `c` is a theme-token HSL variable, so every circle colour comes from the palette.
const VENN_ITEMS = [
  { c: "--nx-accent", accent: "text-nx-accent", position: "xl:left-[265px] xl:top-0 xl:z-30" },
  { c: "--nx-accent-hover", accent: "text-nx-accent-hover", position: "xl:left-[50px] xl:top-[320px] xl:z-20" },
  { c: "--nx-accent", accent: "text-nx-accent", position: "xl:left-[480px] xl:top-[320px] xl:z-10" },
];

// Dots sitting on the dashed orbit ring (centre 500,448 / radius 430)
const VENN_DOTS = [
  { left: 196, top: 144, size: 12, c: "--nx-accent" },
  { left: 804, top: 144, size: 8, c: "--nx-accent-hover" },
  { left: 285, top: 820, size: 10, c: "--nx-accent" },
  { left: 715, top: 820, size: 12, c: "--nx-accent-hover" },
];
const tone = (c, a) => `rgb(var(${c}) / ${a})`;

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
    <SectionShell bg="bg-nx-base">
      <div className="relative grid gap-5 md:grid-cols-3 xl:mx-auto xl:mb-24 xl:block xl:h-[790px] xl:w-[1000px]">
        {/* Decorative orbit, inner rings and glow (xl only) */}
        <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
          <div className="absolute left-[200px] top-[150px] h-[600px] w-[600px] rounded-full bg-nx-accent/10 blur-3xl" />
          <div className="absolute left-[70px] top-[18px] h-[860px] w-[860px] rounded-full border border-dashed border-nx-accent/20" />
          <div className="absolute left-[340px] top-[288px] h-[320px] w-[320px] rounded-full border border-nx-accent/10" />
          <div className="absolute left-[400px] top-[348px] h-[200px] w-[200px] rounded-full border border-nx-accent/10" />
          {VENN_DOTS.map((d, i) => (
            <span
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                background: tone(d.c, 1),
                boxShadow: `0 0 14px ${tone(d.c, 0.8)}`,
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
              className={`relative flex flex-col items-center rounded-3xl p-6 text-center sm:p-8 xl:absolute xl:h-[470px] xl:w-[470px] xl:justify-center xl:rounded-full xl:px-[70px] xl:py-12 ${item.position}`}
              style={{
                background: `radial-gradient(circle at 50% 18%, ${tone(item.c, 0.18)} 0%, rgb(var(--nx-surface) / 0.92) 62%)`,
                border: `1px solid ${tone(item.c, 0.4)}`,
                boxShadow: `0 0 60px -10px ${tone(item.c, 0.3)}, inset 0 0 40px ${tone(item.c, 0.06)}`,
              }}
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-heading text-xl font-bold ${item.accent}`}
                style={{
                  background: tone(item.c, 0.12),
                  border: `1px solid ${tone(item.c, 0.4)}`,
                  boxShadow: `0 0 20px ${tone(item.c, 0.25)}`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-nx-text text-balance sm:text-xl xl:text-2xl">
                <VennTitle title={sec.title} highlight={sec.highlight} accent={item.accent} />
              </h2>
              <span className="mt-3 h-0.5 w-10 rounded-full" style={{ background: tone(item.c, 1) }} />
              <div className="mt-4 space-y-3 text-left">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs leading-relaxed text-nx-text2 sm:text-sm">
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
    <SectionShell bg="bg-nx-base">
      <div className="max-w-3xl rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8 sm:p-10">
        <h2 className="font-heading text-xl font-semibold text-nx-text sm:text-2xl">{data.content.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-nx-text2 sm:text-lg">
          {data.content.description}
        </p>
        <div className="mt-8">
          <Link
            to={data.content.ctaHref}
            className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm"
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
      <SectionShell bg="bg-nx-base" kicker="Openings" title={data.emptyNotice.title}>
        <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-8 max-w-3xl">
          <h3 className="font-heading text-lg font-medium text-nx-text">{data.emptyNotice.subtitle}</h3>
          <p className="mt-3 text-base text-nx-text2">{data.emptyNotice.message}</p>
        </div>
      </SectionShell>

      <SectionShell bg="bg-nx-alt" kicker="Opportunities" title={data.submission.title}>
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-nx-text2">{data.submission.description}</p>
          <div className="mt-8">
            <Link
              to={data.submission.buttonHref}
              className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm"
            >
              {data.submission.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-3 text-xs text-nx-text2">{data.submission.supportingText}</p>
        </div>
      </SectionShell>
    </>
  );
}

function PartnersSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nx-base" kicker="Collaboration" title="Areas of partnership">
        <div className="grid gap-6 md:grid-cols-3">
          {data.collaborations.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
              className="nx-card group p-6"
            >
              <div className="nx-tile h-12 w-12">
                <PageIcon name={c.icon} className="h-5 w-5 text-nx-accent" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-nx-text">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-nx-text2">{c.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      <SectionShell bg="bg-nx-alt" kicker="Connect" title={data.cta.title}>
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-nx-text2">{data.cta.description}</p>
          <div className="mt-8">
            <Link
              to={data.cta.buttonHref}
              className="nx-btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm"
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
    <SectionShell bg="bg-nx-base">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Form */}
        <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-6 sm:p-8">
          <div className="mb-2 text-xs uppercase tracking-[0.18em] text-nx-text2">Let&apos;s talk</div>
          <h2 className="font-heading text-xl font-semibold text-nx-text sm:text-2xl mb-6">
            Give your next step a clear direction.
          </h2>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center space-y-4"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-nx-accent" />
              <h3 className="font-heading text-xl font-semibold text-nx-text">Your enquiry has been saved.</h3>
              <p className="text-nx-text2 max-w-md mx-auto text-sm leading-relaxed">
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
                className="mt-4 inline-flex items-center gap-2 nx-btn-secondary rounded-xl px-6 py-2.5 text-sm font-medium"
              >
                Send another enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                  What would you like to discuss? *
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text focus:border-nx-accent focus:outline-none"
                >
                  {data.formOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-nx-surface text-nx-text">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                    Full name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                    {isCareers ? "Email *" : "Work email *"}
                  </label>
                  <input
                    required
                    type="email"
                    placeholder={isCareers ? "you@email.com" : "you@company.com"}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                    {isCareers ? "Area of expertise / role interest *" : "Company or organisation *"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={isCareers ? "e.g. AI Engineering, ML, Data" : "Company name"}
                    value={formData.org}
                    onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                    className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                    Country or region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. India, United States, UAE"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
                  Phone number (optional)
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                />
              </div>

              {/* Training fields */}
              {isTraining && (
                <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-nx-accent/[0.16] bg-nx-elevated/40 p-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-accent">
                      Number of participants
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 30, 60, 200"
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                      className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-2.5 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-accent">
                      Training topic
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Generative AI, MLOps, PySpark"
                      value={formData.trainingTopic}
                      onChange={(e) => setFormData({ ...formData, trainingTopic: e.target.value })}
                      className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-2.5 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Careers field */}
              {isCareers && (
                <div className="rounded-xl border border-nx-accent/[0.16] bg-nx-elevated/40 p-4">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-accent">
                    CV or portfolio link
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/... or portfolio URL"
                    value={formData.cvLink}
                    onChange={(e) => setFormData({ ...formData, cvLink: e.target.value })}
                    className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-2.5 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nx-text2">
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
                  className="w-full rounded-xl border border-nx-accent/[0.16] bg-nx-base px-4 py-3 text-sm text-nx-text placeholder:text-nx-muted focus:border-nx-accent focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="nx-btn-primary group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm disabled:opacity-50 sm:w-auto"
                >
                  {status === "submitting" ? "Saving your enquiry…" : getButtonText()}
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                {topic === "FlowGenAI MVP Demo" && (
                  <p className="mt-2 text-xs text-nx-text2">
                    FlowGenAI is an MVP in development. Demo covers currently supported workflows.
                  </p>
                )}
              </div>

              <p className="text-xs text-nx-text2 leading-relaxed pt-2 border-t border-nx-accent/[0.16]">
                We store the information you provide to respond to your enquiry. Please do not include passwords or confidential business data. Read the enquiry privacy notice.
              </p>
            </form>
          )}
        </div>

        {/* Informational sidebar from document */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-6">
            <div className="flex items-center gap-2 text-nx-accent mb-3">
              <Globe2 className="h-5 w-5" />
              <div className="text-xs font-semibold uppercase tracking-wider">Markets and audiences</div>
            </div>
            <div className="text-base font-medium text-nx-text">{data.marketFocus.regions}</div>
            <p className="mt-2 text-sm text-nx-text2">{data.marketFocus.audience}</p>
          </div>

          <div className="rounded-2xl border border-nx-accent/[0.16] bg-nx-surface p-6 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-nx-text2">What is included?</div>
            {isTraining ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-nx-text">Customised Course Structure</h4>
                <p className="text-xs text-nx-text2 leading-relaxed">
                  Your consultation and customised course structure are free. Training delivery is a separately scoped engagement.
                </p>
              </div>
            ) : isProductDemo ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-nx-text">Technical Product Demo</h4>
                <p className="text-xs text-nx-text2 leading-relaxed">
                  A discussion of your product requirements and a demonstration of relevant capabilities.
                </p>
              </div>
            ) : isCareers ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-nx-text">Talent Profile Review</h4>
                <p className="text-xs text-nx-text2 leading-relaxed">
                  Our team will review your profile and contact you if a matching opportunity is open.
                </p>
              </div>
            ) : isPartnership ? (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-nx-text">Collaboration Discussion</h4>
                <p className="text-xs text-nx-text2 leading-relaxed">
                  An initial discussion of mutual value, complementary expertise and partnership scope.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-nx-text">Free Technical Consultation</h4>
                <p className="text-xs text-nx-text2 leading-relaxed">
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