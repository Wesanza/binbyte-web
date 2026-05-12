/* eslint-disable @next/next/no-img-element */
/**
 * EPIC 1 — Story 2.1 + 2.2: Navbar + Dropdown
 * - Floating pill card design (inset, rounded, bordered) matching Topanga reference
 * - Products + Services MEGA-dropdowns — HOVER triggered
 *   - Two link columns + featured panel (Topanga layout)
 *   - Background texture matches HeroSection diagonal hatch
 *   - Border color = var(--bb-dark-surface)
 * - Click-outside + Escape to close as fallback
 * - Mobile hamburger with accordion (click-based)
 * - Fully accessible: aria-expanded, aria-haspopup, keyboard nav
 */
"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge  from "@/components/ui/Badge";
import { NAV_PRODUCTS, NAV_SERVICES } from "@/lib/constants";

type DropdownKey = "products" | "services" | null;

function cn(...c: (string | false | undefined)[]) { return c.filter(Boolean).join(" "); }

/* ── Shared diagonal hatch bg — mirrors HeroSection (visible on light bg) ── */
const HATCH_BG = `repeating-linear-gradient(
  -45deg,
  transparent,
  transparent 1px,
  rgba(15, 30, 24, 0.04) 1px,
  rgba(15, 30, 24, 0.04) 2px
)`;




/* ── Shared mega-dropdown shell ── */
function MegaShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 overflow-hidden rounded-2xl"
      style={{
        width:           "860px",
        backgroundImage: HATCH_BG,
        backgroundColor: "var(--bb-mint-whisper, #EEF5ED)",
        border:          "1px solid var(--bb-dark-surface)",
        boxShadow:       "0 24px 64px rgba(0,0,0,0.30)",

        //         backgroundImage: `repeating-linear-gradient(
        //   -45deg,
        //   transparent,
        //   transparent 4px,
        //   rgba(15, 30, 24, 0.025) 4px,
        //   rgba(15, 30, 24, 0.025) 5px
        // )`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Link item used inside both dropdowns ── */
function MegaLink({
  href,
  name,
  description,
  badge,
  onClose,
}: {
  href:        string;
  name:        string;
  description: string;
  badge?:      React.ReactNode;
  onClose:     () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="group flex flex-col gap-1.5 rounded-xl px-4 py-4 transition-colors duration-150"
      onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "rgba(44,87,57,0.07)")}
      onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "")}
    >
      <div className="flex items-center gap-2">
        <span
          className=" text-body-md font-bold leading-tight"
          style={{ color: "var(--bb-deep-forest, #2C5739)" }}
        >
          {name}
        </span>
        {badge}
      </div>
      <p
        className=" text-xs leading-relaxed"
        style={{ color: "var(--bb-forest, #417A52)" }}
      >
        {description}
      </p>
    </Link>
  );
}

/* ── Products mega-dropdown ── */
function ProductsDropdown({ onClose }: { onClose: () => void }) {
  const half     = Math.ceil(NAV_PRODUCTS.length / 2);
  const colA     = NAV_PRODUCTS.slice(0, half);
  const colB     = NAV_PRODUCTS.slice(half);
  const featured = NAV_PRODUCTS.find(p => p.status === "live") ?? NAV_PRODUCTS[0];

  return (
    <MegaShell>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 280px" }}>

        {/* Column A */}
        <div className="border-r p-6" style={{ borderColor: "rgba(44,87,57,0.15)" }}>
          <p className="mb-4 px-4  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-forest)", opacity: 0.55 }}>
            Platforms
          </p>
          <div className="space-y-1">
            {colA.map(p => (
              <MegaLink
                key={p.href}
                href={p.href}
                name={p.name}
                description={p.description}
                onClose={onClose}
                // badge={
                //   <span
                //     className=" text-[9px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                //     style={{
                //       backgroundColor: p.status === "live"
                //         ? "rgba(65,122,82,0.15)"
                //         : "rgba(232,160,32,0.15)",
                //       color: p.status === "live" ? "var(--bb-forest)" : "var(--bb-amber)",
                //     }}
                //   >
                //     {p.status === "live" ? "LIVE" : "DEV"}
                //   </span>
                // }
              />
            ))}
          </div>
        </div>

        {/* Column B */}
        <div className="border-r p-6" style={{ borderColor: "rgba(44,87,57,0.15)" }}>
          <p className="mb-4 px-4  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-forest)", opacity: 0.55 }}>
            Tools
          </p>
          <div className="space-y-1">
            {colB.map(p => (
              <MegaLink
                key={p.href}
                href={p.href}
                name={p.name}
                description={p.description}
                onClose={onClose}
                // badge={
                //   <span
                //     className=" text-[9px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                //     style={{
                //       backgroundColor: p.status === "live"
                //         ? "rgba(65,122,82,0.15)"
                //         : "rgba(232,160,32,0.15)",
                //       color: p.status === "live" ? "var(--bb-forest)" : "var(--bb-amber)",
                //     }}
                //   >
                //     {p.status === "live" ? "LIVE" : "DEV"}
                //   </span>
                // }
              />
            ))}
          </div>
        </div>

        {/* Featured panel */}
        <div
          className="flex flex-col p-6"
          style={{ backgroundColor: "rgba(44,87,57,0.06)" }}
        >
          <p className="mb-4  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-forest)", opacity: 0.55 }}>
            Featured
          </p>

          <Link
            href={featured.href}
            onClick={onClose}
            className="group mb-auto flex flex-col gap-3 rounded-xl border p-4 transition-all duration-150"
            style={{ borderColor: "rgba(44,87,57,0.2)", backgroundColor: "rgba(255,255,255,0.5)" }}
            onMouseEnter={(e: { currentTarget: { style: { borderColor: string; backgroundColor: string; }; }; }) => {
              e.currentTarget.style.borderColor       = "var(--bb-forest)";
              e.currentTarget.style.backgroundColor   = "rgba(255,255,255,0.8)";
            }}
            onMouseLeave={(e: { currentTarget: { style: { borderColor: string; backgroundColor: string; }; }; }) => {
              e.currentTarget.style.borderColor       = "rgba(44,87,57,0.2)";
              e.currentTarget.style.backgroundColor   = "rgba(255,255,255,0.5)";
            }}
          >
            <div
              className="flex h-16 w-full items-center justify-center rounded-lg  text-2xl font-bold"
              style={{ backgroundColor: "var(--bb-deep-forest)", color: "var(--bb-sage-mist, #CDE3D1)", letterSpacing: "-0.04em" }}
            >
              {featured.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <p className=" text-sm font-bold" style={{ color: "var(--bb-deep-forest)" }}>
                {featured.name}
              </p>
              <p className="mt-1  text-xs leading-relaxed" style={{ color: "var(--bb-forest)" }}>
                {featured.description}
              </p>
            </div>
          </Link>

          <Link
            href="/products"
            onClick={onClose}
            className="mt-5 flex items-center justify-between rounded-xl px-4 py-3  text-xs font-semibold tracking-widest uppercase transition-all duration-150"
            style={{ backgroundColor: "var(--bb-deep-forest)", color: "var(--bb-sage-mist, #CDE3D1)" }}
            onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "var(--bb-forest)")}
            onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "var(--bb-deep-forest)")}
          >
            <span>See All Products</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: "var(--bb-fern)", color: "#fff" }}>
              <ArrowRight size={10} strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>
    </MegaShell>
  );
}

/* ── Services mega-dropdown ── */
function ServicesDropdown({ onClose }: { onClose: () => void }) {
  const half = Math.ceil(NAV_SERVICES.length / 2);
  const colA = NAV_SERVICES.slice(0, half);
  const colB = NAV_SERVICES.slice(half);

  return (
    <MegaShell>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 260px" }}>

        {/* Column A */}
        <div className="border-r p-4" style={{ borderColor: "var(--bb-dark-surface)" }}>
          <p className="mb-3 px-3  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-fern)", opacity: 0.7 }}>
            Build
          </p>
          <div className="space-y-0.5">
            {colA.map(s => (
              <MegaLink
                key={s.name}
                href={s.href}
                name={s.name}
                description={s.description}
                onClose={onClose}
                badge={"highlight" in s && s.highlight
                  ? <Badge variant="amber">NEW</Badge>
                  : undefined
                }
              />
            ))}
          </div>
        </div>

        {/* Column B */}
        <div className="border-r p-4" style={{ borderColor: "var(--bb-dark-surface)" }}>
          <p className="mb-3 px-3  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-fern)", opacity: 0.7 }}>
            Grow
          </p>
          <div className="space-y-0.5">
            {colB.map(s => (
              <MegaLink
                key={s.name}
                href={s.href}
                name={s.name}
                description={s.description}
                onClose={onClose}
                badge={"highlight" in s && s.highlight
                  ? <Badge variant="amber">NEW</Badge>
                  : undefined
                }
              />
            ))}
          </div>
        </div>

        {/* Why BinByte panel */}
        <div
          className="flex flex-col p-5"
          style={{ backgroundColor: "rgba(255,255,255,0.02)" }}
        >
          <p className="mb-3  text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--bb-fern)", opacity: 0.7 }}>
            Why BinByte
          </p>

          <div className="mb-auto space-y-3">
            {[
              { stat: "4+",   label: "Years shipping production software" },
              { stat: "5",    label: "Products live across East Africa" },
              { stat: "100%", label: "Built for African market realities" },
            ].map(({ stat, label }) => (
              <div key={stat} className="flex items-start gap-3">
                <span
                  className="font-display text-xl font-bold leading-none"
                  style={{ color: "var(--bb-lime)" }}
                >
                  {stat}
                </span>
                <p className=" text-label leading-snug" style={{ color: "var(--bb-sage-mid)" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="/services"
            onClick={onClose}
            className="mt-5 flex items-center justify-between rounded-xl px-3 py-2.5  text-xs font-semibold tracking-wide transition-colors duration-150"
            style={{
              backgroundColor: "var(--bb-dark-surface)",
              color:           "var(--bb-fern)",
            }}
            onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "var(--bb-forest)")}
            onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "var(--bb-dark-surface)")}
          >
            <span>SEE ALL SERVICES</span>
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--bb-fern)", color: "var(--bb-dark-bg)" }}
            >
              <ArrowRight size={10} strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>
    </MegaShell>
  );
}

/* ── Hover-aware nav item wrapper ── */
function HoverDropdownItem({
  label,
  dropdownKey,
  activeDropdown,
  setActiveDropdown,
  isActive,
  children,
}: {
  label:             string;
  dropdownKey:       DropdownKey;
  activeDropdown:    DropdownKey;
  setActiveDropdown: (k: DropdownKey) => void;
  isActive:          boolean;
  children:          React.ReactNode;
}) {
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setActiveDropdown(dropdownKey);
  };
  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  const isOpen = activeDropdown === dropdownKey;

  return (
    <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setActiveDropdown(isOpen ? null : dropdownKey)}
        className="flex items-center gap-1  text-sm transition-colors duration-150"
        style={{ color: isActive ? "var(--bb-mint)" : "var(--bb-sage-mid)" }}
        onMouseEnter={e => (e.currentTarget.style.color = "var(--bb-mint)")}
        onMouseLeave={e => (e.currentTarget.style.color = isActive ? "var(--bb-mint)" : "var(--bb-sage-mid)")}
      >
        {label}
        <ChevronDown
          size={13}
          strokeWidth={2.5}
          className={cn("transition-transform duration-200", isOpen && "rotate-180")}
        />
      </button>
      {isOpen && children}
    </div>
  );
}

/* ── Main Navbar ── */
export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);
  const navRef   = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (navRef.current && !navRef.current.contains(e.target as Node)) {
      setActiveDropdown(null);
    }
  }, []);
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setActiveDropdown(null); setMobileOpen(false); }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full px-4 pt-3 pb-2"
    >

          {/* style={{ backgroundColor: "var(--bb-dark-surface)", border: "1px solid var(--bb-dark-border)" }} */}


      {/* Floating pill */}
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300"
        style={{
          backgroundColor:      scrolled
            ? "rgba(13,31,21,0.97)"
            : "rgba(13,31,21,0.97)",
          border:               "1px solid var(--bb-dark-border)",
          backdropFilter:       "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow:            scrolled
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "0 4px 24px rgba(0,0,0,0.25)",
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2  text-[17px] font-bold tracking-tight"
          style={{ color: "var(--bb-mint)" }}
        >
          <img src="/binbyte_logo.svg" alt="BinByte logo" className="h-10 w-10" />
          BINBYTE
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          <HoverDropdownItem
            label="Products"
            dropdownKey="products"
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            isActive={isActive("/products")}
          >
            <ProductsDropdown onClose={() => setActiveDropdown(null)} />
          </HoverDropdownItem>

          <HoverDropdownItem
            label="Services"
            dropdownKey="services"
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            isActive={isActive("/services")}
          >
            <ServicesDropdown onClose={() => setActiveDropdown(null)} />
          </HoverDropdownItem>

          <Link
            href="/about"
            className=" text-sm transition-colors duration-150"
            style={{ color: isActive("/about") ? "var(--bb-mint)" : "var(--bb-sage-mid)" }}
            onMouseEnter={(e: { currentTarget: { style: { color: string; }; }; }) => (e.currentTarget.style.color = "var(--bb-mint)")}
            onMouseLeave={(e: { currentTarget: { style: { color: string; }; }; }) => (e.currentTarget.style.color = isActive("/about") ? "var(--bb-mint)" : "var(--bb-sage-mid)")}
          >
            About
          </Link>

          <Link
            href="/contact"
            className=" text-sm transition-colors duration-150"
            style={{ color: isActive("/contact") ? "var(--bb-mint)" : "var(--bb-sage-mid)" }}
            onMouseEnter={(e: { currentTarget: { style: { color: string; }; }; }) => (e.currentTarget.style.color = "var(--bb-mint)")}
            onMouseLeave={(e: { currentTarget: { style: { color: string; }; }; }) => (e.currentTarget.style.color = isActive("/contact") ? "var(--bb-mint)" : "var(--bb-sage-mid)")}
          >
            Contact
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" as="a" href="/contact">
            Get in Touch
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors lg:hidden"
          style={{ borderColor: "var(--bb-dark-border)", color: "var(--bb-mint)" }}
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border"
          style={{
            backgroundImage: HATCH_BG,
            backgroundColor: "var(--bb-dark-bg)",
            borderColor:     "var(--bb-dark-surface)",
            boxShadow:       "0 16px 48px rgba(0,0,0,0.5)",
          }}
        >
          <div className="space-y-1 px-4 py-4">

            {/* Products accordion */}
            <div>
              <button
                onClick={() => setMobileExpanded(p => p === "products" ? null : "products")}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3  text-sm font-medium"
                style={{ color: "var(--bb-mint)" }}
              >
                Products
                <ChevronDown size={14} className={cn("transition-transform", mobileExpanded === "products" && "rotate-180")} />
              </button>
              {mobileExpanded === "products" && (
                <div className="mb-2 ml-3 space-y-1 border-l pl-4" style={{ borderColor: "var(--bb-dark-surface)" }}>
                  {NAV_PRODUCTS.map(p => (
                    <Link
                      key={p.href}
                      href={p.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors"
                      onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)")}
                      onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "")}
                    >
                      <span className=" text-sm" style={{ color: "var(--bb-mint)" }}>{p.name}</span>
                      {/* <Badge variant={p.status === "live" ? "live" : "dev"}>
                        {p.status === "live" ? "LIVE" : "IN DEV"}
                      </Badge> */}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Services accordion */}
            <div>
              <button
                onClick={() => setMobileExpanded(p => p === "services" ? null : "services")}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3  text-sm font-medium"
                style={{ color: "var(--bb-mint)" }}
              >
                Services
                <ChevronDown size={14} className={cn("transition-transform", mobileExpanded === "services" && "rotate-180")} />
              </button>
              {mobileExpanded === "services" && (
                <div className="mb-2 ml-3 space-y-1 border-l pl-4" style={{ borderColor: "var(--bb-dark-surface)" }}>
                  {NAV_SERVICES.map(s => (
                    <Link
                      key={s.name}
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5  text-sm transition-colors"
                      style={{ color: "var(--bb-mint)" }}
                      onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)")}
                      onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; }; }; }) => (e.currentTarget.style.backgroundColor = "")}
                    >
                      {s.name}
                      {"highlight" in s && s.highlight && (
                        <span className="ml-2  text-xs" style={{ color: "var(--bb-amber)" }}>NEW</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-3  text-sm font-medium"
              style={{ color: "var(--bb-mint)" }}>
              About
            </Link>

            <Link href="/contact" onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-3  text-sm font-medium"
              style={{ color: "var(--bb-mint)" }}>
              Contact
            </Link>

            <div className="border-t pt-4" style={{ borderColor: "var(--bb-dark-surface)" }}>
              <Button variant="primary" size="md" as="a" href="/contact" className="w-full justify-center">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}