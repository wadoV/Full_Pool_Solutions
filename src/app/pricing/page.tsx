// src/app/pricing/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, itemized pool service pricing for NYC residential and commercial properties. No hidden fees. No surprise invoices.",
};

const tiers = [
  {
    name: "Essential",
    tagline: "Single property, dependable service",
    price: "From $450",
    period: "/month",
    description:
      "Ideal for building managers with a single residential or commercial pool. Full maintenance, documentation, and compliance support.",
    features: [
      "Weekly scheduled maintenance visits",
      "Water chemistry testing & balancing",
      "Timestamped photo report each visit",
      "Equipment inspection on every visit",
      "Direct technician contact",
      "NYC DOH-format water logs",
      "Email support (next business day)",
    ],
    cta: "Get Essential Quote",
    featured: false,
  },
  {
    name: "Portfolio",
    tagline: "3+ buildings, one accountable team",
    price: "From $380",
    period: "/pool/month",
    description:
      "Built for property managers overseeing multiple buildings. Consolidated billing, a dedicated account manager, and volume discounts.",
    features: [
      "Everything in Essential",
      "Dedicated account manager",
      "Consolidated monthly invoice",
      "Coordinated scheduling across properties",
      "Full DOH compliance management",
      "Quarterly portfolio review calls",
      "Priority emergency dispatch",
      "Volume discount (10–20% based on portfolio size)",
      "Phone support — direct account manager line",
    ],
    cta: "Get Portfolio Quote",
    featured: true,
  },
  {
    name: "Enterprise",
    tagline: "10+ buildings or commercial complexes",
    price: "Custom",
    period: "",
    description:
      "For large property management firms and commercial facilities requiring bespoke service agreements, SLA guarantees, and reporting integrations.",
    features: [
      "Everything in Portfolio",
      "Custom SLA with written guarantees",
      "Monthly in-person account reviews",
      "Compliance reporting integration (CSV/PDF export)",
      "Priority same-day emergency response",
      "Dedicated on-call technician team",
      "Custom invoice formats for your AP system",
      "Annual compliance audit and report",
    ],
    cta: "Contact Us Directly",
    featured: false,
  },
];

const addOns = [
  { service: "Spring Opening", price: "$650–$1,200", note: "Depends on pool size. Includes chemical startup and first DOH log." },
  { service: "Fall Closing", price: "$550–$950", note: "Full winterization, cover install, and shutdown report." },
  { service: "Emergency Response Visit", price: "$295", note: "4-hour response. Diagnosis included. Parts billed separately." },
  { service: "Equipment Diagnostic", price: "$175", note: "Waived if repair completed same visit." },
  { service: "DOH Inspection Prep", price: "$250", note: "Pre-inspection audit, documentation review, and signage check." },
  { service: "One-Time Maintenance Visit", price: "From $180", note: "Available to non-contract clients. No weekly commitment required." },
];

const faqs = [
  {
    q: "Are your prices all-inclusive or will I see add-ons?",
    a: "Monthly service plans include all labor, water chemistry testing, and standard chemicals. Non-standard chemicals, replacement parts, and ad-hoc services are billed separately and always approved before any work begins. We provide itemized quotes before every non-routine expense.",
  },
  {
    q: "Do you require a long-term contract?",
    a: "No. Month-to-month plans are available with 30-day cancellation notice. Seasonal contracts (opening through closing) are available at a slight discount but never required. There are no exit penalties.",
  },
  {
    q: "How are chemicals billed?",
    a: "Standard chemicals used for weekly balancing are included in your monthly rate. Non-standard treatments (e.g., algaecide shocks, specialty chemicals) are quoted separately before use.",
  },
  {
    q: "When do prices change?",
    a: "We lock your rate for 12 months from contract start. Any rate adjustment requires 60 days written notice before the new pricing takes effect.",
  },
  {
    q: "What's the portfolio volume discount?",
    a: "3–5 properties: 10% off · 6–10 properties: 15% off · 11+ properties: 20% off. Discounts apply to the base monthly service rate across all buildings.",
  },
  {
    q: "Is there a setup fee?",
    a: "No setup fees. The portfolio assessment is complimentary. Your first invoice covers only the first month of service.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-[72px]">
        <div className="section-inner section-padding pb-12">
          <div className="eyebrow eyebrow-dark mb-4">
            <span className="text-overline-dark">Pricing</span>
          </div>
          <h1 className="text-display text-white max-w-3xl mb-5">
            Transparent Pricing.{" "}
            <span className="text-display-italic">No Hidden Fees.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed">
            Every proposal is itemized. Every surcharge is disclosed upfront.
            No surprises on your invoice — ever.
          </p>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="bg-cream section-padding">
        <div className="section-inner">
          <div className="grid lg:grid-cols-3 gap-5">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-xl border p-7 flex flex-col ${
                  tier.featured
                    ? "bg-deep-navy border-aqua/25 shadow-glow-aqua relative"
                    : "bg-white border-slate-200 shadow-elev-1"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-aqua text-obsidian text-[10px] font-sans font-semibold px-3 py-1 rounded-full tracking-wide uppercase">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`text-[10px] font-medium tracking-[0.25em] uppercase mb-2 ${
                      tier.featured ? "text-aqua" : "text-pool-blue"
                    }`}
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    {tier.tagline}
                  </div>
                  <h2
                    className={`text-3xl font-semibold mb-4 ${
                      tier.featured ? "text-white" : "text-obsidian"
                    }`}
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {tier.name}
                  </h2>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span
                      className={`text-4xl font-semibold ${
                        tier.featured ? "text-white" : "text-obsidian"
                      }`}
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className={`text-sm ${tier.featured ? "text-white/40" : "text-slate-muted"}`}>
                        {tier.period}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${tier.featured ? "text-white/50" : "text-slate-muted"}`}>
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-2.5 flex-1 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${tier.featured ? "text-white/65" : "text-slate-text"}`}>
                      <CheckCircle
                        size={13}
                        className={`flex-shrink-0 mt-0.5 ${tier.featured ? "text-aqua" : "text-pool-blue"}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#quote"
                  className={tier.featured ? "btn-primary justify-center" : "btn-ghost justify-center"}
                >
                  {tier.cta} <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>

          {/* Volume discount callout */}
          <div className="mt-6 bg-gold-light border border-gold/20 rounded-lg p-5 flex items-center gap-4">
            <Building2 size={20} className="text-gold flex-shrink-0" />
            <p className="text-obsidian text-sm font-sans">
              <strong>Portfolio Volume Discounts:</strong> 3–5 properties save 10% ·
              6–10 properties save 15% · 11+ properties save 20%.
              Discounts applied automatically to all properties.
            </p>
          </div>
        </div>
      </section>

      {/* Add-on services */}
      <section className="bg-obsidian section-padding">
        <div className="section-inner">
          <div className="eyebrow eyebrow-dark mb-3">
            <span className="text-overline-dark">À La Carte Services</span>
          </div>
          <h2 className="text-h1 text-white mb-10">
            Individual Services &{" "}
            <span className="text-aqua italic">Add-Ons</span>
          </h2>

          <div className="border border-white/[0.08] rounded-xl overflow-hidden">
            {addOns.map((item, i) => (
              <div
                key={item.service}
                className={`grid md:grid-cols-3 gap-4 px-6 py-5 ${
                  i < addOns.length - 1 ? "border-b border-white/[0.06]" : ""
                } hover:bg-white/[0.02] transition-colors`}
              >
                <div className="text-white font-sans font-medium text-sm">{item.service}</div>
                <div
                  className="text-aqua font-semibold text-sm"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {item.price}
                </div>
                <div className="text-white/40 text-xs font-sans leading-relaxed">{item.note}</div>
              </div>
            ))}
          </div>

          <p className="text-white/25 text-xs font-sans mt-4 text-center">
            All prices are estimates. Final pricing provided in your itemized proposal.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream section-padding">
        <div className="section-inner max-w-3xl mx-auto">
          <div className="eyebrow mb-3">
            <span className="text-overline">Pricing FAQ</span>
          </div>
          <h2 className="text-h1 text-obsidian mb-10">
            Common{" "}
            <span className="italic" style={{ fontFamily: "var(--font-cormorant)" }}>
              Pricing Questions
            </span>
          </h2>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-slate-200 rounded-lg p-6 shadow-elev-1"
              >
                <h3 className="font-sans font-semibold text-obsidian text-sm mb-2">{faq.q}</h3>
                <p className="text-slate-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient section-padding">
        <div className="section-inner text-center max-w-xl mx-auto">
          <h2
            className="text-4xl font-semibold text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Get Your Itemized{" "}
            <span className="text-aqua italic">Property Quote</span>
          </h2>
          <p className="text-white/45 mb-8 text-sm">
            Every quote is transparent, itemized, and delivered within 2 business hours.
          </p>
          <Link href="/#quote" className="btn-primary">
            Request a Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
