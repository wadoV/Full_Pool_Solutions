// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Building2,
  Waves,
  Wrench,
  FileCheck,
  Zap,
  CalendarCheck,
} from "lucide-react";
import { QuoteForm } from "@/components/ui/QuoteForm";

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden pt-[72px]">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 700px 500px at 70% 50%, rgba(0,201,212,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="section-inner section-padding w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Copy — 7 cols */}
          <div className="lg:col-span-7 space-y-8">
            {/* Trust strip */}
            <div className="flex flex-wrap gap-2 animate-fade-in-up">
              <span className="trust-pill">CPO Certified</span>
              <span className="trust-pill">NYC DOH Registered</span>
              <span className="trust-pill">Fully Insured</span>
            </div>

            {/* Headline */}
            <h1 className="text-display text-white animate-fade-in-up delay-100">
              NYC&apos;s Pool Service{" "}
              <span className="text-display-italic">Property Managers</span>{" "}
              Actually Rely On
            </h1>

            <p className="text-lg font-light text-white/55 leading-relaxed max-w-xl animate-fade-in-up delay-200">
              Licensed, insured, and DOH-compliant pool maintenance for
              residential and commercial buildings across all five boroughs. No
              no-shows. No surprise invoices. Just documented, dependable
              service.
            </p>

            <div className="flex flex-wrap items-center gap-5 animate-fade-in-up delay-300">
              <Link href="#quote" className="btn-primary">
                Get a Free Property Quote <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>

            {/* Stats strip */}
            <div className="pt-8 border-t border-white/[0.08] flex flex-wrap gap-10 animate-fade-in-up delay-400">
              {[
                { num: "15+", label: "Years in NYC" },
                { num: "200+", label: "Buildings Served" },
                { num: "5", label: "Boroughs Covered" },
                { num: "98%", label: "Client Retention" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-3xl font-semibold text-white mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {stat.num}
                  </div>
                  <div className="text-white/40 text-xs font-sans uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image — 5 cols */}
          <div className="hidden lg:block lg:col-span-5 animate-fade-in-up delay-200">
            <div className="relative rounded-2xl h-[420px] border border-white/10 overflow-hidden shadow-2xl">
              <Image
                src="/images/797422d4bf4646fab34765e9fc1baef2.jpg"
                alt="NYC pool maintenance — Full Pool Solutions technician servicing a commercial pool"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay gradient para integración visual */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(10,25,47,0.35) 0%, rgba(10,25,47,0.10) 60%, transparent 100%)",
                }}
              />
              {/* Badge flotante */}
              <div className="absolute bottom-4 left-4 bg-obsidian/80 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 flex items-center gap-3">
                <CheckCircle size={18} className="text-aqua flex-shrink-0" />
                <div>
                  <div className="text-white text-xs font-sans font-semibold">DOH-Compliant Service</div>
                  <div className="text-white/45 text-[10px] font-sans">Every visit documented</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pain → Solution pivot ────────────────────────────────────────────────────
function PainPivot() {
  const pains = [
    {
      icon: <Clock size={20} className="text-red-400" />,
      title: "No-Shows & Cancellations",
      desc: "Service providers who cancel last-minute, leaving you scrambling before peak season.",
    },
    {
      icon: <Shield size={20} className="text-red-400" />,
      title: "Credential Opacity",
      desc: "Can't verify if your vendor is actually licensed, certified, or properly insured.",
    },
    {
      icon: <Star size={20} className="text-red-400" />,
      title: "Surprise Invoices",
      desc: "Quotes that come in low, then balloon with undisclosed NYC surcharges.",
    },
    {
      icon: <FileCheck size={20} className="text-red-400" />,
      title: "DOH Compliance Gaps",
      desc: "Vendors who service pools but don't handle compliance documentation.",
    },
    {
      icon: <Building2 size={20} className="text-red-400" />,
      title: "No Multi-Property Support",
      desc: "Vendors that can't coordinate across a portfolio of 5–30+ buildings.",
    },
    {
      icon: <Zap size={20} className="text-red-400" />,
      title: "Slow Emergency Response",
      desc: "No same-day availability when a chemical imbalance closes your pool.",
    },
  ];

  return (
    <section className="bg-obsidian section-padding">
      <div className="section-inner">
        <div className="eyebrow eyebrow-dark mb-3">
          <span className="text-overline-dark">The Problem</span>
        </div>
        <h2 className="text-h1 text-white mb-4 max-w-2xl">
          Why NYC Property Managers Can&apos;t Find a{" "}
          <span className="text-aqua italic">Reliable</span> Pool Vendor
        </h2>
        <p className="text-white/45 text-base leading-relaxed max-w-xl mb-14">
          The NYC pool service market is broken. Here are the six pain points we
          hear from every property manager before they switch to Full Pool
          Solutions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pains.map((pain) => (
            <div
              key={pain.title}
              className="bg-white/[0.04] border border-l-[3px] border-l-red-500/60 border-white/[0.06] rounded-md p-5"
            >
              <div className="mb-3">{pain.icon}</div>
              <h3 className="text-white font-sans font-semibold text-sm mb-2">
                {pain.title}
              </h3>
              <p className="text-white/40 text-xs leading-relaxed font-sans">
                {pain.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 text-aqua text-sm font-sans">
            <div className="h-px w-16 bg-aqua/30" />
            We solve every one of these.
            <div className="h-px w-16 bg-aqua/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services grid ────────────────────────────────────────────────────────────
function ServicesOverview() {
  const services = [
    {
      icon: <Waves size={20} />,
      title: "Weekly Maintenance",
      desc: "Scheduled visits, water chemistry, skimming, backwash, and complete equipment inspection. Every visit documented.",
      featured: false,
    },
    {
      icon: <FileCheck size={20} />,
      title: "DOH Compliance",
      desc: "Full NYC Department of Health compliance management — water logs, fecal incident protocols, signage audits. We own it so you don't have to.",
      featured: true,
    },
    {
      icon: <CalendarCheck size={20} />,
      title: "Opening & Closing",
      desc: "Guaranteed Memorial Day openings. We book early, arrive on time, and complete the job — or your next service is free.",
      featured: false,
    },
    {
      icon: <Wrench size={20} />,
      title: "Equipment Repair",
      desc: "Pump, filter, heater, and automation systems. Certified technicians with parts on hand for same-visit repairs.",
      featured: false,
    },
    {
      icon: <Zap size={20} />,
      title: "Emergency Response",
      desc: "Chemical imbalance or equipment failure? 4-hour response window, seven days a week. Real phone, real technicians.",
      featured: false,
    },
    {
      icon: <Building2 size={20} />,
      title: "Portfolio Management",
      desc: "Single account manager, consolidated billing, and unified scheduling for property managers with 3+ buildings.",
      featured: false,
    },
  ];

  return (
    <section className="bg-cream section-padding">
      <div className="section-inner">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="eyebrow mb-3">
              <span className="text-overline">Our Services</span>
            </div>
            <h2 className="text-h1 text-obsidian">
              Full-Service Pool Care,{" "}
              <span
                className="italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                End to End
              </span>
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden md:flex items-center gap-2 text-pool-blue font-sans text-sm border-b border-pool-blue/30 hover:border-pool-blue transition-colors pb-0.5"
          >
            View all services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) =>
            s.featured ? (
              <div key={s.title} className="service-card-dark">
                <div className="w-9 h-9 rounded-lg bg-aqua/10 border border-aqua/20 flex items-center justify-center text-aqua mb-4">
                  {s.icon}
                </div>
                <h3 className="text-h3 text-white mb-2">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {s.desc}
                </p>
                <Link
                  href="/services#doh"
                  className="text-aqua text-xs font-sans font-medium hover:underline flex items-center gap-1"
                >
                  Learn more <ArrowRight size={12} />
                </Link>
              </div>
            ) : (
              <div key={s.title} className="service-card">
                <div className="w-9 h-9 rounded-lg bg-aqua-light flex items-center justify-center text-pool-blue mb-4">
                  {s.icon}
                </div>
                <h3 className="text-h3 text-obsidian mb-2">{s.title}</h3>
                <p className="text-slate-muted text-sm leading-relaxed mb-4">
                  {s.desc}
                </p>
                <Link
                  href="/services"
                  className="text-pool-blue text-xs font-sans font-medium hover:underline flex items-center gap-1"
                >
                  Learn more <ArrowRight size={12} />
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Credentials / Trust ──────────────────────────────────────────────────────
function Credentials() {
  const creds = [
    {
      icon: "🪪",
      title: "NYS CPO Certified",
      desc: "All technicians hold current New York State Certified Pool Operator credentials. License numbers available on request.",
    },
    {
      icon: "🏛️",
      title: "NYC DOH Registered",
      desc: "Fully registered with the New York City Department of Health. We keep your records DOH-ready at all times.",
    },
    {
      icon: "🛡️",
      title: "$5M Liability Insurance",
      desc: "Comprehensive general liability and workers' compensation coverage. Certificates of insurance provided upon request.",
    },
    {
      icon: "📋",
      title: "Visit Documentation",
      desc: "Every visit generates a timestamped report — water chemistry readings, technician ID, and photos. Delivered same day.",
    },
  ];

  return (
    <section className="bg-deep-navy section-padding">
      <div className="section-inner">
        <div className="eyebrow eyebrow-dark mb-3">
          <span className="text-overline-dark">Credentials & Compliance</span>
        </div>
        <h2 className="text-h1 text-white mb-3 max-w-2xl">
          Every Credential Visible.{" "}
          <span className="text-aqua italic">Every Visit</span> Documented.
        </h2>
        <p className="text-white/40 text-base leading-relaxed max-w-lg mb-12">
          The four trust signals NYC property managers demand — and almost no
          pool vendor provides upfront.
        </p>

        <div className="grid sm:grid-cols-2 gap-5">
          {creds.map((c) => (
            <div
              key={c.title}
              className="flex gap-4 bg-white/[0.05] border border-white/[0.08] rounded-lg p-5"
            >
              <div className="w-11 h-11 rounded-lg bg-aqua/10 border border-aqua/25 flex items-center justify-center text-xl flex-shrink-0">
                {c.icon}
              </div>
              <div>
                <h4 className="text-aqua font-sans font-semibold text-sm mb-1.5">
                  {c.title}
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  {c.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Request Your Quote",
      desc: "Fill out our 2-minute form with your property details. We respond within 2 business hours with a transparent, itemized proposal.",
      icon: <FileCheck size={22} />,
    },
    {
      num: "02",
      title: "Portfolio Assessment",
      desc: "A senior technician visits each building at no charge. We review current compliance status, equipment condition, and service history.",
      icon: <Building2 size={22} />,
    },
    {
      num: "03",
      title: "Named Technician Assigned",
      desc: "You receive a bio and photo of the CPO-certified technician assigned to your building before the first visit.",
      icon: <Award size={22} />,
    },
    {
      num: "04",
      title: "Documented Service Starts",
      desc: "Every visit is logged with timestamped photos, water chemistry readings, and a same-day report delivered to your inbox.",
      icon: <CheckCircle size={22} />,
    },
  ];

  return (
    <section className="bg-cream section-padding">
      <div className="section-inner">
        <div className="eyebrow mb-3">
          <span className="text-overline">Getting Started</span>
        </div>
        <h2 className="text-h1 text-obsidian mb-3">
          From Inquiry to{" "}
          <span
            className="italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            First Service
          </span>{" "}
          in 5 Days
        </h2>
        <p className="text-slate-muted text-base leading-relaxed max-w-xl mb-14">
          No lengthy onboarding, no surprises. Here&apos;s exactly what happens after
          you contact us.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(100%_+_12px)] w-[calc(100%_-_24px)] h-px bg-pool-blue/20" />
              )}
              <div className="w-12 h-12 rounded-xl bg-aqua-light border border-aqua/20 flex items-center justify-center text-pool-blue mb-5">
                {step.icon}
              </div>
              <div
                className="text-[10px] font-medium tracking-[0.25em] uppercase text-pool-blue mb-2"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                Step {step.num}
              </div>
              <h3
                className="text-xl font-semibold text-obsidian mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {step.title}
              </h3>
              <p className="text-slate-muted text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="#quote" className="btn-primary">
            Start the Process <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      quote:
        "After three vendors in four years, Full Pool Solutions is the first team that actually shows up, documents every visit, and has never once put us in a DOH violation.",
      name: "Sandra Chen",
      title: "Property Director",
      company: "Metropolitan Management LLC",
      props: "12 buildings · Brooklyn",
    },
    {
      quote:
        "Our Memorial Day opening was guaranteed in writing and they delivered. The DOH compliance reports alone saved us 20 hours of paperwork this season.",
      name: "James Whitmore",
      title: "VP of Operations",
      company: "Whitmore Property Group",
      props: "18 buildings · Manhattan",
      featured: true,
    },
    {
      quote:
        "Single invoice, single account manager, one phone call for 7 buildings. I've never had that with any other service vendor in NYC.",
      name: "Robert Asante",
      title: "Portfolio Manager",
      company: "Harborview Realty Partners",
      props: "7 buildings · Queens",
    },
  ];

  return (
    <section className="bg-obsidian section-padding">
      <div className="section-inner">
        <div className="eyebrow eyebrow-dark mb-3">
          <span className="text-overline-dark">Client Results</span>
        </div>
        <h2 className="text-h1 text-white mb-12">
          Trusted by NYC&apos;s{" "}
          <span
            className="italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Leading Property Managers
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={
                t.featured
                  ? "bg-white/[0.07] border border-aqua/20 rounded-xl p-6 shadow-glow-aqua"
                  : "bg-white/[0.04] border border-white/[0.08] rounded-xl p-6"
              }
            >
              <div
                className={`text-5xl mb-1 leading-none ${
                  t.featured ? "text-gold/40" : "text-aqua/25"
                }`}
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                &ldquo;
              </div>
              <p
                className={`text-sm leading-relaxed mb-5 ${
                  t.featured ? "text-white/70" : "text-white/55"
                }`}
              >
                {t.quote}
              </p>
              <div
                className={`h-px mb-4 ${
                  t.featured ? "bg-white/10" : "bg-white/[0.06]"
                }`}
              />
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                    t.featured
                      ? "bg-aqua/20 text-aqua"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div
                    className={`font-sans font-semibold text-xs ${
                      t.featured ? "text-white" : "text-white/80"
                    }`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`font-sans text-xs ${
                      t.featured ? "text-white/40" : "text-white/35"
                    }`}
                  >
                    {t.title}, {t.company}
                  </div>
                </div>
              </div>
              <div
                className={`mt-3 inline-flex px-2 py-1 rounded text-[10px] font-sans font-medium ${
                  t.featured
                    ? "bg-aqua/10 text-aqua"
                    : "bg-white/[0.06] text-white/40"
                }`}
              >
                {t.props}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Guarantee strip ──────────────────────────────────────────────────────────
function GuaranteeStrip() {
  const items = [
    "No hidden fees",
    "DOH-ready documentation",
    "30-day cancellation",
    "Same-day emergency response",
    "Named technicians on every visit",
  ];

  return (
    <div className="bg-aqua-light border-y border-aqua/20 py-4 px-5">
      <div className="section-inner">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {items.map((item, i) => (
            <div
              key={item}
              className="flex items-center gap-2 text-pool-blue text-xs font-sans font-medium"
            >
              <CheckCircle size={12} />
              {item}
              {i < items.length - 1 && (
                <span className="hidden md:inline text-pool-blue/30 ml-4">
                  ·
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Quote form section ───────────────────────────────────────────────────────
function QuoteSection() {
  return (
    <section id="quote" className="bg-cta-gradient section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 600px 400px at 80% 50%, rgba(0,201,212,0.06) 0%, transparent 60%)",
        }}
      />
      <div className="section-inner relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left copy */}
          <div className="space-y-6">
            <div className="eyebrow eyebrow-dark">
              <span className="text-overline-dark">Get Started</span>
            </div>
            <h2 className="text-h1 text-white">
              Request a{" "}
              <span className="text-aqua italic">Property Quote</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed">
              Tell us about your portfolio. We&apos;ll respond within 2 business
              hours with a transparent, itemized proposal.
            </p>
            <ul className="space-y-3">
              {[
                "No lock-in contracts — 30-day cancellation",
                "Transparent, itemized pricing upfront",
                "CPO-certified technicians on every visit",
                "DOH-ready documentation included",
                "Portfolio discounts for 3+ properties",
              ].map((g) => (
                <li key={g} className="flex items-center gap-3 text-white/50 text-sm font-sans">
                  <CheckCircle size={14} className="text-aqua flex-shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          {/* Right form */}
          <div className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-7">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <GuaranteeStrip />
      <PainPivot />
      <ServicesOverview />
      <Credentials />
      <HowItWorks />
      <Testimonials />
      <QuoteSection />
    </>
  );
}
