import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Send } from "lucide-react";
import { company } from "@/data/content/company";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import CapabilityGrid from "@/components/page/CapabilityGrid";
import StatsBand from "@/components/page/StatsBand";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

export default function CompanyPage() {
  const params = useParams();
  const page = params.page || "about";
  const data = company[page];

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
          { label: data.heroTitle },
        ]}
      />

      {page === "about" && <AboutSection data={data} />}
      {page === "leadership" && <LeadershipSection data={data} />}
      {page === "careers" && <CareersSection data={data} />}
      {page === "partners" && <PartnersSection data={data} />}
      {page === "contact" && <ContactSection data={data} />}

      {/* In-section nav */}
      <SectionShell bg="bg-nexus-bg" kicker="Company" title="Explore company">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            { slug: "about", label: "About NexusIQ" },
            { slug: "leadership", label: "Leadership" },
            { slug: "careers", label: "Careers" },
            { slug: "partners", label: "Partners" },
            { slug: "contact", label: "Contact" },
          ].map((p) => (
            <Link
              key={p.slug}
              to={`/company/${p.slug}`}
              className={`group rounded-2xl border p-5 text-center transition-all ${
                page === p.slug ? "border-nexus-cyan/50 bg-nexus-cyan/5" : "border-nexus-border bg-nexus-card hover:border-nexus-cyan/30"
              }`}
            >
              <span className="text-sm font-medium text-white group-hover:text-nexus-cyan">{p.label}</span>
            </Link>
          ))}
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}

function AboutSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg">
        <div className="max-w-3xl space-y-6">
          {data.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-nexus-subtext">{p}</p>
          ))}
        </div>
      </SectionShell>
      <SectionShell bg="bg-nexus-surface" kicker="What we stand for" title="Our values">
        <CapabilityGrid items={data.values} columns={4} />
      </SectionShell>
      <SectionShell bg="bg-nexus-bg" kicker="By the numbers" title="Illustrative scale">
        <StatsBand items={data.stats} />
      </SectionShell>
    </>
  );
}

function LeadershipSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg">
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.intro}</p>
        </div>
      </SectionShell>
      <SectionShell bg="bg-nexus-surface" kicker="Leadership" title="Our leadership team">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.members.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE }}
              className="rounded-2xl border border-nexus-border bg-nexus-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <PageIcon name={m.icon} className="h-5 w-5 text-nexus-cyan" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-white">{m.name}</h3>
              <div className="mt-1 data-label !text-nexus-cyan">{m.role}</div>
              <p className="mt-3 text-sm text-nexus-muted">{m.bio}</p>
            </motion.div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}

function CareersSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg">
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.intro}</p>
        </div>
      </SectionShell>
      <SectionShell bg="bg-nexus-bg" kicker="By the numbers" title="Illustrative team scale">
        <StatsBand items={data.stats} />
      </SectionShell>
      <SectionShell bg="bg-nexus-surface" kicker="Open roles" title="Illustrative positions">
        <div className="grid gap-4 md:grid-cols-2">
          {data.roles.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: EASE }}
              className="flex items-start gap-4 rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all hover:border-nexus-cyan/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                <PageIcon name={r.icon} className="h-5 w-5 text-nexus-cyan" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-semibold text-white">{r.title}</h3>
                  <span className="text-xs text-nexus-muted">{r.location}</span>
                </div>
                <p className="mt-2 text-sm text-nexus-muted">{r.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}

function PartnersSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg">
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.intro}</p>
        </div>
      </SectionShell>
      <SectionShell bg="bg-nexus-surface" kicker="Alliances" title="Technology partners">
        <CapabilityGrid items={data.categories} columns={3} />
      </SectionShell>
    </>
  );
}

function ContactSection({ data }) {
  return (
    <>
      <SectionShell bg="bg-nexus-bg">
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-nexus-subtext">{data.intro}</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* Form */}
          <form className="rounded-2xl border border-nexus-border bg-nexus-card p-6" onSubmit={(e) => e.preventDefault()}>
            <div className="data-label mb-4">Send us a message</div>
            <div className="grid gap-4">
              <Field label="Full name" placeholder="Your name" />
              <Field label="Work email" placeholder="you@company.com" type="email" />
              <Field label="Organisation" placeholder="Company" />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-nexus-subtext">How can we help?</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your AI ambitions…"
                  className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-nexus-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A] hover:shadow-[0_0_40px_rgba(11,30,120,0.5)]"
              >
                Send message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="text-xs text-nexus-muted">This is a sample form — no message is sent. Replace with your real contact integration.</p>
            </div>
          </form>

          {/* Details + offices */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
              <div className="data-label mb-4">Contact details</div>
              <div className="space-y-4">
                {data.details.map((d) => (
                  <div key={d.label} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20">
                      {d.icon === "Mail" ? <Mail className="h-4 w-4" /> : d.icon === "Phone" ? <Phone className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                    </span>
                    <div>
                      <div className="text-xs text-nexus-muted">{d.label}</div>
                      <div className="text-sm font-medium text-white">{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-nexus-border bg-nexus-card p-6">
              <div className="data-label mb-4">Offices</div>
              <div className="grid grid-cols-2 gap-3">
                {data.offices.map((o) => (
                  <div key={o.region} className="rounded-xl border border-nexus-border/60 bg-nexus-bg/50 p-3">
                    <div className="text-sm font-medium text-white">{o.city}</div>
                    <div className="mt-0.5 text-xs text-nexus-muted">{o.region}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-nexus-subtext">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-nexus-border bg-nexus-bg px-4 py-3 text-sm text-white placeholder:text-nexus-muted/60 focus:border-nexus-cyan/50 focus:outline-none"
      />
    </div>
  );
}