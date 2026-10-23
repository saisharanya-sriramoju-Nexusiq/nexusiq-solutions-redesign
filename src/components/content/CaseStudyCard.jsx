import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { stripHtml } from "@/lib/stripHtml";

const EASE = [0.16, 1, 0.3, 1];

export default function CaseStudyCard({ c, index = 0, featured = false }) {
  const summary = stripHtml(c.summary);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
      className={featured ? "lg:col-span-3" : ""}
    >
      <Link
        to={`/case-studies/${c.slug}/`}
        className={`group nx-card nx-card-hover flex h-full flex-col overflow-hidden ${featured ? "lg:grid lg:grid-cols-2" : ""}`}
      >
        {c.cover_image && (
          <Image src={c.cover_image} alt={c.title} className={`aspect-video w-full ${featured ? "lg:h-full lg:aspect-auto" : ""}`} />
        )}
        <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10 lg:justify-center" : ""}`}>
          {featured && <span className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-nexus-muted">Featured case study</span>}
          <div className="flex flex-wrap gap-2">
            {c.domains && <span className="rounded-md bg-nexus-tint px-2 py-0.5 text-xs font-medium text-nexus-blue">{c.domains}</span>}
            {c.industry && <span className="rounded-md border border-nexus-border px-2 py-0.5 text-xs text-nexus-muted">{c.industry}</span>}
          </div>
          <h3 className={`mt-4 font-heading font-bold text-nexus-navy group-hover:text-nexus-blue ${featured ? "text-2xl lg:text-3xl" : "text-lg md:text-xl"}`}>
            {c.title}
          </h3>
          <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{summary}</p>
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-nexus-blue">
            Read Case Study <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}