// components/WhatsAppButton.tsx
// ─────────────────────────────────────────────────────────────
// Floating WhatsApp button — appears on every page.
//
// - Reads the WhatsApp number from config/business.ts
// - Opens wa.me click-to-chat with a prefilled message
// - Green WhatsApp-style accent, rounded-full pill
// - Subtle hover/tap micro-interaction
//
// SECURITY: Only builds a public wa.me link. No secrets.
// ─────────────────────────────────────────────────────────────

import { businessConfig } from "@/config/business";

// Build a safe wa.me link from a digits-only phone number.
function buildWhatsAppLink(number: string, message: string): string {
  // Strip anything that is not a digit, just in case.
  const digits = number.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export default function WhatsAppButton() {
  const message = `Hello ${businessConfig.businessName}, I would like to place an order or ask a question.`;

  return (
    <a
      href={buildWhatsAppLink(businessConfig.whatsappNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="
        fixed bottom-5 right-5 z-50
        flex items-center gap-2
        rounded-full bg-[#25D366] px-4 py-3
        text-sm font-bold text-white
        shadow-lg
        transition-transform duration-150
        hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2
      "
    >
      {/* Simple inline WhatsApp glyph (no external icon dependency) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-5 w-5 fill-current"
      >
        <path d="M16.04 3C9.4 3 4 8.36 4 14.98c0 2.11.55 4.17 1.6 5.99L4 29l8.24-1.56a12.02 12.02 0 0 0 3.8.62h.01c6.63 0 12.03-5.36 12.03-11.98C28.08 8.36 22.68 3 16.04 3Zm0 21.86h-.01c-1.2 0-2.38-.32-3.41-.93l-.24-.14-4.89.93.94-4.77-.16-.25a9.9 9.9 0 0 1-1.52-5.29c0-5.5 4.49-9.97 10.02-9.97 2.68 0 5.19 1.04 7.08 2.92a9.88 9.88 0 0 1 2.93 7.05c0 5.5-4.5 9.98-10.03 9.98Zm5.5-7.47c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.68-2.09-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51l-.58-.01c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.24 5.14 4.54.72.31 1.28.49 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>

      <span className="hidden sm:inline">Order on WhatsApp</span>
    </a>
  );
}
