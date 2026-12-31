// components/Footer.tsx
// ─────────────────────────────────────────────────────────────
// Footer for Business Starter.
//
// - Navy background, white text
// - Business name + tagline from config/business.ts
// - Quick links
// - Contact links (WhatsApp, phone, email)
// - Stack credit: "Powered by Next.js + Supabase + MarzPay + Vercel"
//
// SECURITY: Public info only. No secrets.
// ─────────────────────────────────────────────────────────────

import Link from "next/link";
import { businessConfig } from "@/config/business";

// Quick links shown in the footer.
const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Templates", href: "/#templates" },
  { label: "Pricing", href: "/pricing" },
  { label: "Demo", href: businessConfig.liveDemoUrl },
  { label: "Buy", href: businessConfig.buyUrl },
];

// Build a safe wa.me link for the footer contact.
function whatsappHref(number: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        {/* Brand column */}
        <div>
          <h3 className="text-lg font-bold">{businessConfig.businessName}</h3>
          <p className="mt-2 max-w-xs text-sm text-white/70">
            {businessConfig.tagline}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white/60">
            Quick Links
          </h4>
          <ul className="mt-3 space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white/60">
            Contact
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a
                href={whatsappHref(businessConfig.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp: +{businessConfig.whatsappNumber}
              </a>
            </li>
            <li>
              <a
                href={`tel:${businessConfig.phone}`}
                className="hover:text-white"
              >
                Phone: {businessConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${businessConfig.email}`}
                className="hover:text-white"
              >
                Email: {businessConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {businessConfig.businessName}. All
            rights reserved.
          </p>
          <p>Powered by Next.js + Supabase + MarzPay + Vercel</p>
        </div>
      </div>
    </footer>
  );
}
