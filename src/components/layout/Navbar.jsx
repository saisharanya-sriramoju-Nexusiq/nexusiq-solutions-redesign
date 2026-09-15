import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight, ChevronDown, Menu, X,
  Sparkles, Compass, ShieldCheck, Network, Handshake,
  Brain, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud, GraduationCap,
  Car, Factory, Landmark, Cpu, HeartPulse, ShoppingBag, Flame, Building2, Scale,
  Gauge, PenLine, Search, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle, Newspaper,
  Library, LayoutGrid, Mail, Briefcase,
} from "lucide-react";
import Logo from "./Logo";
import { navigation } from "@/data/navigation";

const ICON_MAP = {
  ArrowRight, ChevronDown, Menu, X,
  Sparkles, Compass, ShieldCheck, Network, Handshake,
  Brain, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud, GraduationCap,
  Car, Factory, Landmark, Cpu, HeartPulse, ShoppingBag, Flame, Building2, Scale,
  Gauge, PenLine, Search, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle, Newspaper,
  Library, LayoutGrid, Mail, Briefcase,
};

function NavIcon({ name }) {
  const Cmp = ICON_MAP[name] || Sparkles;
  return <Cmp className="h-[18px] w-[18px]" strokeWidth={1.75} />;
}

/* ---------- Magnetic primary CTA ---------- */
function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: sx, y: sy }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/* ---------- Mega menu content ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
};
const itemV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

function MegaCard({ entry }) {
  return (
    <Link
      to={entry.href || "#"}
      className="group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border border-transparent p-3.5 transition-all duration-300 hover:border-nexus-cyan/50 hover:bg-white/[0.04]"
    >
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-nexus-cyan/10 text-nexus-cyan ring-1 ring-nexus-cyan/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-nexus-cyan/15 group-hover:shadow-[0_0_20px_rgba(31,202,227,0.25)]">
        <NavIcon name={entry.icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-nexus-subtext transition-colors group-hover:text-nexus-cyan">
            {entry.label}
          </span>
          {entry.isProduct && (
            <ArrowRight className="h-3.5 w-3.5 text-nexus-cyan opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
          )}
        </span>
        {entry.description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-nexus-muted">
            {entry.description}
          </span>
        )}
        {entry.isProduct && (
          <span className="mt-1.5 block text-[11px] font-medium text-nexus-cyan/80">
            Learn More
          </span>
        )}
        {entry.children && (
          <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {entry.children.map((c) => (
              <span
                key={c.href}
                className="text-[11px] text-nexus-subtext/70 transition-colors hover:text-nexus-cyan"
              >
                {c.label}
              </span>
            ))}
          </span>
        )}
      </span>
    </Link>
  );
}

function FeaturedCard({ featured }) {
  return (
    <Link
      to={featured.href || "#"}
      className="group relative block h-full overflow-hidden rounded-2xl border border-nexus-cyan/20 bg-gradient-to-br from-nexus-brand/40 to-nexus-card p-5 transition-all duration-300 hover:border-nexus-cyan/45 hover:shadow-[0_0_40px_rgba(31,202,227,0.18)]"
    >
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-nexus-cyan/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
      <div className="relative flex h-full flex-col">
        <div className="data-label mb-2 text-nexus-highlight">{featured.tag}</div>
        <div className="text-base font-semibold leading-snug text-nexus-heading">{featured.title}</div>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-nexus-subtext">{featured.description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-nexus-cyan">
          {featured.cta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/* ---------- Mega menu grid — balanced, consistent columns ---------- */
function MenuGrid({ active }) {
  const sections = active.sections;

  // Multi-section menus: one column per section (2 cols)
  if (sections.length >= 2) {
    return (
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2"
      >
        {sections.map((section) => (
          <div key={section.title} className="space-y-1.5">
            <div className="data-label mb-3">{section.title}</div>
            <div className="space-y-1.5">
              {section.items.map((entry) => (
                <motion.div key={entry.label} variants={itemV}>
                  <MegaCard entry={entry} />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    );
  }

  // Single-section menus: balanced 2–3 columns under one header
  const { title, items } = sections[0];
  const cols = items.length >= 6 || items.length === 3 ? 3 : 2;
  const gridCls = cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  const per = Math.ceil(items.length / cols);
  const groups = [];
  for (let i = 0; i < items.length; i += per) groups.push(items.slice(i, i + per));

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
      <div className="data-label">{title}</div>
      <div className={`grid gap-6 ${gridCls}`}>
        {groups.map((group, gi) => (
          <div key={gi} className="space-y-1.5">
            {group.map((entry) => (
              <motion.div key={entry.label} variants={itemV}>
                <MegaCard entry={entry} />
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ---------- Shared mega panel — anchored to the navbar, viewport-safe ---------- */
function SharedMegaPanel({ active, instantClose, onEnter, onClose }) {
  // On route navigation we skip AnimatePresence entirely so the panel unmounts
  // instantly (no exit animation lingering over the new page). Hover open/close
  // still goes through AnimatePresence for the animated transition.
  const content = active && (
    <motion.div
      key={active.label}
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.99 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="px-6 pt-3 lg:px-8"
    >
      <div
        className="mx-auto w-[1040px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border p-6 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
        style={{ background: "hsl(var(--navy-base) / 0.97)", borderColor: "hsl(var(--aurora-line) / 0.12)" }}
      >
        <div className="neural-rule neural-rule-glow mb-5" />
        <MenuGrid active={active} />
      </div>
    </motion.div>
  );
  return (
    <div className="absolute inset-x-0 top-full z-50" onMouseEnter={onEnter} onClick={onClose}>
      {instantClose ? content : <AnimatePresence mode="wait">{content}</AnimatePresence>}
    </div>
  );
}

/* ---------- Nav trigger ---------- */
function NavTrigger({ item, active, onHover }) {
  const open = active;
  return (
    <div onMouseEnter={() => onHover(item)}>
      <Link
        to={item.href}
        className="group relative flex items-center gap-1 px-3.5 py-2 text-sm font-medium tracking-tight transition-colors duration-300"
        style={{ color: open ? "hsl(var(--aurora-cyan))" : "hsl(var(--navy-text))" }}
      >
        {item.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
        <span
          className="absolute inset-x-3.5 bottom-0.5 h-px origin-center scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          style={{ background: "hsl(var(--aurora-cyan))" }}
        />
      </Link>
    </div>
  );
}

function NavLink({ item }) {
  const location = useLocation();
  const isActive = location.pathname === item.href;
  return (
    <Link
      to={item.href}
      className="group relative flex items-center px-3.5 py-2 text-sm font-medium tracking-tight transition-colors duration-300"
      style={{ color: isActive ? "hsl(var(--navy-heading))" : "hsl(var(--navy-text))" }}
    >
      {item.label}
      <span
        className="absolute inset-x-3.5 bottom-0.5 h-px origin-center scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        style={{ background: "hsl(var(--aurora-cyan))" }}
      />
      {isActive && (
        <span className="absolute -bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-nexus-highlight animate-breathe" />
      )}
    </Link>
  );
}

/* ---------- Mobile drawer ---------- */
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
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[70] h-full w-[88%] max-w-sm overflow-y-auto bg-nexus-bg lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-nexus-border p-5">
              <Logo variant="nav" className="h-[40px]" />
              <button onClick={onClose} className="rounded-lg p-2 text-nexus-subtext hover:bg-white/5">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              {navigation.map((item) => (
                <MobileItem key={item.label} item={item} onClose={onClose} />
              ))}
              <div className="mt-4 space-y-2 border-t border-nexus-border pt-4">
                <Link to="/company/contact" onClick={onClose} className="btn-aurora block w-full rounded-full px-4 py-3 text-center text-sm font-medium">
                  Let's talk
                </Link>
                <Link to="/company/contact" onClick={onClose} className="block w-full rounded-full border border-nexus-cyan px-4 py-3 text-center text-sm font-medium text-nexus-cyan transition-colors hover:bg-nexus-cyan/10">
                  Contact
                </Link>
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
      <Link to={item.href} onClick={onClose} className="block border-b border-nexus-border/60 px-2 py-3 text-sm font-medium text-nexus-subtext">
        {item.label}
      </Link>
    );
  }
  return (
    <div className="border-b border-nexus-border/60">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-2 py-3 text-sm font-medium text-nexus-subtext">
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="space-y-1 pb-3 pl-4">
              {item.sections.map((s) =>
                s.items.map((entry) => (
                  <Link key={entry.label} to={entry.href} onClick={onClose} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-nexus-muted hover:bg-white/5 hover:text-nexus-cyan">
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

/* ---------- Navbar ---------- */
export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [instantClose, setInstantClose] = useState(false);
  const closeTimer = useRef();
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open mega menu immediately on route change (no exit animation,
  // so it never lingers over the newly navigated page). Hover-open/close still
  // use the normal animated transition via the instantClose flag below.
  // Close any open mega menu immediately on route change (no exit animation,
  // so it never lingers over the newly navigated page). Hover-open/close still
  // use the normal animated transition via the instantClose flag below.
  useEffect(() => {
    clearTimeout(closeTimer.current);
    setInstantClose(true);
    setActiveMenu(null);
  }, [location.pathname]);

  // Close the mega menu on Escape, click outside the header, or page scroll.
  useEffect(() => {
    if (!activeMenu) return;
    const close = () => {
      clearTimeout(closeTimer.current);
      setInstantClose(false);
      setActiveMenu(null);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) close();
    };
    const onScroll = () => close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeMenu]);

  const openMenu = (item) => {
    clearTimeout(closeTimer.current);
    setInstantClose(false);
    setActiveMenu(item);
  };
  const cancelClose = () => clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMenu(null), 160);
  };
  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    setInstantClose(false);
    setActiveMenu(null);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        style={{
          backgroundColor: scrolled ? "hsl(var(--navy-base) / 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid hsl(var(--aurora-line) / 0.10)" : "1px solid transparent",
          boxShadow: scrolled ? "0 10px 40px rgba(0,0,0,0.35)" : "none",
        }}
      >
        <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between pl-4 pr-6 lg:pl-5 lg:pr-8">
          {/* Logo */}

          <Link to="/" aria-label="NexusIQ Solutions home" className="flex h-full items-center -ml-2 lg:-ml-3">
            <Logo variant="nav" className="h-[26px] lg:h-[29px] xl:h-[32px] 2xl:h-[34px]" />
          </Link>

          {/* Center nav */}
          <nav className="hidden items-center lg:flex">
            {navigation.map((item) =>
              item.type === "link" ? (
                <NavLink key={item.label} item={item} />
              ) : (
                <NavTrigger key={item.label} item={item} active={activeMenu?.label === item.label} onHover={openMenu} />
              )
            )}
          </nav>

          {/* CTAs */}
          <div className="hidden items-center gap-3 lg:flex" onMouseEnter={scheduleClose}>
            <Link
              to="/company/contact"
              className="rounded-full border border-nexus-cyan px-4 py-2 text-sm font-medium text-nexus-cyan transition-colors duration-300 hover:bg-nexus-cyan/10"
            >
              Contact
            </Link>
            <Link to="/company/contact">
              <MagneticButton className="btn-aurora group relative overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium">
                Let's talk
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </MagneticButton>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-nexus-subtext lg:hidden" aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Shared mega panel — centered to navbar container, never overflows */}
        <SharedMegaPanel active={activeMenu} instantClose={instantClose} onEnter={cancelClose} onClose={closeMenu} />
      </header>
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}