# Sales Website
# Business Starter — Developer Edition

A commercial, reusable business website and management template built first for **Uganda**, designed so it can later serve other countries.

> **Scope of this edition:** Developer Edition template only. A buyer downloads the source code, connects their own accounts (Supabase, MarzPay, Vercel), customizes one config area, and deploys their own independent copy. This is **not** the multi-tenant SaaS.

---

## What it is for

Launch a real small business online in about 1 day:

- Shop / eCommerce
- School
- Salon
- Restaurant
- Service business

With MoMo payments, WhatsApp orders, and an admin dashboard already built.

One business per deployment. The buyer changes public settings and colors — no need to rewrite app code.

---

## Stack (locked)

- **Next.js** (App Router) + **TypeScript** + **Tailwind CSS**
- **Supabase** — Database, Auth, Storage
- **MarzPay** — Payments (MTN MoMo / Airtel Money) — mocked initially, server-side adapter later
- **Vercel** — Hosting

Not used: Prisma, Docker, Redis, microservices.

Security baseline: Next.js patched to `15.1.9` (CVE-2025-66478 / React2Shell fixed).

---

## Design system (strict)

| Token | Value | Use |
|---|---|---|
| Navy | `#0B1220` | Headers, sidebar, footer, hero |
| Royal Blue | `#2563EB` | Primary buttons, links, active states |
| Gold | `#F5B301` | Buy / Pay / Approve / highlights |
| Light Grey | `#F1F5F9` | Page background |
| White | `#FFFFFF` | Cards |
| Black Text | `#111827` | Main text |

Rules:
- Cards: `rounded-2xl`, white, shadow, `p-6`
- Buttons: `rounded-full`, bold, `py-3 px-6`
- Primary = Blue bg + white text
- Money / Buy / Approve = Gold bg + black text
- Prices always in **UGX**
- WhatsApp button on every page
- Font: **Inter** only
- Mobile-first, must work perfectly at 360px
- Tailwind only, no custom CSS files

Three selectable themes are supported via CSS variables:
1. **Default** — Navy / Royal Blue / Gold
2. **Emerald Trade** — Deep Emerald / Emerald / Amber Gold
3. **Royal Burgundy** — Deep Burgundy / Crimson / Warm Gold

---

## Configuration and secrets

Public settings live in config files (safe for browser). Secrets live only in environment variables.

- `config/business.ts` — business name, tagline, contact, WhatsApp, currency, public links
- `config/themes.ts` — 3 themes
- `config/features.ts` — feature switches
- Database `business_settings` — runtime editable settings (admin only)
- **Secrets** — Vercel Environment Variables / `.env.local` only
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (server only)
  - `MARZPAY_API_KEY` (server only)
  - `MARZPAY_WEBHOOK_SECRET` (server only)
  - `NEXT_PUBLIC_DEMO_MODE`

**Never** put MarzPay or Supabase service-role keys in `config/`, browser code, or GitHub.

---

## Security priorities

- Server-side authorization for every sensitive route/action
- Row Level Security (RLS) enabled and tested
- Never trust browser prices/totals — recalculate on server
- Webhook signature verification, amount checks, idempotent callbacks
- Safe file uploads (size, MIME, extension)
- Rate-limited login and sensitive endpoints
- Safe error messages (no SQL/stack traces)
- Audit important admin/payment events
- Controlled first-admin setup (no open "first signup = admin" rule)

---

## Development / build flow

- Repo: `carlosdeugandaa/business-starter-`
- Hosting: Vercel
- Files are committed one at a time and tested on Vercel preview before the next file.
- No local `npm` required for normal edits (phone-friendly workflow).

---

## Selling and licensing

- Sold via `carlosdeuganda.dev`, Gumroad, and Envato (expanding later)
- Delivery: source-code ZIP and/or private Git repository
- Buyer connects their own Supabase, MarzPay, Vercel, and domain
- A restricted live demo is hosted on Vercel (mock payments, clearly labeled)
- Paid setup/support services may be offered separately
- Versioning: semantic versioning, Git tags, `CHANGELOG.md`
- Safe update rule: backup → read release notes → test on staging → update code → apply migrations → smoke test → deploy

---

## Status

- [x] Repo cleaned (Clerk/OpenAI/Resend/Radix removed)
- [x] Next.js patched to 15.1.9
- [x] Tailwind + theme variables wired
- [x] Root layout + Inter font
- [ ] Config files
- [ ] Landing page
- [ ] Storefront
- [ ] Cart + checkout
- [ ] Auth
- [ ] Admin
- [ ] Pricing
- [ ] Database schema + RLS
- [ ] Packaging + docs