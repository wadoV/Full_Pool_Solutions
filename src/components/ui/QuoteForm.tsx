// src/components/ui/QuoteForm.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2, AlertCircle, ChevronDown } from "lucide-react";
import {
  quoteRequestSchema,
  type QuoteRequestInput,
  SERVICES,
  BOROUGHS,
  POOL_TYPES,
  POOL_SIZES,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

// ─── Custom Select (accesible + visualmente consistente) ──────────────────────
function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  hasError,
}: {
  id: string;
  value: string;
  onChange: (val: string) => void;
  options: readonly { value: string; label: string }[];
  placeholder: string;
  hasError?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen(!open)}
        className={cn(
          "form-input flex items-center justify-between cursor-pointer text-left",
          hasError && "border-red-400/60",
          !selected && "text-white/35"
        )}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <ChevronDown
          size={14}
          className={cn(
            "text-white/30 transition-transform duration-150 flex-shrink-0",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
          />
          {/* Dropdown */}
          <ul
            role="listbox"
            className="absolute top-full left-0 right-0 z-20 mt-1 bg-[#0d1f35] border border-white/[0.12] rounded-md overflow-hidden shadow-2xl"
          >
            {options.map((opt) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={opt.value === value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  "px-3.5 py-2.5 text-sm font-sans cursor-pointer transition-colors",
                  opt.value === value
                    ? "bg-aqua/10 text-aqua"
                    : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────
export function QuoteForm() {
  const [submitState, setSubmitState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
    reset,
  } = useForm<QuoteRequestInput>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: { services: [] },
  });

  const selectedServices = watch("services") ?? [];
  const watchBorough = watch("borough");
  const watchPoolType = watch("poolType");
  const watchPoolSize = watch("poolSize");

  const toggleService = (service: string) => {
    const current = getValues("services") ?? [];
    if (current.includes(service)) {
      setValue(
        "services",
        current.filter((s) => s !== service),
        { shouldValidate: true }
      );
    } else {
      setValue("services", [...current, service], { shouldValidate: true });
    }
  };

  const onSubmit = async (data: QuoteRequestInput) => {
    setSubmitState("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Submission failed");
      setSubmitState("success");
      reset();
    } catch (err: unknown) {
      setSubmitState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  if (submitState === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-aqua/10 border border-aqua/30 flex items-center justify-center">
          <CheckCircle className="text-aqua" size={28} />
        </div>
        <h3 className="text-h3 text-white">Request Received</h3>
        <p className="text-white/55 text-sm max-w-xs leading-relaxed">
          Thank you. A member of our team will respond within 2 business hours.
        </p>
        <button
          onClick={() => setSubmitState("idle")}
          className="btn-ghost mt-4"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Row 1 — Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className="form-label">Full Name *</label>
          <input
            id="quote-name"
            {...register("name")}
            placeholder="James Whitmore"
            className={cn("form-input", errors.name && "border-red-400/60")}
            autoComplete="name"
          />
          {errors.name && (
            <p className="form-error">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-email" className="form-label">Email Address *</label>
          <input
            id="quote-email"
            {...register("email")}
            type="email"
            placeholder="james@company.com"
            className={cn("form-input", errors.email && "border-red-400/60")}
            autoComplete="email"
          />
          {errors.email && (
            <p className="form-error">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Row 2 — Phone + Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-phone" className="form-label">Phone Number *</label>
          <input
            id="quote-phone"
            {...register("phone")}
            type="tel"
            placeholder="(212) 555-0100"
            className={cn("form-input", errors.phone && "border-red-400/60")}
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="form-error">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-company" className="form-label">Company / Building Name</label>
          <input
            id="quote-company"
            {...register("company")}
            placeholder="Whitmore Property Group"
            className="form-input"
            autoComplete="organization"
          />
        </div>
      </div>

      {/* Row 3 — Borough + Properties */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-borough" className="form-label">Borough *</label>
          <CustomSelect
            id="quote-borough"
            value={watchBorough ?? ""}
            onChange={(val) =>
              setValue("borough", val as QuoteRequestInput["borough"], {
                shouldValidate: true,
              })
            }
            options={BOROUGHS}
            placeholder="Select borough…"
            hasError={!!errors.borough}
          />
          {errors.borough && (
            <p className="form-error">{errors.borough.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-properties" className="form-label">Number of Properties *</label>
          <input
            id="quote-properties"
            {...register("properties")}
            type="number"
            min={1}
            placeholder="1"
            className={cn("form-input", errors.properties && "border-red-400/60")}
          />
          {errors.properties && (
            <p className="form-error">{errors.properties.message}</p>
          )}
        </div>
      </div>

      {/* Row 4 — Pool Type + Pool Size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-pool-type" className="form-label">Pool Type *</label>
          <CustomSelect
            id="quote-pool-type"
            value={watchPoolType ?? ""}
            onChange={(val) =>
              setValue("poolType", val as QuoteRequestInput["poolType"], {
                shouldValidate: true,
              })
            }
            options={POOL_TYPES}
            placeholder="Select type…"
            hasError={!!errors.poolType}
          />
          {errors.poolType && (
            <p className="form-error">{errors.poolType.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-pool-size" className="form-label">Pool Size</label>
          <CustomSelect
            id="quote-pool-size"
            value={watchPoolSize ?? ""}
            onChange={(val) =>
              setValue("poolSize", val as QuoteRequestInput["poolSize"])
            }
            options={POOL_SIZES}
            placeholder="Select size…"
          />
        </div>
      </div>

      {/* Services */}
      <div>
        <label className="form-label" id="services-label">Services Needed *</label>
        <div
          className="grid grid-cols-2 gap-2 mt-1"
          role="group"
          aria-labelledby="services-label"
        >
          {SERVICES.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service)}
                className={cn(
                  "text-left text-xs py-2 px-3 rounded border transition-all duration-150 font-sans",
                  active
                    ? "bg-aqua/10 border-aqua/50 text-aqua"
                    : "bg-white/[0.04] border-white/10 text-white/50 hover:border-white/25 hover:text-white/70"
                )}
              >
                {active ? "✓ " : "+ "}
                {service}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p className="form-error">{errors.services.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="quote-message" className="form-label">Additional Notes</label>
        <textarea
          id="quote-message"
          {...register("message")}
          rows={3}
          placeholder="Tell us about your property, timeline, or any specific needs…"
          className="form-input resize-none h-auto py-3"
        />
        {errors.message && (
          <p className="form-error">{errors.message.message}</p>
        )}
      </div>

      {/* Error message */}
      {submitState === "error" && (
        <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-md px-4 py-3">
          <AlertCircle size={15} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitState === "loading"}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitState === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Submitting…
          </>
        ) : (
          "Request a Property Quote →"
        )}
      </button>

      <p className="text-white/30 text-xs text-center font-sans">
        Response within 2 business hours · No commitment required
      </p>
    </form>
  );
}
