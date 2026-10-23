import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";

const CTA_IMAGE = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=70";

export default function CaseCta({ cta, study, exportHtml }) {
  return (
    <section className="bg-nexus-bg pb-12 lg:pb-16">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-2xl border border-nexus-border bg-nexus-surface">
          <img src={CTA_IMAGE} alt="" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover lg:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-nexus-surface via-nexus-surface/90 to-transparent lg:block" />
          <div className="relative max-w-xl space-y-4 p-8 sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-nexus-navy">{cta.title}</h2>
            <p className="text-sm leading-relaxed text-nexus-subtext md:text-base">{cta.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to={cta.buttonHref} className="btn-aurora inline-flex items-center gap-2 px-6 py-3 text-sm font-medium !text-white">
                {cta.buttonText}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <DownloadLeadButtons contentType="Case Study" title={study.title} slug={study.slug} html={exportHtml} />
            </div>
            {cta.supportingText && <p className="text-xs text-nexus-muted">{cta.supportingText}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}