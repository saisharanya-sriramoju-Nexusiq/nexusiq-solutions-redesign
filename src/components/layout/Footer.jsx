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
    <footer className="relative z-20 border-t border-nx-accent/30 bg-nx-base">
      <div className="page-container py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="flex h-full min-w-0 flex-col">
            <Logo variant="footer" className="w-[165px] sm:w-[180px]" />
            <p className="mt-3 max-w-[300px] text-xs sm:text-sm font-normal leading-relaxed text-nx-text2">
              The strategy, skills and technology to make AI part of how your business works.
            </p>
            <p className="mt-3 text-xs sm:text-sm font-normal text-nx-text2">India · United States · Middle East</p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="nx-tile h-9 w-9 transition-all duration-250 hover:-translate-y-0.5 hover:border-nx-accent/60 hover:text-nx-accent-hover hover:shadow-glow-sm"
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
          <FooterCol title="Company" links={COMPANY_LINKS} />

          {/* Insights */}
          <FooterCol title="Insights" links={INSIGHTS_LINKS} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-nx-accent/[0.16] pt-6 md:flex-row md:items-center">
          <p className="text-[11px] sm:text-xs text-nx-muted">
            © 2023-{new Date().getFullYear()} NexusIQ Solutions. All rights reserved.
          </p>
          <div className="flex gap-5 text-[11px] sm:text-xs text-nx-muted">
            <Link to="#" className="transition-colors hover:text-nx-accent">Privacy Policy</Link>
            <Link to="#" className="transition-colors hover:text-nx-accent">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-nx-text after:mt-2 after:block after:h-0.5 after:w-6 after:rounded-full after:bg-nx-accent">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.href}
              className="group inline-flex items-center gap-1 text-xs sm:text-sm font-normal text-nx-text2 transition-colors duration-200 hover:text-nx-accent"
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