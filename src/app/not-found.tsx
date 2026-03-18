// src/app/not-found.tsx
import Link from "next/link";
import { ArrowRight, Waves } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-5">
      <div className="text-center max-w-lg">
        {/* Icon */}
        <div className="w-20 h-20 rounded-2xl bg-aqua/10 border border-aqua/20 flex items-center justify-center mx-auto mb-8">
          <Waves size={36} className="text-aqua" />
        </div>

        {/* Error code */}
        <div
          className="text-[120px] font-light text-white/[0.06] leading-none mb-0 select-none"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          404
        </div>

        {/* Copy */}
        <h1
          className="text-4xl font-semibold text-white mb-4 -mt-6"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Page Not{" "}
          <span className="text-aqua italic">Found</span>
        </h1>
        <p className="text-white/45 text-base leading-relaxed mb-10 font-sans">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to where you need to be.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home <ArrowRight size={15} />
          </Link>
          <Link href="/#quote" className="btn-secondary">
            Get a Quote
          </Link>
        </div>

        {/* Nav links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {[
            { href: "/services", label: "Services" },
            { href: "/pricing", label: "Pricing" },
            { href: "/property-managers", label: "Property Managers" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/30 hover:text-white/70 text-sm font-sans transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
