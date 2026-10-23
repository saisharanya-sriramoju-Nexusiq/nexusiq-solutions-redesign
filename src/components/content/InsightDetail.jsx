import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PageHero from "@/components/page/PageHero";
import { stripHtml } from "@/lib/stripHtml";
import { readingTime } from "@/lib/readingTime";
import RichContent from "@/components/content/RichContent";
import InsightCard from "@/components/content/InsightCard";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";

export default function InsightDetail({ insight }) {
  useEffect(() => {
    document.title = insight.meta_title || `${insight.title} | NexusIQ Insights`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && insight.meta_description) metaDesc.setAttribute("content", insight.meta_description);
  }, [insight]);

  const { data } = useQuery({
    queryKey: ["public-content", "Insight", "related", insight.id],
    queryFn: () => base44.entities.Insight.filter({ status: "Published" }, { sort: "-published_date", limit: 6 }),
  });
  const related = (data?.items || []).filter((i) => i.id !== insight.id).slice(0, 3);

  const minutes = readingTime(insight.content || insight.body);
  const meta = [insight.author, insight.published_date, minutes && `${minutes} min read`].filter(Boolean).join("  ·  ");
  const html = insight.content ? stripLeadingTitle(insight.content, insight.title) : insight.body || "";

  return (
    <>
      <PageHero
        eyebrow={insight.category}
        title={insight.title}
        subtitle={stripHtml(insight.summary)}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights/" },
          { label: insight.title },
        ]}
      >
        {meta && <p className="text-sm text-nexus-muted">{meta}</p>}
      </PageHero>

      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <article className="mx-auto max-w-3xl">
            {insight.cover_image && (
              <Image src={insight.cover_image} alt={insight.title} className="mb-10 aspect-video w-full rounded-2xl" />
            )}
            <div className="[&>div]:mt-0 [&>div]:text-base [&>div]:leading-8 [&_h2]:mt-10 [&_h2]:text-2xl [&_h3]:mt-8 [&_h3]:text-xl [&_p+p]:mt-5">
              <RichContent html={html} />
            </div>
            <div className="mt-10 border-t border-nexus-border pt-6">
              <p className="mb-3 text-sm font-medium text-nexus-navy">Download this article</p>
              <DownloadLeadButtons contentType="Insight" title={insight.title} slug={insight.slug} html={html} />
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-nexus-surface section-pad border-t border-nexus-border">
          <div className="page-container">
            <h2 className="mb-8 font-heading text-section-title font-semibold text-nexus-navy">Related articles</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <InsightCard key={r.id} item={r} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="aurora-glow section-pad">
        <div className="page-container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-section-title font-semibold !text-white">Have an AI challenge in mind?</h2>
            <p className="mt-3 text-base text-nexus-on-navy">Talk to our team about how these ideas could apply in your organisation.</p>
          </div>
          <Link to="/company/contact/" className="btn-cyan inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold md:w-auto">
            Discuss Your Priorities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}