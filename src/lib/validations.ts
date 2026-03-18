// src/lib/validations.ts
import { z } from "zod";

export const quoteRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  company: z.string().optional(),
  borough: z.enum(
    ["MANHATTAN", "BROOKLYN", "QUEENS", "BRONX", "STATEN_ISLAND", "OUTSIDE_NYC"],
    { required_error: "Please select a borough" }
  ),
  properties: z.coerce
    .number()
    .int()
    .min(1, "Must have at least 1 property")
    .max(500),
  poolType: z.enum(["RESIDENTIAL", "COMMERCIAL", "BOTH"], {
    required_error: "Please select a pool type",
  }),
  poolSize: z
    .enum(["SMALL", "MEDIUM", "LARGE", "OLYMPIC"])
    .optional(),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service"),
  message: z.string().max(1000).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export const SERVICES = [
  "Weekly Maintenance",
  "Opening & Closing",
  "Chemical Balancing",
  "DOH Compliance",
  "Equipment Repair",
  "Emergency Response",
  "Water Testing",
  "Filter Cleaning",
] as const;

export const BOROUGHS = [
  { value: "MANHATTAN", label: "Manhattan" },
  { value: "BROOKLYN", label: "Brooklyn" },
  { value: "QUEENS", label: "Queens" },
  { value: "BRONX", label: "The Bronx" },
  { value: "STATEN_ISLAND", label: "Staten Island" },
  { value: "OUTSIDE_NYC", label: "Outside NYC" },
] as const;

export const POOL_TYPES = [
  { value: "RESIDENTIAL", label: "Residential" },
  { value: "COMMERCIAL", label: "Commercial" },
  { value: "BOTH", label: "Both" },
] as const;

export const POOL_SIZES = [
  { value: "SMALL", label: "Small (under 10,000 gal)" },
  { value: "MEDIUM", label: "Medium (10,000–25,000 gal)" },
  { value: "LARGE", label: "Large (25,000–50,000 gal)" },
  { value: "OLYMPIC", label: "Olympic / Competition" },
] as const;
