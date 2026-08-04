import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight, ChevronDown, Menu, X,
  Sparkles, Compass, ShieldCheck, Network, Handshake,
  Brain, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud, GraduationCap,
  Car, Factory, Landmark, Cpu, HeartPulse, ShoppingBag, Flame, Building2, Scale,
  Gauge, PenLine, Search, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle, Newspaper,
  Mail, Briefcase,
} from "lucide-react";
import Logo from "./Logo";
import { navigation } from "@/data/navigation";

const ICON_MAP = {
  ArrowRight, ChevronDown, Menu, X,
  Sparkles, Compass, ShieldCheck, Network, Handshake,
  Brain, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud, GraduationCap,
  Car, Factory, Landmark, Cpu, HeartPulse, ShoppingBag, Flame, Building2, Scale,
  Gauge, PenLine, Search, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle, Newspaper,
  Mail, Briefcase,
};

function NavIcon({ name }) {
  const Cmp = ICON_MAP[name] || Sparkles;
  return <Cmp className="h-4 w-4 text-nexus-cyan" strokeWidth={1.75} />;
}

/* Magnetic wrapper for the primary CTA */
function MagneticButton({ children, className, style, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.25);
    y.set(relY * 0.35);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy, ...style }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/* Mega menu panel */
function MegaPanel({ item, active }) {
  const isDropdown = item.type === "dropdown";
  const maxWidth = isDropdown ? "max-w-md" : "max-w-5xl";
  const gridCols = isDropdown ? "grid-cols-1" : "md:grid-cols-3";

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute left-1/2 top-full z-50 w-full ${maxWidth} -translate-x-1/2 pt-4`}
        >
          <div className="glass-panel rounded-2xl p-6 shadow-2xl shadow-black/40">
            <div className={`grid ${gridCols} gap-6`}>
              {item.sections.map((section) => (
                <div key={section.title} className="space-y-1">
                  <div className="data-label mb-3">{section.title}</div>
                  <div className="space-y-1">
                    {section.items.map((entry) => (
                      <Link
                        key={entry.label}
                        to={entry.href}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nexus-cyan/10 ring-1 ring-nexus-cyan/20">
                          <NavIcon name={entry.icon} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-white transition-colors group-hover:text-nexus-cyan">
                            {entry.label}
                          </span>
                          {entry.description && (
                            <span className="mt-0.5 block text-xs leading-relaxed text-nexus-muted">
                              {entry.description}
                            </span>
                          )}
                          {entry.children && !isDropdown && (
                            <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                              {entry.children.map((c) => (
                                <span key={c} className="text-[11px] text-nexus-subtext/70">
                                  {c}
                                </span>
                              ))}
                            </span>
                          )}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {!isDropdown && item.featured && (
                <div className="hidden md:block">
                  <div className="data-label mb-3">Spotlight</div>
                  <Link
                    to="#"
                    className="group relative block overflow-hidden rounded-xl border border-nexus-cyan/20 bg-gradient-to-br from-nexus-brand/40 to-nexus-card p-5 transition-all hover:border-nexus-cyan/40"
                  >
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-nexus-cyan/20 blur-3xl" />
                    <div className="relative">
                      <div className="data-label mb-2 text-nexus-highlight">{item.featured.tag}</div>
                      <div className="text-base font-semibold text-white">{item.featured.title}</div>
                      <p className="mt-2 text-xs leading-relaxed text-nexus-subtext">
                        {item.featured.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan">
                        {item.featured.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavItem({ item, onClick }) {
  const location = useLocation();
  const isActive = item.type === "link" && location.pathname === item.href;
  const [open, setOpen] = useState(false);
  let closeTimer;

  const handleEnter = () => {
    clearTimeout(closeTimer);
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimer = setTimeout(() => setOpen(false), 120);
  };

  if (item.type === "link") {
    return (
      <Link
        to={item.href}
        onClick={onClick}
        className="group relative flex items-center px-3.5 py-2 text-sm font-medium text-nexus-subtext transition-colors hover:text-nexus-cyan"
      >
        {item.label}
        <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-center scale-x-0 bg-nexus-cyan transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        {isActive && (
          <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-nexus-highlight animate-breathe" />
        )}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <button
        onClick={onClick}
        className="group relative flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-nexus-subtext transition-colors hover:text-nexus-cyan"
      >
        {item.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
        <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-center scale-x-0 bg-nexus-cyan transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
      </button>
      <MegaPanel item={item} active={open} />
    </div>
  );
}

/* Mobile drawer */
function MobileDrawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[70] h-full w-[88%] max-w-sm overflow-y-auto border-l border-nexus-border bg-nexus-surface lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-nexus-border p-5">
              <Logo height={40} />
              <button onClick={onClose} className="rounded-lg p-2 text-nexus-subtext hover:bg-white/5">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              {navigation.map((item) => (
                <MobileItem key={item.label} item={item} onClose={onClose} />
              ))}
              <div className="mt-4 space-y-2 border-t border-nexus-border pt-4">
                <button className="w-full rounded-lg bg-nexus-brand px-4 py-3 text-sm font-medium text-white">
                  Book a Consultation
                </button>
                <button className="w-full rounded-lg border border-nexus-cyan px-4 py-3 text-sm font-medium text-nexus-cyan">
                  Contact
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileItem({ item, onClose }) {
  const [open, setOpen] = useState(false);
  if (item.type === "link") {
    return (
      <Link
        to={item.href}
        onClick={onClose}
        className="block border-b border-nexus-border/60 px-2 py-3 text-sm font-medium text-nexus-subtext"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <div className="border-b border-nexus-border/60">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-2 py-3 text-sm font-medium text-nexus-subtext"
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-1 pb-3 pl-4">
              {item.sections.map((s) =>
                s.items.map((entry) => (
                  <Link
                    key={entry.label}
                    to={entry.href}
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-nexus-muted hover:bg-white/5 hover:text-nexus-cyan"
                  >
                    <NavIcon name={entry.icon} />
                    {entry.label}
                  </Link>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-[400ms] ${
          scrolled ? "glass-nav" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[84px] max-w-[1600px] items-center justify-between px-6 lg:px-10">
          {/* Left — logo */}
          <Link to="/" className="flex items-center" aria-label="NexusIQ Solutions home">
            <Logo height={46} />
          </Link>

          {/* Center — menu */}
          <nav className="hidden items-center lg:flex">
            {navigation.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </nav>

          {/* Right — CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="#"
              className="rounded-lg border border-nexus-cyan/60 px-4 py-2 text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10"
            >
              Contact
            </Link>
            <MagneticButton className="group relative overflow-hidden rounded-lg bg-nexus-brand px-5 py-2.5 text-sm font-medium text-white transition-shadow hover:bg-[#1E3A8A] hover:shadow-[0_0_30px_rgba(11,30,120,0.45)]">
              Book a Consultation
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-nexus-subtext lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}