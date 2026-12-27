// config/features.ts
// ─────────────────────────────────────────────────────────────
// PUBLIC FEATURE FLAGS (browser-safe)
//
// Controls which modules are enabled in the Developer Edition.
// Per blueprint, withdrawals, multi-business, school mode,
// booking mode and advanced WhatsApp are OFF by default in v1.
//
// SECURITY: No secrets here.
// ─────────────────────────────────────────────────────────────

export const features = {
  // ── Core public + storefront ────────────────────────────────
  enableStorefront: true,
  enableCart: true,
  enableCheckout: true,
  enableWhatsappOrder: true,

  // ── Auth & admin ────────────────────────────────────────────
  enableAuth: true,
  enableAdmin: true,

  // ── Payments ────────────────────────────────────────────────
  enablePayments: true,

  // Keeps the UI clearly labelled as demo / mock payment
  // until a real, tested MarzPay integration is enabled.
  enableMockPayments: true,

  // ── Reserved for Premium / future phases — OFF in v1 ───────
  enableWithdrawals: false,
  enableMultiBusiness: false,
  enableSchoolMode: false,
  enableBookingMode: false,
  enableAdvancedWhatsappNotifications: false,
} as const;

// Export the type so other files get strict autocomplete.
export type FeatureFlags = typeof features;
