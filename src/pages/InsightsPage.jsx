import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Clock, Calendar } from "lucide-react";
import { insights, insightMap, insightCategories, insightCategoryMap } from "@/data/content/insights";
import PageHero from "@/components/page/PageHero";
import SectionShell from "@/components/page/SectionShell";
import PageIcon from "@/components/page/PageIcon";
import CTASection from "@/components/home/CTASection";

const EASE = [0.16, 1, 0.3, 1];

function InsightCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <Link
        to={`/insights/${item.category}/${item.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_20px_60px_-20px_rgba(31,202,227,0.3)]"
      >
        <div className="flex items-center justify-between">
          <span className="data-label !text-nexus-cyan">{item.type}</span>
          <span className="inline-flex items-center gap-1 text-xs text-nexus-muted">
            <Clock className="h-3 w-3" /> {item.read}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-lg font-semibold text-white group-hover:text-nexus-cyan">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-nexus-muted">{item.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-nexus-border/60 pt-4">
          <span className="inline-flex items-center gap-1 text-xs text-nexus-muted">
            <Calendar className="h-3 w-3" /> {item.date}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext">
            Read <ArrowUpRight className="h-3.5 w-3.5 text-nexus-cyan" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function InsightsPage() {
  const params = useParams();
  const category = params.category;
  const slug = params.slug;

  // Detail view
  if (category && slug) {
    const item = insightMap[slug];
    if (!item) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-white">Content not found</h1>
          <Link to="/insights" className="text-nexus-cyan hover:underline">Return to Insights</Link>
        </div>
      );
    }
    return <InsightDetail item={item} />;
  }

  // Category list view
  if (category) {
    const cat = insightCategoryMap[category];
    if (!cat) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
          <h1 className="font-heading text-3xl font-semibold text-white">Category not found</h1>
          <Link to="/insights" className="text-nexus-cyan hover:underline">Return to Insights</Link>
        </div>
      );
    }
    const list = insights.filter((i) => i.category === category);
    return (
      <>
        <PageHero
          eyebrow="Insights"
          title={cat.label}
          subtitle={cat.description + " — all content below is illustrative sample material ready to be replaced."}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: cat.label },
          ]}
        />
        <SectionShell bg="bg-nexus-bg" kicker={cat.label} title={`${list.length} sample items`}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map((item, i) => <InsightCard key={item.slug} item={item} index={i} />)}
          </div>
        </SectionShell>
        <CTASection />
      </>
    );
  }

  // Overview: all categories
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Thought leadership on enterprise AI"
        subtitle="Perspectives, research, guides, webinars, videos, and blog — all illustrative sample content ready to be replaced with your real thought leadership."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <SectionShell bg="bg-nexus-bg" kicker="Browse by type" title="Explore our insights">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insightCategories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE }}
            >
              <Link
                to={`/insights/${cat.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-nexus-border bg-nexus-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                  <PageIcon name={cat.icon} className="h-5 w-5 text-nexus-cyan" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white group-hover:text-nexus-cyan">{cat.label}</h3>
                <p className="mt-2 flex-1 text-sm text-nexus-muted">{cat.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext">
                  Browse <ArrowRight className="h-3.5 w-3.5 text-nexus-cyan" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      <SectionShell bg="bg-nexus-surface" kicker="Latest" title="Recent sample insights">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insights.slice(0, 6).map((item, i) => <InsightCard key={item.slug} item={item} index={i} />)}
        </div>
      </SectionShell>

      <CTASection />
    </>
  );
}

function InsightDetail({ item }) {
  const cat = insightCategoryMap[item.category];
  const more = insights.filter((i) => i.category === item.category && i.slug !== item.slug).slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={`Insights · ${cat?.label || item.type}`}
        title={item.title}
        subtitle={item.excerpt}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: cat?.label, href: `/insights/${item.category}` },
          { label: item.type },
        ]}
      />

      <SectionShell bg="bg-nexus-bg">
        <article className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-nexus-muted">
            <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {item.read}</span>
            <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" /> {item.date}</span>
            <span className="data-label !text-nexus-cyan">Sample content</span>
          </div>
          <div className="space-y-6">
            {item.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-nexus-subtext">{p}</p>
            ))}
          </div>
        </article>
      </SectionShell>

      {more.length > 0 && (
        <SectionShell bg="bg-nexus-surface" kicker={`More ${cat?.label}`} title="Keep reading">
          <div className="grid gap-4 md:grid-cols-3">
            {more.map((m, i) => <InsightCard key={m.slug} item={m} index={i} />)}
          </div>
        </SectionShell>
      )}

      <CTASection />
    </>
  );
}