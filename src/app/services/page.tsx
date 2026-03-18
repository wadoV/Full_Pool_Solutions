// src/app/services/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  Waves, FileCheck, CalendarCheck, Wrench,
  Zap, Building2, CheckCircle, ArrowRight, Shield,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service pool maintenance, DOH compliance, equipment repair, and emergency response for NYC residential and commercial buildings.",
};

const services = [
  {
    id: "maintenance",
    icon: <Waves size={28} />,
    title: "Weekly Maintenance",
    tagline: "Every visit. Every chemical. Every detail — documented.",
    description:
      "Our weekly maintenance program covers every aspect of pool health. We test and balance water chemistry, skim and vacuum, clean filters, backwash, and perform a complete equipment inspection on every visit. Each technician submits a timestamped report with water readings and photos — delivered to you the same day.",
    includes: [
      "Water chemistry testing and balancing",
      "Skimming, vacuuming, brushing",
      "Filter cleaning and backwash",
      "Pump and heater inspection",
      "Timestamped photo report after every visit",
      "Emergency flag system — we alert you before problems escalate",
    ],
  },
  {
    id: "doh",
    icon: <FileCheck size={28} />,
    title: "NYC DOH Compliance",
    tagline: "NYC's most thorough compliance program. We own it so you don't have to.",
    description:
      "The NYC Department of Health has strict requirements for commercial pool operators — water chemistry logs, fecal incident protocols, required signage, and inspection-ready documentation. Most vendors service the water. We manage the entire compliance picture, ensuring you're ready for an unannounced DOH inspection at any moment.",
    includes: [
      "NYC DOH-format water chemistry logs",
      "Fecal incident response documentation",
      "Required signage audits and replacements",
      "Pre-inspection checklist completed each visit",
      "Incident report filing support",
      "Annual permit renewal reminders",
    ],
    highlight: true,
  },
  {
    id: "opening",
    icon: <CalendarCheck size={28} />,
    title: "Opening & Closing",
    tagline: "Guaranteed Memorial Day openings. No exceptions.",
    description:
      "Every NYC property manager knows the Memorial Day panic. We eliminate it. Book your opening slot by April 1st and we guarantee your date in writing — or your next service is complimentary. Fall closings are handled with the same precision: winterization, equipment protection, and a full shutdown report.",
    includes: [
      "Spring: cover removal, equipment startup, full chemical balance",
      "Spring: first DOH-format water log of the season",
      "Fall: equipment winterization and antifreeze treatment",
      "Fall: cover installation and shutdown report",
      "Priority scheduling for clients who book before April 1st",
      "Written date guarantee with remedy clause",
    ],
  },
  {
    id: "repair",
    icon: <Wrench size={28} />,
    title: "Equipment Repair & Maintenance",
    tagline: "Certified technicians. Parts on hand. Same-visit repairs.",
    description:
      "When equipment fails, every hour the pool is down is a complaint. Our technicians are certified on major pump, filter, heater, and automation brands and carry a comprehensive parts inventory. Most repairs are completed on the same visit as diagnosis, with no additional trip fees.",
    includes: [
      "Pump and motor diagnostics and replacement",
      "Filter system repair and media replacement",
      "Heater diagnostics and repair (gas, electric, heat pump)",
      "Automation and control system programming",
      "Lighting and electrical repairs",
      "No additional trip fees for same-visit repairs",
    ],
  },
  {
    id: "emergency",
    icon: <Zap size={28} />,
    title: "Emergency Response",
    tagline: "4-hour response window. Real phone. Real technician.",
    description:
      "A pool closure due to a chemical imbalance or equipment failure generates immediate tenant fury. We offer a 4-hour emergency response window, seven days a week, across all five boroughs. You'll reach a real person — not a form — and a named technician will be on their way.",
    includes: [
      "4-hour on-site response guarantee",
      "Available 7 days a week, including weekends",
      "Direct dispatch line — no ticketing system",
      "Chemical imbalance and contamination response",
      "Equipment failure diagnostics and interim solutions",
      "All five boroughs covered",
    ],
  },
  {
    id: "portfolio",
    icon: <Building2 size={28} />,
    title: "Portfolio Management",
    tagline: "One account manager. One invoice. Full visibility across every building.",
    description:
      "Designed for property managers overseeing 3 or more buildings. A dedicated account manager handles scheduling, reporting, and billing across your entire portfolio. You get a unified dashboard view, consolidated monthly invoice, and a single point of contact for everything.",
    includes: [
      "Dedicated account manager for your portfolio",
      "Consolidated monthly billing across all properties",
      "Unified visit reporting dashboard (per property and aggregate)",
      "Priority scheduling across all buildings",
      "Volume pricing — discounts starting at 3 properties",
      "Quarterly portfolio review calls",
    ],
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  return (
    <div
      id={service.id}
      className={`rounded-xl border p-8 scroll-mt-24 ${
        service.highlight
          ? "bg-deep-navy border-aqua/20"
          : "bg-white border-slate-200 shadow-elev-1"
      }`}
    >
      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left */}
        <div className="lg:col-span-5 space-y-5">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              service.highlight
                ? "bg-aqua/10 border border-aqua/25 text-aqua"
                : "bg-aqua-light text-pool-blue"
            }`}
          >
            {service.icon}
          </div>

          <div>
            <div
              className={`text-xs font-sans font-medium tracking-[0.25em] uppercase mb-2 ${
                service.highlight ? "text-aqua" : "text-pool-blue"
              }`}
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Service {String(index + 1).padStart(2, "0")}
            </div>
            <h2
              className={`text-3xl font-semibold mb-3 leading-snug ${
                service.highlight ? "text-white" : "text-obsidian"
              }`}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {service.title}
            </h2>
            <p
              className={`text-sm leading-relaxed italic ${
                service.highlight ? "text-aqua/70" : "text-pool-blue/70"
              }`}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {service.tagline}
            </p>
          </div>

          <p
            className={`text-sm leading-relaxed ${
              service.highlight ? "text-white/55" : "text-slate-muted"
            }`}
          >
            {service.description}
          </p>
        </div>

        {/* Right — includes */}
        <div className="lg:col-span-7">
          <div
            className={`text-[10px] font-medium tracking-[0.2em] uppercase mb-4 ${
              service.highlight ? "text-white/30" : "text-slate-muted"
            }`}
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            What&apos;s Included
          </div>
          <ul className="space-y-3">
            {service.includes.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3 text-sm ${
                  service.highlight ? "text-white/60" : "text-slate-text"
                }`}
              >
                <CheckCircle
                  size={14}
                  className={`flex-shrink-0 mt-0.5 ${
                    service.highlight ? "text-aqua" : "text-pool-blue"
                  }`}
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link href="/#quote" className={service.highlight ? "btn-primary" : "btn-ghost"}>
              Request a Quote for This Service <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-hero-gradient pt-[72px]">
        <div className="section-inner section-padding pb-16">
          <div className="eyebrow eyebrow-dark mb-4">
            <span className="text-overline-dark">What We Do</span>
          </div>
          <h1 className="text-display text-white max-w-3xl mb-5">
            Six Services.{" "}
            <span className="text-display-italic">One Accountable</span> Team.
          </h1>
          <p className="text-white/50 text-lg leading-relaxed max-w-2xl mb-10">
            From weekly water chemistry to DOH compliance and same-day
            emergencies — every service is delivered by named, certified
            technicians and documented on every visit.
          </p>

          {/* Service jump nav */}
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                className="trust-pill hover:text-white/90 transition-colors text-xs"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Credential bar */}
      <div className="bg-deep-navy border-y border-white/10 py-4 px-5">
        <div className="section-inner flex flex-wrap justify-center gap-8">
          {[
            { icon: <Shield size={12} />, text: "NYS CPO Certified" },
            { icon: <FileCheck size={12} />, text: "NYC DOH Registered" },
            { icon: <CheckCircle size={12} />, text: "$5M Liability Insurance" },
            { icon: <Zap size={12} />, text: "4-Hour Emergency Response" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 text-aqua text-xs font-sans"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              {item.icon}
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Service cards */}
      <section className="bg-cream section-padding">
        <div className="section-inner space-y-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-obsidian section-padding">
        <div className="section-inner text-center max-w-2xl mx-auto">
          <h2
            className="text-4xl font-semibold text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Ready to Talk About Your{" "}
            <span className="text-aqua italic">Portfolio?</span>
          </h2>
          <p className="text-white/45 mb-8">
            We respond to all quote requests within 2 business hours with a
            transparent, itemized proposal.
          </p>
          <Link href="/#quote" className="btn-primary">
            Get a Free Property Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
