import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ChevronDown, Menu, X,
  Sparkles, Compass, ShieldCheck, Network, Handshake,
  Brain, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud, GraduationCap,
  Car, Factory, Landmark, Cpu, HeartPulse, ShoppingBag, Flame, Building2, Scale,
  Gauge, PenLine, Search, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle, Newspaper,
  Library, LayoutGrid, Mail, Briefcase,
} from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import PalettePicker from "./PalettePicker";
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

/* ---------- Mega menu panel ---------- */
const EASE_OUT = [0.16, 1, 0.3, 1];

/** Overview row at the top of a panel (the section's hub page). */
function HubLink({ entry }) {
  const location = useLocation();
  const isActive = location.pathname === entry.href;
  return (
    <Link
      to={entry.href}
      aria-current={isActive ? "page" : undefined}
      className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-nexus-tint"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-nexus-tint text-nexus-blue">
          <NavIcon name={entry.icon} />
        </span>
        <span>
          <span className="hud-readout block !text-[0.6rem]">Overview</span>
          <span className="block text-sm font-bold text-nexus-text transition-colors group-hover:text-nexus-blue">{entry.label}</span>
        </span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-nexus-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-nexus-blue" />
    </Link>
  );
}

/** One page link: icon chip and title. */
function MegaItem({ entry }) {
  const location = useLocation();
  const isActive = location.pathname === entry.href;
  return (
    <Link
      to={entry.href}
      aria-current={isActive ? "page" : undefined}
      className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-nexus-tint"
    >
      {isActive && <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-nexus-cyan" />}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nexus-tint text-nexus-blue transition-colors duration-200 group-hover:bg-nexus-card">
        <NavIcon name={entry.icon} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug text-nexus-text transition-colors duration-200 group-hover:text-nexus-blue">
          {entry.label}
        </span>
      </span>
    </Link>
  );
}

function MegaPanelBody({ active }) {
  const reduce = useReducedMotion();
  const items = active.sections.flatMap((s) => s.items);
  const [hub, ...rest] = items;
  const twoCols = rest.length > 5;

  // items rise in one after another
  const list = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.035, delayChildren: 0.04 } } };
  const row = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
  };

  return (
    <div>
      <div className="min-w-0">
        <HubLink entry={hub} />
        <div className="mx-3 my-1.5 h-px" style={{ background: "var(--nx-border)" }} />
        <motion.div
          variants={list}
          initial="hidden"
          animate="show"
          className={`grid gap-x-1 gap-y-0.5 ${twoCols ? "sm:grid-cols-2" : ""}`}
        >
          {rest.map((entry) => (
            <motion.div key={entry.href} variants={row}>
              <MegaItem entry={entry} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- Shared mega panel — anchored to the navbar, viewport-safe ---------- */
function SharedMegaPanel({ active, anchorLeft, instantClose, onEnter, onClose, panelRef, onKeyDown }) {
  const reduce = useReducedMotion();
  const [left, setLeft] = useState(16);

  // Align with the trigger; if the box would pass the right edge, sit 16px from it.
  // Measured when the new box mounts so the width is never the previous panel's.
  const boxRef = (el) => {
    if (!el) return;
    const next = Math.max(16, Math.min(anchorLeft, window.innerWidth - 16 - el.offsetWidth));
    setLeft((prev) => (prev === next ? prev : next));
  };

  // menus with many entries get a wider panel so their two columns stay comfortable
  const wide = active ? active.sections.flatMap((s) => s.items).length - 1 > 5 : false;

  // On route navigation we skip AnimatePresence entirely so the panel unmounts
  // instantly (no exit animation lingering over the new page). Hover open/close
  // still goes through AnimatePresence for the animated transition.
  const content = active && (
    <motion.div
      key={active.label}
      initial={{ opacity: 0, y: reduce ? 0 : -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -6 }}
      transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
      className="pt-2"
    >
      <div
        ref={boxRef}
        className={`relative rounded-2xl border p-3 shadow-[0_24px_60px_-24px_rgba(20,17,15,0.4)] ${
          wide ? "w-[min(600px,calc(100vw-32px))]" : "w-[min(420px,calc(100vw-32px))]"
        }`}
        style={{ background: "var(--nx-white)", borderColor: "var(--nx-border)" }}
      >
        <MegaPanelBody active={active} />
      </div>
    </motion.div>
  );
  return (
    <div
      ref={panelRef}
      role="group"
      aria-label={active ? `${active.label} menu` : undefined}
      className="absolute top-full z-50"
      style={{ left }}
      onMouseEnter={onEnter}
      onClick={onClose}
      onKeyDown={onKeyDown}
    >
      {instantClose ? content : <AnimatePresence mode="wait">{content}</AnimatePresence>}
    </div>
  );
}

/* ---------- Nav trigger ---------- */
function NavTrigger({ item, active, current, onHover, register }) {
  const open = active;
  return (
    <div onMouseEnter={(e) => onHover(item, e.currentTarget.getBoundingClientRect().left, false)}>
      <Link
        to={item.href}
        ref={(el) => register(item.label, el)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-current={current ? "page" : undefined}
        onKeyDown={(e) => {
          // keyboard users: Down arrow opens the panel and moves into it
          if (e.key === "ArrowDown") {
            e.preventDefault();
            onHover(item, e.currentTarget.getBoundingClientRect().left, true);
          }
        }}
        className="group relative flex items-center gap-1 px-3 py-1.5 text-xs sm:text-[13px] md:text-sm font-semibold tracking-tight transition-colors duration-300 whitespace-nowrap lg:px-[clamp(0.1rem,0.3vw,0.5rem)] lg:text-[clamp(10px,1.05vw,12px)] xl:px-[clamp(0.2rem,calc(1.4vw_-_0.85rem),0.38rem)] xl:text-[11px] xl:uppercase xl:tracking-[0.1em]"
        style={{ color: "var(--nx-navy)" }}
      >
        {item.label}
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        <span
          className={`absolute inset-x-3 -bottom-[1px] h-[2px] origin-center transition-transform duration-200 group-hover:scale-x-100 ${open ? "scale-x-100" : "scale-x-0"}`}
          style={{ background: "var(--nx-cyan)" }}
        />
      </Link>
    </div>
  );
}

function NavLink({ item, onEnter }) {
  const location = useLocation();
  const isActive = location.pathname === item.href;
  return (
    <Link
      to={item.href}
      onMouseEnter={onEnter}
      className="group relative flex items-center px-3 py-1.5 text-xs sm:text-[13px] md:text-sm font-semibold tracking-tight transition-colors duration-300 whitespace-nowrap lg:px-[clamp(0.1rem,0.3vw,0.5rem)] lg:text-[clamp(10px,1.05vw,12px)] xl:px-[clamp(0.2rem,calc(1.4vw_-_0.85rem),0.38rem)] xl:text-[11px] xl:uppercase xl:tracking-[0.1em]"
      style={{ color: "var(--nx-navy)" }}
    >
      {item.label}
      <span
        className={`absolute inset-x-3 -bottom-[1px] h-[2px] origin-center transition-transform duration-200 group-hover:scale-x-100 ${isActive ? "scale-x-100" : "scale-x-0"}`}
        style={{ background: "var(--nx-cyan)" }}
      />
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
            className="fixed inset-0 z-[60] bg-nexus-navy/40 lg:hidden"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent className="fixed right-0 top-0 z-[70] h-full w-[88%] max-w-sm overflow-y-auto bg-nexus-bg lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-nexus-border p-5">
              <Logo variant="nav" className="h-[40px]" />
              <button onClick={onClose} className="rounded-lg p-2 text-nexus-subtext hover:bg-nexus-surface">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              {navigation.map((item) => (
                <MobileItem key={item.label} item={item} onClose={onClose} />
              ))}
              <div className="mt-4 space-y-2 border-t border-nexus-border pt-4">
                <Link to="/company/contact" onClick={onClose} className="btn-cyan block w-full px-4 py-3 text-center text-sm md:text-base font-medium">
                  Let's talk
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
      <Link to={item.href} onClick={onClose} className="block border-b border-nexus-border/60 px-2 py-3 text-sm md:text-base font-bold text-nexus-subtext">
        {item.label}
      </Link>
    );
  }
  return (
    <div className="border-b border-nexus-border/60">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-2 py-3 text-sm md:text-base font-bold text-nexus-subtext">
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="space-y-1 pb-3 pl-4">
              {item.sections.map((s) =>
                s.items.map((entry) => (
                  <Link key={entry.label} to={entry.href} onClick={onClose} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-nexus-muted hover:bg-nexus-surface hover:text-nexus-blue">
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
  const [anchorLeft, setAnchorLeft] = useState(16);
  const closeTimer = useRef();
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const triggers = useRef({});
  const focusPanel = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  // keyboard open: once the panel has mounted, move focus to its first link
  useEffect(() => {
    if (activeMenu && focusPanel.current) {
      focusPanel.current = false;
      const id = requestAnimationFrame(() => panelRef.current?.querySelector("a")?.focus());
      return () => cancelAnimationFrame(id);
    }
    return undefined;
  }, [activeMenu]);

  const openMenu = (item, left = 16, viaKeyboard = false) => {
    clearTimeout(closeTimer.current);
    setInstantClose(false);
    setAnchorLeft(left);
    focusPanel.current = viaKeyboard;
    setActiveMenu(item);
  };
  const register = (label, el) => { triggers.current[label] = el; };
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

  // arrow keys move through the open panel; Esc closes it and hands focus back to its trigger
  const onPanelKeyDown = (e) => {
    const links = [...(panelRef.current?.querySelectorAll("a") ?? [])];
    const i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length]?.focus(); }
    else if (e.key === "Escape") { const t = triggers.current[activeMenu?.label]; closeMenu(); t?.focus(); }
    else if (e.key === "Tab") { closeMenu(); }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        style={{
          backgroundColor: scrolled ? "var(--nx-glass-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
          borderBottom: scrolled ? "1px solid var(--nx-glass-border)" : "1px solid transparent",
          boxShadow: scrolled ? "var(--nx-glass-shadow)" : "none",
        }}
      >
        <div className="page-container flex h-[56px] sm:h-[60px] flex-nowrap items-center justify-between">
          {/* Logo */}

          <Link to="/" aria-label="NexusIQ Solutions home" className="flex h-full shrink-0 items-center">
            <Logo variant="nav" className="h-[22px] sm:h-[24px] lg:h-[26px]" />
          </Link>

          {/* Center nav */}
          <nav className="nav-pill my-auto hidden h-[42px] items-center lg:flex">
            {navigation.map((item) =>
              item.type === "link" ? (
                <NavLink key={item.label} item={item} onEnter={scheduleClose} />
              ) : (
                <NavTrigger
                  key={item.label}
                  item={item}
                  active={activeMenu?.label === item.label}
                  current={location.pathname === item.href || location.pathname.startsWith(item.href.replace(/\/$/, "") + "/")}
                  onHover={openMenu}
                  register={register}
                />
              )
            )}
          </nav>

          {/* CTAs */}
          <div className="hidden h-full items-center gap-3 lg:flex" onMouseEnter={scheduleClose}>
            <PalettePicker />
            <ThemeToggle />
            <Link to="/company/contact">
              <MagneticButton className="btn-cyan group relative overflow-hidden whitespace-nowrap px-4 py-2 text-xs sm:text-sm font-semibold">
                Let's talk
              </MagneticButton>
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-1 lg:hidden">
            <PalettePicker />
            <ThemeToggle />
            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-1.5 text-nexus-subtext" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Shared mega panel — centered to navbar container, never overflows */}
        <SharedMegaPanel
          active={activeMenu}
          anchorLeft={anchorLeft}
          instantClose={instantClose}
          onEnter={cancelClose}
          onClose={closeMenu}
          panelRef={panelRef}
          onKeyDown={onPanelKeyDown}
        />
      </header>
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
