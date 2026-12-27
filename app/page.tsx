// app/page.tsx
// ─────────────────────────────────────────────────────────────
// LANDING PAGE — Business Starter (Developer Edition)
//
// Sections:
//   1. Navbar
//   2. Hero (Navy bg, title, subtitle, Live Demo + Buy Now)
//   3. Stats bar (20+ Projects | 15+ Happy Clients | 1 Day Setup)
//   4. 3 Template Cards (Business Website, School System, eCommerce)
//   5. How it works (3 steps)
//   6. Stack strip (Next.js + Supabase + MarzPay + Vercel)
//   7. Footer + floating WhatsApp button
//
// All text/links come from config/business.ts where applicable.
// SECURITY: Public marketing page only. No secrets.
// ─────────────────────────────────────────────────────────────

import Link from "next/link";
import { CheckCircle2, ArrowRight, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { businessConfig } from "@/config/business";

// ── Template cards data ───────────────────────────────────────
// These are the three starter templates shown on the landing page.
const templates = [
  {
    id: "business-website",
    name: "Business Website",
    price: 180000,
    tagline: "For shops, salons, restaurants",
    features: [
      "Company profile & services",
      "Mobile responsive",
      "WhatsApp chat",
      "Google Maps & SEO",
    ],
    href: "/shop", // demo destination for now
    popular: false,
  },
  {
    id: "school-system",
    name: "School System",
    price: 320000,
    tagline: "Students, fees, results",
    features: [
      "Student records",
      "Fees & MoMo payments",
      "Results & reports",
      "Parent SMS / WhatsApp",
    ],
    href: "/shop", // demo destination for now
    popular: true,
  },
  {
    id: "ecommerce",
    name: "eCommerce",
    price: 250000,
    tagline: "MoMo + WhatsApp orders",
    features: [
      "Full online shop",
      "Cart & checkout",
      "MTN & Airtel MoMo",
      "Admin dashboard",
    ],
    href: "/shop", // demo destination for now
    popular: false,
  },
];

// Format a number as UGX, e.g. 320000 → "320,000 UGX".
function formatUGX(amount: number): string {
  return `${amount.toLocaleString("en-UG")} ${businessConfig.currency}`;
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
          {/* Left: copy + buttons */}
          <div>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              {businessConfig.hero.title}
            </h1>
            <p className="mt-4 text-sm text-white/80 sm:text-base">
              {businessConfig.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={businessConfig.liveDemoUrl}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:opacity-90"
              >
                <ShoppingCart className="h-4 w-4" />
                Live Demo
              </Link>

              <a
                href={businessConfig.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-black hover:opacity-90"
              >
                Buy Now $69
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: simple laptop mockup (CSS only, no image needed) */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm rounded-2xl bg-white/5 p-3 shadow-lg ring-1 ring-white/10">
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs font-bold text-navy">MyStore Dashboard</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-bg p-3">
                    <p className="text-[10px] text-text/60">Revenue</p>
                    <p className="text-sm font-bold text-navy">
                      1,450,000 UGX
                    </p>
                  </div>
                  <div className="rounded-lg bg-bg p-3">
                    <p className="text-[10px] text-text/60">Orders</p>
                    <p className="text-sm font-bold text-navy">128</p>
                  </div>
                </div>
                <div className="mt-3 h-3 w-full rounded-full bg-bg" />
                <div className="mt-2 h-3 w-2/3 rounded-full bg-bg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────────────────── */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-6 text-center sm:px-6">
          {businessConfig.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl font-black text-navy sm:text-2xl">
                {stat.value}
              </p>
              <p className="text-xs text-text/60 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TEMPLATE CARDS ──────────────────────────────────── */}
      <section id="templates" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-black text-navy sm:text-3xl">
            Choose Your Starter
          </h2>
          <p className="mt-2 text-sm text-text/70">
            Ready-made templates with MoMo, WhatsApp and admin built in.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="relative flex flex-col rounded-2xl bg-white p-6 shadow-card"
            >
              {tpl.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-black">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-lg font-bold text-navy">{tpl.name}</h3>
              <p className="mt-1 text-sm text-text/60">{tpl.tagline}</p>

              <p className="mt-4 text-2xl font-black text-navy">
                {formatUGX(tpl.price)}
              </p>

              <ul className="mt-4 flex-1 space-y-2">
                {tpl.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={tpl.href}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:opacity-90"
              >
                Use This Template
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-center text-2xl font-black text-navy sm:text-3xl">
            How It Works
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Change config",
                text: "Edit one config file with your business name, WhatsApp number and colors.",
              },
              {
                step: "2",
                title: "Add products",
                text: "Add your products, prices in UGX and categories from the admin dashboard.",
              },
              {
                step: "3",
                title: "Go live",
                text: "Deploy to Vercel, connect your domain, and start taking MoMo + WhatsApp orders.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-3 text-base font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-text/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STACK STRIP ─────────────────────────────────────── */}
      <section className="border-t border-black/5 bg-bg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-4 py-8 text-sm font-bold text-navy sm:gap-8 sm:px-6">
          <span>Next.js</span>
          <span className="text-black/20">•</span>
          <span>Supabase</span>
          <span className="text-black/20">•</span>
          <span>MarzPay</span>
          <span className="text-black/20">•</span>
          <span>Vercel</span>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
