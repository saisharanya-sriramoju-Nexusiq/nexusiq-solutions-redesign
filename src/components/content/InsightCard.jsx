import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { stripHtml } from "@/lib/stripHtml";

const EASE = [0.16, 1, 0.3, 1];

export default function InsightCard({ item, index, featured = false }) {
  return (
    <motion.div
      className={featured ? "md:col-span-2 lg:col-span-3" : ""}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <Link
        to={`/insights/${item.slug}`}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl ${featured ? "lg:flex-row" : ""} border border-nexus-border bg-nexus-card transition-all duration-300 hover:-translate-y-1 hover:border-nexus-cyan/40 hover:shadow-[0_8px_24px_rgba(0,22,90,0.08)]`}
      >
        {item.cover_image && <Image src={item.cover_image} alt={item.title} className={`aspect-video w-full ${featured ? "lg:w-1/2" : ""}`} />}
        <div className={`flex flex-1 flex-col ${featured ? "p-6 lg:justify-center lg:p-10" : "p-6"}`}>
          {item.category && <span className="data-label !text-nexus-blue">{item.category}</span>}
          <h4 className="mt-3 font-heading text-lg md:text-xl font-bold text-nexus-navy group-hover:text-nexus-blue">
            {item.title}
          </h4>
          {item.summary && (
            <p className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-nexus-subtext">{stripHtml(item.summary)}</p>
          )}
          <div className="mt-6 flex items-center justify-between border-t border-nexus-border/60 pt-4">
            <span className="text-xs font-medium text-nexus-muted">{item.author}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-nexus-subtext group-hover:text-nexus-blue">
              Read more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}