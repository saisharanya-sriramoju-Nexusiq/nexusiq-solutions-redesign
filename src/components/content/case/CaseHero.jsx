import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";

const EASE = [0.16, 1, 0.3, 1];

export default function CaseHero({ study, exportHtml, subtitle }) {
  const domains = (study.domains || "").split(";").map((d) => d.trim()).filter(Boolean);
  const chips = [
    study.client_name && `Client: ${study.client_name}`,
    ...domains,
    study.industry,
  ].filter(Boolean);

  return (
    <section className="hero-bg pb-12 pt-[96px] lg:pb-16">
      <div className="page-container">
        <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
          <Link to="/" className="hover:text-nexus-blue hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/case-studies/" className="hover:text-nexus-blue hover:underline">Case Studies</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-nexus-text">{study.title}</span>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            {domains[0] && (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-nexus-muted">{domains[0]}</p>
            )}
            <h1 className="heading-bar font-heading text-page-title font-semibold leading-[1.12] text-nexus-text text-balance">
              {study.title}
            </h1>
            {subtitle && <p className="mt-5 text-sm leading-[1.65] text-nexus-subtext md:text-base">{subtitle}</p>}
            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full border border-nexus-border bg-nexus-card px-3 py-1 text-xs font-medium text-nexus-navy">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <DownloadLeadButtons contentType="Case Study" title={study.title} slug={study.slug} html={exportHtml} />
            </div>
          </motion.div>

          {study.cover_image && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1, ease: EASE }}>
              <Image src={study.cover_image} alt={study.title} className="aspect-[4/3] w-full rounded-2xl border border-nexus-border shadow-[0_8px_24px_rgba(0,22,90,0.08)]" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}