# Business Starter — Build Notes

Running log of every decision, file, and security step for the **Developer Edition template** (single business per deployment — not the multi-tenant SaaS).

---

## Environment

- Repo: `carlosdeugandaa/business-starter-`
- Hosting: Vercel
- Workflow: phone-first, file-by-file, test on Vercel preview before next file
- No local npm required for normal edits

---

## Locked decisions

- Stack: Next.js App Router + TypeScript + Tailwind + Supabase + MarzPay (mock first) + Vercel
- No Prisma, Docker, Redis, microservices
- Single font: Inter
- Mobile-first: must work at 360px
- Prices always in UGX
- WhatsApp button on every page
- Public config in `config/*`; secrets in Vercel env vars only
- MarzPay key lives in Vercel Environment Variables (server-side), never in code
- Developer Edition only right now (not SaaS)
- Themes: 3 selectable via CSS variables
  - Default: Navy / Royal Blue / Gold
  - Emerald Trade: Deep Emerald / Emerald / Amber Gold
  - Royal Burgundy: Deep Burgundy / Crimson / Warm Gold
- Sales channels: carlosdeuganda.dev, Gumroad, Envato (expand later)
- Live demo must exist and be restricted/mocked
- ZIP delivery for buyers; they connect own Supabase + MarzPay + Vercel

---

## Security baseline

- Next.js patched to **15.1.9** (CVE-2025-66478 / React2Shell fixed)
- `eslint-config-next` matched to 15.1.9
- Removed Clerk, OpenAI, Resend, Radix/Shadcn demo packages
- Secrets: server-only env vars; no `NEXT_PUBLIC_` on secrets
- RLS required on exposed tables
- Server-side price recalculation; store item/price snapshots
- Webhook signature verification + idempotency (when MarzPay is real)
- Controlled first-admin bootstrap (no open "first signup = admin")
- Release security tests listed in blueprint must pass before v1

---

## Cleanup completed

- [x] `package.json` cleaned (Next 15.1.9, React 19, Supabase, lucide-react, clsx, tailwind-merge)
- [x] `tailwind.config.ts` replaced (design tokens via CSS vars, no Radix/animate plugin)
- [x] `app/globals.css` replaced (3 themes via CSS variables, base styles, micro-interactions)
- [x] `app/layout.tsx` replaced (Inter font, default theme attr, minimal providers)
- [x] `app/page.tsx` placeholder (design token check)
- [x] `hooks/use-mobile.tsx` deleted
- [x] `lib/utils.ts` kept (`cn()` with clsx + tailwind-merge)
- [x] Confirmed no leftover files from old template

---

## Files created (in order)

1. `README.md` — project overview, stack, design system, config/secrets split, security, selling/licensing, status checklist
2. `NOTES.md` — this file

---

## Phased roadmap (Developer Edition)

- Phase 0 — Foundation: repo, env, config skeleton, themes, docs
- Phase 1 — Public landing page (Navbar, Hero, Stats, Templates, How it works, Stack strip, Footer)
- Phase 2 — Storefront (`/shop`, `/shop/[slug]`)
- Phase 3 — Cart + checkout (mock payment first)
- Phase 4 — Auth (Supabase; customer/admin; controlled first-admin)
- Phase 5 — Admin core (dashboard, orders, products, customers, settings)
- Phase 6 — Backend hardening (RLS, constraints, server authorization, payment states, logging)
- Phase 7 — Themes/config page (3 themes selectable)
- Phase 8 — Packaging & docs (env template, seed, license, changelog, buyer setup guide)
- Phase 9 — Demo & sales (restricted Vercel demo, product page)
- Phase 10 — SaaS discovery (separate future design — NOT now)

---

## Next up

- [ ] `config/business.ts`
- [ ] `config/themes.ts`
- [ ] `config/features.ts`
- [ ] `.env.example`
- [ ] `lib/supabase.ts`
- [ ] `lib/marzpay.ts` (mock adapter + TODO for Vercel key)
- [ ] `components/Navbar.tsx`
- [ ] `components/Footer.tsx`
- [ ] `components/WhatsAppButton.tsx`
- [ ] `app/page.tsx` (real Landing)

---

## Testing log

- Security patch deploy: green
- Cleanup deploy: green
- Placeholder page: pending confirmation
- README/NOTES: pending confirmation

## 2026-12-30 03:55 UTC — Add a comment line at the top of README.md saying "# Sales W
- **Goal:** Add a comment line at the top of README.md saying "# Sales Website"
- **Files added:** none
- **Files modified:** README.md
- **Files deleted:** none
- **Commands run:** none
- **Results:** -
- **Notes:** Inserted a new heading line '# Sales Website' at the very top of README.md without altering existing content.
- **Git commit:** pending
