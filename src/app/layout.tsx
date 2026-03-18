// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: {
    default: "Full Pool Solutions — NYC's Premier Pool Service",
    template: "%s | Full Pool Solutions NYC",
  },
  description:
    "Licensed, insured, and DOH-compliant pool maintenance for residential and commercial buildings across all five boroughs. Trusted by NYC property managers.",
  keywords: [
    "NYC pool service",
    "pool maintenance New York",
    "DOH compliant pool",
    "commercial pool service NYC",
    "property manager pool service",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Full Pool Solutions — NYC's Premier Pool Service",
    description:
      "Licensed, insured, and DOH-compliant pool maintenance for NYC property managers.",
    type: "website",
    locale: "en_US",
    siteName: "Full Pool Solutions NYC",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
