import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import DownloadLeadButtons from "@/components/content/DownloadLeadButtons";

const EASE = [0.16, 1, 0.3, 1];

function Meta({ label, children }) {
  return (
    <div className="border-nexus-border sm:border-l sm:pl-5 first:border-0 first:pl-0">
      <p className="text-xs text-nexus-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-nexus-navy">{children}</p>
    </div>
  );
}

export default function CaseHero({ study, exportHtml, subtitle }) {
  const domains = (study.domains || "").split(";").map((d) => d.trim()).filter(Boolean);

  return (
    <section className="hero-bg relative overflow-hidden pb-12 pt-[96px] lg:pb-16">
      {study.cover_image && (
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <Image src={study.cover_image} alt={study.title} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-nexus-surface via-nexus-surface/70 to-transparent" />
        </div>
      )}
      <div className="page-container relative z-10">
        <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-nexus-muted">
          <Link to="/" className="hover:text-nexus-blue hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/case-studies/" className="hover:text-nexus-blue hover:underline">Case Studies</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-nexus-text">{study.title}</span>
        </nav>

        <motion.div
          className="max-w-3xl [&>h1]:max-w-xl [&>p]:max-w-xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-nexus-blue">
            <span className="h-[3px] w-6 bg-nexus-cyan" /> Case Study
          </p>
          <h1 className="font-heading text-page-title font-semibold leading-[1.12] text-nexus-text text-balance">
            {study.title}
          </h1>
          {subtitle && <p className="mt-5 text-sm leading-[1.65] text-nexus-subtext md:text-base">{subtitle}</p>}

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-4">
            {study.client_name && <Meta label="Client">{study.client_name}</Meta>}
            {domains.length > 0 && <Meta label="Domain">{domains.join("  |  ")}</Meta>}
            {study.industry && <Meta label="Industry">{study.industry}</Meta>}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/company/contact/" className="btn-aurora inline-flex items-center gap-2 px-6 py-3 text-sm font-medium !text-white">
              Discuss a Similar Project <ArrowRight className="h-4 w-4" />
            </Link>
            <DownloadLeadButtons contentType="Case Study" title={study.title} slug={study.slug} html={exportHtml} />
          </div>
        </motion.div>

        {study.cover_image && (
          <Image src={study.cover_image} alt={study.title} className="mt-8 aspect-[4/3] w-full rounded-2xl lg:hidden" />
        )}
      </div>
    </section>
  );
}