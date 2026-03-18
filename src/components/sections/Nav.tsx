// src/components/sections/Nav.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/property-managers", label: "Property Managers" },
  { href: "/pricing", label: "Pricing" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center px-5 md:px-10 lg:px-20",
        "bg-obsidian border-b transition-all duration-300",
        scrolled
          ? "border-white/15 backdrop-blur-sm"
          : "border-white/[0.08]"
      )}
    >
      <div className="max-w-content mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0" aria-label="Full Pool Solutions — Home">
          <span
            className="font-display text-xl font-semibold text-white tracking-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Full Pool{" "}
            <span className="text-aqua italic">Solutions</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          role="navigation"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "nav-link",
                pathname === link.href && "nav-link-active"
              )}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA + phone */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+12125550100"
            className="flex items-center gap-1.5 text-white/40 hover:text-white/80 transition-colors text-xs font-sans"
            aria-label="Call us at (212) 555-0100"
          >
            <Phone size={12} className="text-aqua" />
            (212) 555-0100
          </a>
          <Link href="/#quote" className="btn-primary text-sm py-2.5 px-5">
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-[72px] left-0 right-0 bg-obsidian border-b border-white/10 px-5 py-6 flex flex-col gap-4"
          role="navigation"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "nav-link text-base py-2",
                pathname === link.href && "text-white"
              )}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+12125550100"
            className="flex items-center gap-2 text-white/40 text-sm py-2"
          >
            <Phone size={14} className="text-aqua" />
            (212) 555-0100
          </a>
          <Link
            href="/#quote"
            className="btn-primary mt-2 self-start"
            onClick={() => setMobileOpen(false)}
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
