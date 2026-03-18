// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

export function formatBorough(borough: string) {
  const map: Record<string, string> = {
    MANHATTAN: "Manhattan",
    BROOKLYN: "Brooklyn",
    QUEENS: "Queens",
    BRONX: "The Bronx",
    STATEN_ISLAND: "Staten Island",
    OUTSIDE_NYC: "Outside NYC",
  };
  return map[borough] ?? borough;
}

export function formatStatus(status: string) {
  const map: Record<string, { label: string; color: string }> = {
    NEW: { label: "New", color: "bg-blue-100 text-blue-800" },
    CONTACTED: { label: "Contacted", color: "bg-yellow-100 text-yellow-800" },
    QUOTED: { label: "Quoted", color: "bg-purple-100 text-purple-800" },
    WON: { label: "Won", color: "bg-green-100 text-green-800" },
    LOST: { label: "Lost", color: "bg-red-100 text-red-800" },
  };
  return map[status] ?? { label: status, color: "bg-gray-100 text-gray-800" };
}
