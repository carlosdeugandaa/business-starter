// components/Navbar.tsx
// ─────────────────────────────────────────────────────────────
// Top navigation bar for Business Starter.
//
// - Logo + business name from config/business.ts
// - Links: Home, Shop, Templates, Pricing, Admin
// - WhatsApp CTA button (green) on desktop and inside mobile menu
// - Mobile-first: hamburger menu under md breakpoint
// - Navy background, white text, rounded-full buttons
//
// SECURITY: Public links only. No secrets.
// ─────────────────────────────────────────────────────────────

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { businessConfig } from "@/config/business";

// Navigation links. Keep them in one place so they are easy to edit.
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Templates", href: "/#templates" },
  { label: "Pricing", href: "/pricing" },
  { label: "Demo", href: businessConfig.liveDemoUrl },
  { label: "Buy", href: businessConfig.buyUrl },
  { label: "Admin", href: "/admin" },
];

// Build a safe wa.me link.
function whatsappHref(number: string): string {
  const digits = number.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hello ${businessConfig.businessName}, I would like to ask a question.`
  );
  return `https://wa.me/${digits}?text=${message}`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-sm">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Main navigation"
      >
        {/* Logo / business name */}
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-sm font-black text-black"
          >
            {businessConfig.businessName.charAt(0)}
          </span>
          <span className="text-sm font-bold sm:text-base">
            {businessConfig.businessName}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop WhatsApp CTA */}
        <a
          href={whatsappHref(businessConfig.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 md:inline-block"
        >
          Order on WhatsApp
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-full p-2 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-navy px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref(businessConfig.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full bg-[#25D366] px-5 py-3 text-center text-sm font-bold text-white"
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
