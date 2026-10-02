import { Link } from "react-router-dom";
import { Linkedin, Twitter, Github, ArrowUpRight, MapPin } from "lucide-react";
import Logo from "./Logo";
import { navigation } from "@/data/navigation";

// Link lists are derived from the site navigation so the footer always matches real pages.
const navItems = (label) =>
  navigation.find((n) => n.label === label)?.sections.flatMap((s) => s.items).slice(1) ?? [];

const SOLUTION_LINKS = navItems("Solutions");
const SERVICE_LINKS = navItems("Services");
const PRODUCT_LINKS = navItems("Products");

const COMPANY_LINKS = [
  { label: "About NexusIQ", href: "/company/about" },
  { label: "Leadership", href: "/company/leadership" },
  { label: "Careers", href: "/company/careers" },
  { label: "Partners", href: "/company/partners" },
];

const CONTACT_LINKS = [
  { label: "Contact", href: "/company/contact" },
  { label: "Request My Free Consultation", href: "/company/contact" },
  { label: "Request My Custom Training Structure", href: "/company/contact?service=corporate-training" },
  { label: "Discuss a Partnership", href: "/company/contact?enquiry=partnership" },
];

const INSIGHTS_LINKS = [
  { label: "Perspectives", href: "/insights/perspectives" },
  { label: "Research & Reports", href: "/insights/research-reports" },
  { label: "Guides", href: "/insights/guides" },
  { label: "Webinars", href: "/insights/webinars" },
  { label: "Blog", href: "/insights/blog" },
];

const REGIONS = ["India", "United States", "Middle East"];

const SOCIALS = [
  { Icon: Linkedin, label: "NexusIQ on LinkedIn" },
  { Icon: Twitter, label: "NexusIQ on Twitter" },
  { Icon: Github, label: "NexusIQ on GitHub" },
];

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-nexus-cyan/30 bg-background">
      <div className="page-container py-12 sm:py-14">
        {/* Brand row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <Logo variant="footer" className="w-[165px] sm:w-[180px]" />
            <p className="mt-3 max-w-[340px] text-sm font-normal leading-relaxed text-nexus-muted">
              The strategy, skills and technology to make AI part of how your business works.
            </p>
          </div>
          <div className="flex gap-2.5">
            {SOCIALS.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-nexus-border text-nexus-muted transition-colors duration-200 hover:border-nexus-cyan hover:text-nexus-cyan"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          <FooterCol title="Solutions" links={SOLUTION_LINKS} />
          <FooterCol title="Services" links={SERVICE_LINKS} />
          <FooterCol title="Products" links={PRODUCT_LINKS} />
          <FooterCol title="Company" links={COMPANY_LINKS} />
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexus-text">Regions</h4>
            <ul className="space-y-2">
              {REGIONS.map((r) => (
                <li key={r} className="flex items-center gap-1.5 text-sm font-normal text-nexus-muted">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-nexus-cyan" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <FooterCol title="Contact" links={CONTACT_LINKS} />
          <FooterCol title="Insights" links={INSIGHTS_LINKS} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-nexus-border pt-6 md:flex-row md:items-center">
          <p className="text-xs text-nexus-muted">
            © 2023-{new Date().getFullYear()} NexusIQ Solutions. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-nexus-muted">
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
    <div className="min-w-0">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexus-text">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.href}
              className="group inline-flex items-start gap-1 text-sm font-normal leading-snug text-nexus-muted transition-colors duration-200 hover:text-nexus-cyan"
            >
              {l.label}
              <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}