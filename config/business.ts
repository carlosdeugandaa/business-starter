// config/business.ts
// ─────────────────────────────────────────────────────────────
// PUBLIC BUSINESS CONFIGURATION (browser-safe)
//
// This is the main file a shop owner edits to rebrand the
// template: business name, contact details, currency, links,
// hero text and landing stats.
//
// SECURITY: NEVER put API keys, Supabase service-role keys,
// MarzPay secrets or webhook secrets in this file.
// Secrets belong in Vercel Environment Variables / .env.local.
// ─────────────────────────────────────────────────────────────

export const businessConfig = {
  // ── Identity ────────────────────────────────────────────────
  // Shown in the navbar, footer, page metadata, WhatsApp messages.
  businessName: "Business Starter",
  tagline: "Launch your business in Uganda in 1 day",

  // ── Contact ─────────────────────────────────────────────────
  // WhatsApp number in international format, digits only.
  // Uganda example: 0700 000 000 → "256700000000"
  // Used to build wa.me click-to-chat links.
  whatsappNumber: "256700000000",
  phone: "+256700000000",
  email: "hello@businessstarter.ug",

  // ── Currency ────────────────────────────────────────────────
  // All prices in the app are displayed in this currency code.
  // Uganda-first; later editions may change this.
  currency: "UGX",

  // ── Sales / Demo links ──────────────────────────────────────
  // Change these per deployment — no code edits needed.
  // buyUrl: where buyers purchase the template / business package.
  // liveDemoUrl: internal route for the demo storefront (built in Phase 2).
  buyUrl: "https://carlosdeuganda.dev/business-starter",
  liveDemoUrl: "/shop",

  // ── Hero copy (Landing page) ────────────────────────────────
  hero: {
    title: "Launch your business in Uganda in 1 day",
    subtitle:
      "Shop, School, Salon, Restaurant — with MoMo payments, WhatsApp orders and admin already built.",
  },

  // ── Stats bar (Landing page) ────────────────────────────────
  // Simple label/value pairs rendered in the stats strip.
  stats: [
    { label: "Projects", value: "20+" },
    { label: "Happy Clients", value: "15+" },
    { label: "Setup", value: "1 Day" },
  ],
} as const;

// Export the type so other files get strict autocomplete
// and cannot accidentally mutate config values.
export type BusinessConfig = typeof businessConfig;
