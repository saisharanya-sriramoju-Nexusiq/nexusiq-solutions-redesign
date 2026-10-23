import { useEffect } from "react";
import PageHero from "@/components/page/PageHero";
import { stripHtml } from "@/lib/stripHtml";
import RichContent from "@/components/content/RichContent";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";
import { stripLeadingTitle } from "@/components/admin/caseStudyContent";

export default function InsightDetail({ insight }) {
  useEffect(() => {
    document.title = insight.meta_title || `${insight.title} | NexusIQ Insights`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && insight.meta_description) metaDesc.setAttribute("content", insight.meta_description);
  }, [insight]);

  const meta = [insight.author, insight.category, insight.published_date].filter(Boolean).join("  ·  ");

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
          <div className="max-w-3xl">
            <div className="mb-8">
              <DownloadLeadButtons
                contentType="Insight"
                title={insight.title}
                slug={insight.slug}
                html={insight.content ? stripLeadingTitle(insight.content, insight.title) : insight.body || ""}
              />
            </div>
            {insight.cover_image && (
              <Image src={insight.cover_image} alt={insight.title} className="mb-8 aspect-video w-full rounded-2xl" />
            )}
            <RichContent html={insight.content ? stripLeadingTitle(insight.content, insight.title) : insight.body} />
          </div>
        </div>
      </section>
    </>
  );
}