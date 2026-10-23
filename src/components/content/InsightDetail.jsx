import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { stripHtml } from "@/lib/stripHtml";
import RichContent from "@/components/content/RichContent";
import { Image } from "@/components/ui/image";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";

const EASE = [0.16, 1, 0.3, 1];

export default function InsightDetail({ insight }) {
  useEffect(() => {
    document.title = insight.meta_title || `${insight.title} | NexusIQ Insights`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && insight.meta_description) metaDesc.setAttribute("content", insight.meta_description);
  }, [insight]);

  const meta = [insight.author, insight.published_date].filter(Boolean).join("  ·  ");
  const html = insight.content ? stripLeadingTitle(insight.content, insight.title) : insight.body || "";

  return (
    <>
      <section className="hero-bg pb-12 pt-[96px] lg:pb-16">
        <div className="page-container">
          <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
            <Link to="/" className="hover:text-nexus-blue hover:underline">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/insights/" className="hover:text-nexus-blue hover:underline">Insights</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-nexus-text">{insight.title}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              {insight.category && (
                <span className="mb-4 inline-block rounded-full border border-nexus-border bg-nexus-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-nexus-blue">
                  {insight.category}
                </span>
              )}
              <h1 className="heading-bar font-heading text-page-title font-semibold leading-[1.12] text-nexus-text text-balance">
                {insight.title}
              </h1>
              {insight.summary && (
                <p className="mt-5 text-sm leading-[1.65] text-nexus-subtext md:text-base">{stripHtml(insight.summary)}</p>
              )}
              {meta && <p className="mt-4 text-sm text-nexus-muted">{meta}</p>}
            </motion.div>
            {insight.cover_image && (
              <Image src={insight.cover_image} alt={insight.title} className="aspect-video w-full rounded-2xl border border-nexus-border shadow-[0_8px_24px_rgba(0,22,90,0.08)]" />
            )}
          </div>
        </div>
      </section>

      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-2xl border border-nexus-border bg-nexus-surface p-5">
              <DownloadLeadButtons contentType="Insight" title={insight.title} slug={insight.slug} html={html} />
            </div>
            <div className="text-base">
              <RichContent html={html} />
            </div>
            <Link to="/insights/" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-nexus-blue hover:underline">
              <ArrowLeft className="h-4 w-4" /> All insights
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}