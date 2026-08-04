import { Link } from "react-router-dom";
import { Linkedin, Twitter, Github, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { navigation } from "@/data/navigation";

const SOLUTION_LINKS = [
  "AI Transformation", "Generative AI", "Agentic AI", "Intelligent Automation",
  "Predictive AI & ML", "Computer Vision", "Data & Analytics", "AI Workforce Transformation",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-nexus-border bg-nexus-surface">
      <div className="neural-rule neural-rule-glow" />
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex h-full min-w-0 flex-col">
            // <div className="flex min-h-0 min-w-0 flex-1 items-center">
            <div className="flex items-center">
              <Logo height={null} className="h-full min-w-0 max-h-[140px] lg:max-h-[125px] xl:max-h-[155px] 2xl:max-h-[185px]" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-nexus-muted">
              The enterprise AI consulting partner. We architect, build, and scale
              intelligent systems for the world's most influential organizations.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-nexus-border text-nexus-muted transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <FooterCol title="Solutions" links={SOLUTION_LINKS} />

          {/* Company */}
          <FooterCol title="Company" links={["About NexusIQ", "Leadership", "Careers", "Partners", "Contact"]} />

          {/* Insights */}
          <FooterCol title="Insights" links={["Perspectives", "Research & Reports", "Guides", "Webinars", "Blog"]} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-nexus-border pt-8 md:flex-row md:items-center">
          <p className="text-xs text-nexus-muted">
            © {new Date().getFullYear()} NexusIQ Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-nexus-muted">
            <Link to="#" className="transition-colors hover:text-nexus-cyan">Privacy Policy</Link>
            <Link to="#" className="transition-colors hover:text-nexus-cyan">Terms of Service</Link>
            <Link to="#" className="transition-colors hover:text-nexus-cyan">Responsible AI</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div className="data-label mb-4">{title}</div>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <Link
              to="#"
              className="group inline-flex items-center gap-1 text-sm text-nexus-subtext transition-colors hover:text-nexus-cyan"
            >
              {l}
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}