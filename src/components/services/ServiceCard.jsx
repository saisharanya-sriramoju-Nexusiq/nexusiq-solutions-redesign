import { Link } from "react-router-dom";
import { ArrowRight, Compass, Users, UserPlus, Package, Cloud } from "lucide-react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";

const EASE = [0.16, 1, 0.3, 1];
const ICONS = { Compass, Users, UserPlus, Package, Cloud };

function CardContent({ s }) {
  const Icon = ICONS[s.icon] ?? Compass;
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-start justify-between">
        <span className="font-mono text-sm font-semibold text-nexus-cyan">{s.num}</span>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-nexus-brand to-nexus-card ring-1 ring-nexus-cyan/25">
          <Icon className="h-5 w-5 text-white" strokeWidth={1.6} />
        </span>
      </div>
      <h3 className="mt-5 font-heading text-xl font-semibold text-white md:text-2xl">{s.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-nexus-muted">{s.description}</p>
      <Link
        to={s.href}
        className="group/link mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-nexus-cyan"
      >
        Explore {s.title}
        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </div>
  );
}

export default function ServiceCard({ s, size = "small" }) {
  const large = size === "large";
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-nexus-border bg-nexus-card transition-colors duration-300 hover:border-nexus-cyan/40 md:flex-row"
    >
      {large ? (
        <>
          <div className="flex flex-1 flex-col p-7 lg:p-8">
            <CardContent s={s} />
          </div>
          <div className="relative min-h-[240px] md:w-[42%] md:shrink-0">
            <Image src={s.image} fittingType="fill" alt={s.caption} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-nexus-card via-transparent to-transparent" />
          </div>
        </>
      ) : (
        <>
          <div className="relative h-40 lg:h-44">
            <Image src={s.image} fittingType="fill" alt={s.caption} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-nexus-card via-transparent to-transparent" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <CardContent s={s} />
          </div>
        </>
      )}
    </motion.article>
  );
}