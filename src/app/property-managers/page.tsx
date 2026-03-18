// src/app/property-managers/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2, CheckCircle, ArrowRight, LayoutDashboard,
  Receipt, UserCheck, CalendarDays, FileText, Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "For Property Managers",
  description:
    "Full Pool Solutions is built for NYC property managers. Portfolio billing, dedicated account management, and DOH compliance across all your buildings.",
};

const painPoints = [
  {
    pain: "A different unnamed technician every visit",
    solution: "Named technicians assigned to your buildings. You're notified before every visit who's coming.",
  },
  {
    pain: "No proof the work was actually done",
    solution: "Timestamped photo reports with water readings delivered same-day after every visit.",
  },
  {
    pain: "Separate invoices from multiple vendors",
    solution: "One consolidated monthly invoice across your entire portfolio.",
  },
  {
    pain: "No one managing DOH compliance for you",
    solution: "We own your DOH compliance picture — logs, protocols, signage, and inspection readiness.",
  },
  {
    pain: "Seasonal booking chaos every May",
    solution: "Priority scheduling locked in writing before April 1st. Memorial Day openings guaranteed.",
  },
  {
    pain: "Contracts you can't get out of",
    solution: "Month-to-month available. 30-day cancellation. No exit penalties.",
  },
];

const portfolioFeatures = [
  {
    icon: <UserCheck size={22} />,
    title: "Dedicated Account Manager",
    desc: "One named contact who knows every building in your portfolio. Direct line, not a support queue.",
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: "Portfolio Visit Dashboard",
    desc: "View all visits, water chemistry reports, and upcoming schedules across every property in one place.",
  },
  {
    icon: <Receipt size={22} />,
    title: "Consolidated Billing",
    desc: "One invoice per month covering every building, broken down by property for easy bookkeeping.",
  },
  {
    icon: <CalendarDays size={22} />,
    title: "Coordinated Scheduling",
    desc: "We synchronize service dates across your buildings to minimize your administrative overhead.",
  },
  {
    icon: <FileText size={22} />,
    title: "DOH-Ready Documentation",
    desc: "Every property's compliance records maintained and available for unannounced inspections.",
  },
  {
    icon: <Phone size={22} />,
    title: "Emergency Escalation",
    desc: "Portfolio clients get a dedicated emergency line with priority dispatch across all their buildings.",
  },
];

const process = [
  {
    step: "01",
    title: "Portfolio Assessment",
    desc: "We audit each building's pool setup, current compliance status, and service history. Usually 48 hours.",
  },
  {
    step: "02",
    title: "Transparent Proposal",
    desc: "One itemized proposal covering all properties. Per-building breakdown. No hidden fees. No surcharges.",
  },
  {
    step: "03",
    title: "Technician Assignment",
    desc: "Named technicians assigned to each building. You receive bios and photos before first service.",
  },
  {
    step: "04",
    title: "Ongoing Reporting",
    desc: "Monthly account review with your dedicated manager. Quarterly compliance audits included.",
  },
];

export default function PropertyManagersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-[72px]">
        <div className="section-inner section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-7">
              <div className="eyebrow eyebrow-dark">
                <span className="text-overline-dark">For Property Managers</span>
              </div>
              <h1 className="text-display text-white leading-none">
                Your Buildings.{" "}
                <span className="text-display-italic">Our Accountability.</span>
              </h1>
              <p className="text-white/55 text-lg leading-relaxed">
                Full Pool Solutions is built for property managers overseeing multiple NYC buildings.
                One team, one invoice, one point of contact — with named technicians,
                DOH compliance handled, and documented proof of every visit.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/#quote" className="btn-primary">
                  Request a Portfolio Quote <ArrowRight size={16} />
                </Link>
                <Link href="#how-it-works" className="btn-secondary">
                  How It Works
                </Link>
              </div>
              <p className="text-white/30 text-xs font-sans">
                Portfolio pricing available for 3+ properties · 30-day cancellation
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "200+", label: "Buildings in our network", sub: "Across all 5 boroughs" },
                { num: "98%", label: "Client retention rate", sub: "Year over year" },
                { num: "4 hrs", label: "Emergency response SLA", sub: "7 days a week" },
                { num: "100%", label: "DOH compliance rate", sub: "Zero inspection failures" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/[0.05] border border-white/10 rounded-lg p-5"
                >
                  <div
                    className="text-3xl font-semibold text-white mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {s.num}
                  </div>
                  <div className="text-white/60 text-xs font-sans font-medium mb-1">{s.label}</div>
                  <div className="text-white/30 text-xs font-sans">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pain → Solution grid */}
      <section className="bg-obsidian section-padding">
        <div className="section-inner">
          <div className="eyebrow eyebrow-dark mb-3">
            <span className="text-overline-dark">What We Fix</span>
          </div>
          <h2 className="text-h1 text-white mb-3">
            Every Pain Point. <span className="text-aqua italic">Solved.</span>
          </h2>
          <p className="text-white/40 max-w-lg mb-12 text-sm leading-relaxed">
            These are the six problems we hear from every property manager before they switch to Full Pool Solutions.
          </p>

          <div className="space-y-3">
            {painPoints.map((p) => (
              <div
                key={p.pain}
                className="grid md:grid-cols-2 gap-0 rounded-lg overflow-hidden border border-white/[0.07]"
              >
                <div className="bg-white/[0.03] px-6 py-5 flex items-start gap-3">
                  <span className="text-red-400 mt-0.5 flex-shrink-0 text-base">✕</span>
                  <p className="text-white/55 text-sm font-sans">{p.pain}</p>
                </div>
                <div className="bg-aqua/[0.06] border-l border-aqua/20 px-6 py-5 flex items-start gap-3">
                  <CheckCircle size={14} className="text-aqua mt-0.5 flex-shrink-0" />
                  <p className="text-white/75 text-sm font-sans">{p.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio features */}
      <section className="bg-cream section-padding">
        <div className="section-inner">
          <div className="eyebrow mb-3">
            <span className="text-overline">Portfolio Tier</span>
          </div>
          <h2 className="text-h1 text-obsidian mb-3">
            Built for Managers with{" "}
            <span className="italic" style={{ fontFamily: "var(--font-cormorant)" }}>
              Multiple Properties
            </span>
          </h2>
          <p className="text-slate-muted text-sm leading-relaxed max-w-xl mb-12">
            The Portfolio tier is available for property managers with 3 or more buildings.
            Volume pricing, dedicated support, and a level of operational visibility no other vendor provides.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioFeatures.map((f) => (
              <div
                key={f.title}
                className="bg-white border border-slate-200 rounded-lg p-6 shadow-elev-1 hover:-translate-y-0.5 hover:shadow-elev-2 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-aqua-light flex items-center justify-center text-pool-blue mb-4">
                  {f.icon}
                </div>
                <h3
                  className="text-xl font-semibold text-obsidian mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {f.title}
                </h3>
                <p className="text-slate-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-gold-light border border-gold/20 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Building2 size={24} className="text-gold flex-shrink-0" />
              <div>
                <div className="font-sans font-semibold text-obsidian text-sm">Portfolio Volume Discount</div>
                <div className="text-slate-muted text-xs mt-0.5">
                  3–5 properties: 10% · 6–10: 15% · 11+: 20% off monthly service
                </div>
              </div>
            </div>
            <Link href="/#quote" className="btn-ghost flex-shrink-0">
              Get Portfolio Pricing <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-deep-navy section-padding scroll-mt-20">
        <div className="section-inner">
          <div className="eyebrow eyebrow-dark mb-3">
            <span className="text-overline-dark">Getting Started</span>
          </div>
          <h2 className="text-h1 text-white mb-12">
            From Inquiry to{" "}
            <span className="text-aqua italic">First Service</span> in 5 Days
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-[calc(100%_+_12px)] w-[calc(100%_-_24px)] h-px bg-white/10" />
                )}
                <div
                  className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  <span className="text-aqua font-semibold text-lg">{p.step}</span>
                </div>
                <h3
                  className="text-xl font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {p.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-cream section-padding">
        <div className="section-inner max-w-3xl mx-auto text-center">
          <div
            className="text-6xl text-aqua/20 mb-2 leading-none"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            &ldquo;
          </div>
          <blockquote
            className="text-2xl font-light text-obsidian leading-relaxed mb-6 italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            After three vendors in four years, Full Pool Solutions is the first team that
            actually shows up, documents every visit, and has never once put us in a DOH violation.
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-muted font-semibold">
              S
            </div>
            <div className="text-left">
              <div className="font-sans font-semibold text-obsidian text-sm">Sandra Chen</div>
              <div className="text-slate-muted text-xs">Property Director · Metropolitan Management LLC · 12 buildings</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient section-padding">
        <div className="section-inner text-center max-w-2xl mx-auto">
          <h2
            className="text-4xl font-semibold text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Ready to Simplify Your{" "}
            <span className="text-aqua italic">Pool Operations?</span>
          </h2>
          <p className="text-white/45 mb-8 text-sm">
            Portfolio quotes typically delivered within 2 business hours.
            Volume discounts for 3+ properties.
          </p>
          <Link href="/#quote" className="btn-primary">
            Request a Portfolio Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
