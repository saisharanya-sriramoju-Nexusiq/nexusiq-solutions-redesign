import { Link } from "react-router-dom";
import { Linkedin, Twitter, Github, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const SOLUTION_LINKS = [
  { label: "AI Transformation", href: "/solutions/ai-transformation" },
  { label: "Generative AI", href: "/solutions/generative-ai" },
  { label: "Agentic AI", href: "/solutions/agentic-ai" },
  { label: "Intelligent Automation", href: "/solutions/intelligent-automation" },
  { label: "Predictive AI & ML", href: "/solutions/predictive-ai-ml" },
  { label: "Computer Vision", href: "/solutions/computer-vision" },
  { label: "Data & Analytics", href: "/solutions/data-analytics" },
  { label: "AI Workforce Transformation", href: "/solutions/ai-workforce-transformation" },
];

const COMPANY_LINKS = [
  { label: "About NexusIQ", href: "/company/about" },
  { label: "Leadership", href: "/company/leadership" },
  { label: "Careers", href: "/company/careers" },
  { label: "Partners", href: "/company/partners" },
  { label: "Contact", href: "/company/contact" },
];

const INSIGHTS_LINKS = [
  { label: "Perspectives", href: "/insights/perspectives" },
  { label: "Research & Reports", href: "/insights/research-reports" },
  { label: "Guides", href: "/insights/guides" },
  { label: "Webinars", href: "/insights/webinars" },
  { label: "Blog", href: "/insights/blog" },
];

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-nexus-border bg-nexus-bg">
      <div className="neural-rule neural-rule-glow" />
      <div className="page-container py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div className="flex h-full min-w-0 flex-col">
            <Logo variant="footer" className="w-[165px] sm:w-[180px]" />
            <p className="mt-2.5 max-w-[280px] text-xs sm:text-sm font-normal leading-relaxed text-gray-300">
              The strategy, skills and technology to make AI part of how your business works.
            </p>
            <p className="mt-3 text-xs sm:text-sm font-normal text-gray-300">India · United States · Middle East</p>
            <div className="mt-5 flex gap-2.5">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-nexus-border text-nexus-muted transition-colors hover:border-nexus-cyan/50 hover:text-nexus-cyan"
                  aria-label="social link"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <FooterCol title="Solutions" links={SOLUTION_LINKS} />

          {/* Company */}
          <FooterCol title="Company" links={COMPANY_LINKS} />

          {/* Insights */}
          <FooterCol title="Insights" links={INSIGHTS_LINKS} />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-nexus-border pt-6 md:flex-row md:items-center">
          <p className="text-[11px] sm:text-xs text-muted-foreground">
            © 2023-{new Date().getFullYear()} NexusIQ Solutions. All rights reserved.
          </p>
          <div className="flex gap-5 text-[11px] sm:text-xs text-muted-foreground">
            <Link to="#" className="transition-colors hover:text-nexus-cyan">Privacy Policy</Link>
            <Link to="#" className="transition-colors hover:text-nexus-cyan">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="mb-3 text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.href}
              className="group inline-flex items-center gap-1 text-xs sm:text-sm font-normal text-gray-300 transition-colors hover:text-nexus-cyan"
            >
              {l.label}
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}