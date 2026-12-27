// lib/marzpay.ts
// ─────────────────────────────────────────────────────────────
// SERVER-ONLY MARZPAY PAYMENT ADAPTER
//
// This file must only be imported from server code
// (API routes, server actions, or server components).
// It reads secret env vars, so it must NEVER reach the browser.
//
// SECURITY:
// - MARZPAY_API_KEY and MARZPAY_WEBHOOK_SECRET are server-only.
// - Never prefix them with NEXT_PUBLIC_.
// - Never return these secrets to the client.
// - Real implementation must verify webhook signatures and
//   match amounts/currency/reference on the server.
// ─────────────────────────────────────────────────────────────

// Payment methods supported by the checkout flow.
export type PaymentMethod = "mtn_momo" | "airtel_money" | "cash_on_delivery";

// Payment state (separate from order fulfilment state).
export type PaymentStatus =
  | "not_started"
  | "pending"
  | "succeeded"
  | "failed"
  | "refunded";

// Result returned by processMarzPay to the checkout flow.
export interface PaymentResult {
  ok: boolean;
  status: PaymentStatus;
  providerReference: string; // unique reference from provider (or mock)
  message: string;
  isMock: boolean;
}

// Input to processMarzPay. Amount must be computed on the server
// from trusted product data — never trust the browser's total.
export interface PaymentRequest {
  orderId: string;
  amount: number; // in UGX (integer)
  currency: string; // "UGX"
  phone: string; // customer phone, e.g. 2567XXXXXXXX
  method: PaymentMethod;
}

// ─────────────────────────────────────────────────────────────
// MOCK IMPLEMENTATION
// Used in development and in the restricted demo.
// Clearly labelled so the UI can show "Demo / Mock Payment".
// ─────────────────────────────────────────────────────────────
export async function processMarzPay(
  req: PaymentRequest
): Promise<PaymentResult> {
  // Basic server-side validation (defence in depth).
  if (!req.orderId || !Number.isFinite(req.amount) || req.amount <= 0) {
    return {
      ok: false,
      status: "failed",
      providerReference: "",
      message: "Invalid payment request.",
      isMock: true,
    };
  }

  // Cash on delivery does not go through MarzPay.
  if (req.method === "cash_on_delivery") {
    return {
      ok: true,
      status: "not_started",
      providerReference: `COD-${req.orderId}`,
      message:
        "Cash on delivery selected. Payment will be collected on delivery.",
      isMock: true,
    };
  }

  // ── MOCK PAYMENT ──────────────────────────────────────────
  // TODO: Replace this block with a real MarzPay API call.
  // Read the secret key from Vercel env vars:
  //   const apiKey = process.env.MARZPAY_API_KEY;
  //   if (!apiKey) throw new Error("MARZPAY_API_KEY missing");
  //
  // Real flow should:
  //   1. Call MarzPay collect endpoint (MTN MoMo / Airtel Money).
  //   2. Save provider reference + "pending" payment in DB.
  //   3. Return "pending"; final status comes via webhook.
  //   4. In the webhook (app/api/webhooks/marzpay/route.ts):
  //      - verify signature with MARZPAY_WEBHOOK_SECRET
  //      - validate amount, currency, reference
  //      - update payment idempotently
  // ───────────────────────────────────────────────────────────

  const mockRef = `MOCK-${req.method.toUpperCase()}-${Date.now()}`;

  return {
    ok: true,
    status: "pending",
    providerReference: mockRef,
    message:
      "Mock payment initiated. No real money moved. Replace with real MarzPay integration before going live.",
    isMock: true,
  };
}

// ─────────────────────────────────────────────────────────────
// WEBHOOK SIGNATURE VERIFICATION (stub for future real use)
// Real implementation must verify the signature using the
// MARZPAY_WEBHOOK_SECRET env var before trusting any callback.
//
// Note: parameters removed to satisfy ESLint no-unused-vars.
// When implementing, accept (rawBody: string, signatureHeader: string | null)
// and use them to verify the signature.
// ─────────────────────────────────────────────────────────────
export function verifyMarzPayWebhookSignature(): boolean {
  // TODO: Implement real HMAC/signature verification with
  // process.env.MARZPAY_WEBHOOK_SECRET.
  // Always return false so an unverified webhook is never
  // treated as valid in production.
  return false;
}
