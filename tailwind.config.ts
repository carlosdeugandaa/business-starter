// tailwind.config.ts
// ─────────────────────────────────────────────────────────────
// Tailwind configuration for Business Starter (Developer Edition).
// - Scans app/, components/, and config/ for class names.
// - Exposes our design-system colors via CSS variables so themes
//   (default / emerald / burgundy) can be swapped from one place.
// - No Radix/Shadcn plugins — we removed those dependencies.
// ─────────────────────────────────────────────────────────────
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design-system tokens mapped to CSS variables.
        // The actual hex values live in app/globals.css and are
        // switched by the theme controller.
        navy: "var(--color-navy)",
        primary: "var(--color-primary)",
        gold: "var(--color-gold)",
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
      },
      borderRadius: {
        // Matches the "rounded-2xl" cards and "rounded-full" buttons.
        "2xl": "1rem",
        full: "9999px",
      },
      fontFamily: {
        // Single font family: Inter (set in app/layout.tsx)
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
