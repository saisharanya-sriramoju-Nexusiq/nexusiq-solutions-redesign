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
        <span className="font-mono text-sm font-semibold text-nx-accent">{s.num}</span>
        <span className="nx-tile h-12 w-12">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </span>
      </div>
      <h3 className="mt-5 font-heading text-xl font-semibold text-nx-text md:text-2xl">{s.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-nx-text2">{s.description}</p>
      <Link
        to={s.href}
        className="group/link mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-nx-accent transition-colors duration-250 hover:text-nx-accent-hover"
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
      className="nx-card group flex flex-col md:flex-row"
    >
      {large ? (
        <>
          <div className="flex flex-1 flex-col p-7 lg:p-8">
            <CardContent s={s} />
          </div>
          <div className="relative min-h-[240px] md:w-[42%] md:shrink-0">
            <Image src={s.image} fittingType="fill" alt={s.caption} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-nx-surface via-nx-base/20 to-nx-base/30" />
          </div>
        </>
      ) : (
        <>
          <div className="relative h-40 lg:h-44">
            <Image src={s.image} fittingType="fill" alt={s.caption} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-nx-surface via-nx-base/20 to-nx-base/30" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <CardContent s={s} />
          </div>
        </>
      )}
    </motion.article>
  );
}