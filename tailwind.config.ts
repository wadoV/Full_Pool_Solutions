import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080F1A",
        "deep-navy": "#0D1E35",
        navy: "#132844",
        aqua: "#00C9D4",
        "pool-blue": "#0A7EA4",
        gold: "#C9A84C",
        cream: "#FAF8F3",
        "aqua-light": "#E0F7F9",
        "gold-light": "#F9F2E1",
        "slate-text": "#334155",
        "slate-muted": "#64748B",
        error: "#DC2626",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #080F1A 0%, #0D1E35 50%, #132844 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #080F1A 0%, #132844 100%)",
      },
      boxShadow: {
        "elev-1":
          "0 1px 3px rgba(8,15,26,0.06), 0 1px 2px rgba(8,15,26,0.04)",
        "elev-2":
          "0 4px 16px rgba(8,15,26,0.08), 0 2px 6px rgba(8,15,26,0.05)",
        "elev-3":
          "0 12px 40px rgba(8,15,26,0.14), 0 4px 12px rgba(8,15,26,0.08)",
        "glow-aqua":
          "0 0 0 1px rgba(0,201,212,0.3), 0 4px 16px rgba(0,201,212,0.15)",
        "focus-ring": "0 0 0 2px rgba(0,201,212,0.4)",
      },
      maxWidth: {
        content: "1280px",
      },
      letterSpacing: {
        widest2: "0.2em",
        widest3: "0.3em",
      },
    },
  },
  plugins: [],
};

export default config;
