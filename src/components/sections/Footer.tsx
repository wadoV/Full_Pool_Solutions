// src/components/sections/Footer.tsx
import Link from "next/link";
import { Phone, Mail, MapPin, Shield, Award, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/[0.08]">
      <div className="max-w-content mx-auto px-5 md:px-10 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div
              className="text-xl font-semibold text-white mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Full Pool{" "}
              <span className="text-aqua italic">Solutions</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Licensed, insured, and DOH-compliant pool maintenance for
              residential and commercial buildings across New York City.
              Trusted by 200+ buildings across all five boroughs.
            </p>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Shield size={12} className="text-aqua" />
                <span
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                  className="tracking-wide"
                >
                  NYS CPO Certified
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Award size={12} className="text-aqua" />
                <span
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                  className="tracking-wide"
                >
                  NYC DOH Registered
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Shield size={12} className="text-aqua" />
                <span
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                  className="tracking-wide"
                >
                  $5M Liability Insurance
                </span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="text-overline-dark mb-5">Navigation</div>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/property-managers", label: "Property Managers" },
                { href: "/pricing", label: "Pricing" },
                { href: "/#quote", label: "Get a Quote" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/40 text-sm hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-overline-dark mb-5">Contact</div>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="tel:+12125550100"
                  className="flex items-center gap-2 text-white/40 text-sm hover:text-white/70 transition-colors"
                >
                  <Phone size={13} className="text-aqua flex-shrink-0" />
                  <span>(212) 555-0100</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:service@fullpoolnyc.com"
                  className="flex items-center gap-2 text-white/40 text-sm hover:text-white/70 transition-colors"
                >
                  <Mail size={13} className="text-aqua flex-shrink-0" />
                  <span>service@fullpoolnyc.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/40 text-sm">
                <MapPin size={13} className="text-aqua flex-shrink-0 mt-0.5" />
                <span>Serving All 5 Boroughs<br />New York City, NY</span>
              </li>
              <li className="flex items-start gap-2 text-white/40 text-sm">
                <Clock size={13} className="text-aqua flex-shrink-0 mt-0.5" />
                <div>
                  <div>Mon–Fri: 7am – 7pm</div>
                  <div>Sat–Sun: 8am – 5pm</div>
                  <div className="text-aqua/60 text-xs mt-0.5">Emergency line: 24/7</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Full Pool Solutions NYC. All rights
            reserved.
          </p>
          <p className="text-white/20 text-xs" style={{ fontFamily: "var(--font-jetbrains)" }}>
            Licensed · Insured · DOH Compliant · 15+ Years in NYC
          </p>
        </div>
      </div>
    </footer>
  );
}
