import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { stripHtml } from "@/lib/stripHtml";
import { readingTime } from "@/lib/readingTime";

const EASE = [0.16, 1, 0.3, 1];

export default function InsightCard({ item, index = 0, featured = false }) {
  const minutes = readingTime(item.content || item.body);
  const meta = [item.published_date, minutes && `${minutes} min read`].filter(Boolean).join("  ·  ");
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
      className={featured ? "md:col-span-2 lg:col-span-3" : ""}
    >
      <Link
        to={`/insights/${item.slug}`}
        className={`group nx-card nx-card-hover flex h-full flex-col overflow-hidden ${featured ? "lg:grid lg:grid-cols-2" : ""}`}
      >
        {item.cover_image && (
          <Image src={item.cover_image} alt={item.title} className={`aspect-video w-full ${featured ? "lg:h-full lg:aspect-auto" : ""}`} />
        )}
        <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10 lg:justify-center" : ""}`}>
          {featured && <span className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-nexus-muted">Featured article</span>}
          {item.category && <span className="data-label !text-nexus-blue">{item.category}</span>}
          <h3 className={`mt-3 font-heading font-bold text-nexus-navy group-hover:text-nexus-blue ${featured ? "text-2xl lg:text-3xl" : "text-lg md:text-xl"}`}>
            {item.title}
          </h3>
          {item.summary && <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{stripHtml(item.summary)}</p>}
          <div className="mt-6 flex items-center justify-between border-t border-nexus-border/60 pt-4">
            <span className="text-xs font-medium text-nexus-muted">{meta || item.author}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-blue">
              Read more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}