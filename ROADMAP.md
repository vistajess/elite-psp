# Elite-PSP — Revenue Improvement Checklist

## Context

Per-model promotional template (Next.js 16, Tailwind v4, MDX, zod, fully static, one Vercel project per model at `<slug>.elite-psp.com`). Current conversion path is WhatsApp/Telegram deep-link only. No analytics, no intake form, no payment integration, no availability surface, no retention loop, no agency hub.

Direction agreed this session:
- Light Supabase backend (intake, screening, deposits, analytics).
- Both per-model microsites AND an agency hub at `elite-psp.com`.
- All four funnel stages are leaky: traffic, conversion, inquiry→booking, retention.

Tick items as you ship them. Each phase is independently shippable.

---

## Phase 0 — Hygiene & quick wins (no backend, ~1 day)

- [ ] Fix content drift in `content/mae/config.ts` + `content/mae/bio.mdx` — city mismatch (Taguig vs Lisbon/Paris), placeholder WhatsApp `+351900000000`, placeholder Telegram `maecompanion`
- [ ] Replace Unsplash gallery + hero placeholders with real photos in `public/models/mae/` (hero + 10 gallery)
- [ ] Add sticky mobile floating WhatsApp CTA visible on scroll in `app/layout.tsx`
- [ ] Add `Person` + `LocalBusiness` JSON-LD in `app/layout.tsx` metadata (pull from `model.name/city/languages/contact`)
- [ ] Expand `scripts/check-copy.ts` to scan `app/` and `components/` (currently only `content/`)
- [ ] Make `model.seo.ogImage` required in `lib/types.ts`; generate via `next/og` from hero + name
- [ ] Add a static `/availability` page driven by a date array in `content/<slug>/config.ts` ("Lisbon Apr 2–20, Paris Apr 21–27…")
- [ ] Switch `robots: { index: true, follow: false }` → `follow: true` in `app/layout.tsx:93` for indexable pages

**Critical files:** `content/mae/config.ts`, `content/mae/bio.mdx`, `next.config.ts`, `app/layout.tsx`, `lib/types.ts`, `scripts/check-copy.ts`, `components/CTAButtons.tsx`

---

## Phase 1 — Measure the funnel (~1 day)

- [ ] Install Plausible Analytics via `next/script` in `app/layout.tsx`
- [ ] Update `app/privacy/page.tsx:30–31` copy (currently claims "no analytics")
- [ ] Add `lib/analytics.ts` helper; fire 4 events:
  - [ ] `cta_whatsapp_click` (in `components/CTAButtons.tsx`)
  - [ ] `cta_telegram_click` (in `components/CTAButtons.tsx`)
  - [ ] `gallery_open_lightbox` (in `components/GalleryGrid.tsx`)
  - [ ] `services_view_rate` (in `components/ServicesList.tsx`)
- [ ] Create Supabase `events` table (timestamp, model_slug, event_name, session_id, utm_*)
- [ ] Mirror Plausible events to Supabase `events` via `/api/track` route
- [ ] Capture inbound `utm_source/medium/campaign` on first page view, persist to sessionStorage

**Critical files:** new `lib/analytics.ts`, new `app/api/track/route.ts`, `app/layout.tsx`, `components/CTAButtons.tsx`, `components/GalleryGrid.tsx`, `components/ServicesList.tsx`, `app/privacy/page.tsx`, new Supabase migration `events`

---

## Phase 2 — Lead capture & screening intake (~3 days)

Highest-leverage change. Today every inquiry forces WhatsApp/Telegram open — loses anyone on a corporate device or wanting an anonymous careful first message.

- [ ] Build inline intake form on `/contact` alongside (not replacing) existing CTAs
  - [ ] Fields: preferred date window, type, city, name, contact preference, optional message (~10 fields max)
  - [ ] Honeypot + Cloudflare Turnstile (spam will be heavy)
- [ ] Create Supabase `inquiries` table with RLS (only the model can read; service role inserts)
- [ ] `app/api/inquiries/route.ts` — accepts form POST, validates with zod, inserts row
- [ ] Notification on new inquiry: Resend email + Telegram bot push (`@<model>_alerts_bot`)
- [ ] Two-step screening flow on a `/screening/[token]` page (token emailed after inquiry approval):
  - [ ] Government ID upload to Supabase Storage bucket (private)
  - [ ] LinkedIn / professional reference field
  - [ ] Optional third-party screening agency reference (P411 / Date-Check)
- [ ] Create Supabase `screening_submissions` table
- [ ] Set up pg_cron job: purge screening uploads at 30 days, inquiries at 180 days unless converted
- [ ] Update `app/privacy/page.tsx` to document retention policy

**Compliance note:** Storing government IDs is sensitive. Consider routing screening through P411/Preferred411 instead of storing IDs yourself — lower legal exposure. If you do store them, 30-day auto-purge + RLS + encryption-at-rest is the minimum bar.

**Critical files:** new `app/contact/InquiryForm.tsx` (client), new `app/api/inquiries/route.ts`, new `app/screening/[token]/page.tsx`, new `app/api/screening/route.ts`, Supabase migrations, `lib/supabase.ts`, `lib/supabase-server.ts`

---

## Phase 3 — Deposit collection (~2 days)

The 30% deposit (FAQ q4) is off-platform today. Friction here directly costs bookings.

- [ ] Apply for Stripe account positioned as "social companionship retainer" (matches existing `notOffered` posture)
- [ ] Apply for SegPay or CCBill fallback (adult-friendly, in case Stripe freezes)
- [ ] Generate Stripe Payment Link per approved inquiry (in admin from Phase 7, or manual for now)
- [ ] `app/api/stripe/webhook/route.ts` — handle `checkout.session.completed`, flip inquiry → `confirmed`
- [ ] Create Supabase `bookings` table (inquiry_id FK, tier, amount, deposit_paid_at, scheduled_for, status)
- [ ] Confirmation email + ICS calendar invite sent on `deposit_paid` webhook (Resend)
- [ ] Automatic Stripe refund on cancellation >48hr per FAQ q5 policy

**Critical files:** new `app/api/stripe/webhook/route.ts`, new `app/api/bookings/route.ts`, Supabase migration `bookings`, Resend templates

---

## Phase 4 — Traffic / SEO / discovery (~3 days + ongoing)

- [ ] Multilingual `/about` mirrors using `next-mdx-remote` — `bio.pt.mdx` + `bio.fr.mdx` (Mae speaks EN/PT/FR per `model.languages`)
- [ ] City-specific landing pages: `/companion-lisbon`, `/companion-paris`, `/companion-porto`
  - [ ] Localized hero copy + city schema + that city's travel availability
- [ ] `/journal` MDX-based blog reusing `components/mdx-components.tsx`; aim 1 post/month
- [ ] Update `app/sitemap.ts` to generate city + journal entries
- [ ] Submit sitemap to Google Search Console
- [ ] Get listings on vertical-appropriate directories (Slixa / TER equivalents)
- [ ] Add `lib/types.ts` extensions: localized bio paths, city pages config

**Critical files:** new `app/about/[lang]/page.tsx`, new `app/(cities)/` route group, new `app/journal/[slug]/page.tsx`, `app/sitemap.ts`, `lib/types.ts`

---

## Phase 5 — Agency hub at `elite-psp.com` (~4 days)

Apex domain currently has no content. Brand-trust + cross-sell asset is missed.

- [ ] Sibling Next.js project (`elite-psp-hub/`) — uses pnpm workspace (already configured)
- [ ] Reads `agency_models` table from Supabase; each card links to subdomain
- [ ] Concierge intake form: trip details → matching logic → forward to matched model's intake pre-filled with `utm_source=agency_hub`
- [ ] Brand trust pages: vetting process, roster rationale, press/editorial, founder story
- [ ] `robots.txt` on hub = `index: true, follow: true`
- [ ] Extract `lib/themes.ts` + `app/globals.css` `@theme` block into shared `@elite-psp/ui` workspace package

**Critical files:** new sibling project `elite-psp-hub/`, Supabase `agency_models` table, pnpm workspace root, new `packages/ui/`

---

## Phase 6 — Retention & repeat bookings (~3 days)

Acquiring a new client costs 5–10x more than rebooking one. No follow-up loop exists today.

- [ ] Post-booking email sequence (Resend templates triggered from `bookings` rows via pg_cron):
  - [ ] +1 day: thank-you with soft hold-the-date link
  - [ ] +30 days: travel calendar update for matched cities
  - [ ] +90 days: birthday/anniversary reminder (if collected during screening)
- [ ] Add VIP tier service entry: "Monthly retainer / priority booking" (high-margin, lock-in)
- [ ] Gift cards / pre-paid 5-dinner & 10-dinner packages as Stripe Payment Links
- [ ] Travel calendar geo-blast: when a model adds dates to a city, email past clients in that city (opt-in)
- [ ] One-tap "request another evening" rebooking link in every confirmation email (pre-fills intake from prior booking)
- [ ] Supabase `email_subscriptions` table + opt-in flow

**Critical files:** new `lib/email/sequences.ts`, Supabase `email_subscriptions` migration + pg_cron schedulers, Resend templates, `content/mae/config.ts` (VIP service entry)

---

## Phase 7 — Operational admin dashboard (~2 days)

Without this, the model can't triage fast enough for Phases 2–3 to deliver value.

- [ ] Protected `/admin` route group using Supabase Auth magic-link (single email allow-list per microsite)
- [ ] Inquiry inbox: list pending, quick-actions (request screening, send Stripe link, decline, snooze)
- [ ] Calendar view: confirmed bookings + travel windows
- [ ] Settings panel: edit tagline/availability/services rates without redeploying
  - [ ] Extend `lib/model.ts` to merge static `content/<slug>/config.ts` with DB overrides (reuse existing zod `ModelConfig` schema as merged validator)
- [ ] Funnel dashboard pulling from Phase 1's `events` table: visits → inquiries → screenings → deposits → confirmed
- [ ] RLS policies: each model sees only their own data

**Critical files:** new `app/admin/` route group, `lib/model.ts` (extend), new `lib/supabase-server.ts`, Supabase RLS policies, new `app/api/admin/*` routes

---

## Cross-cutting

- [ ] Apply for Stripe + SegPay **now** — adult-adjacent onboarding takes 2–6 weeks; don't wait for Phase 3
- [ ] Phase 0 "expand check-copy.ts" must land **before** Phase 4 (journal) and Phase 5 (hub copy)
- [ ] Shared Supabase project with `model_slug` column + RLS (recommended over one project per model)
- [ ] Every Supabase table gets a retention policy from day one
- [ ] Home/About/Services/Gallery/FAQ stay pure server components — only `/contact`, `/admin`, and event-tracking touch Supabase from the client

---

## Recommended sequencing

| Week | Phase |
|------|-------|
| 1 | Phase 0 + Phase 1 |
| 2 | Phase 2 |
| 3 | Phase 3 |
| 4 | Phase 7 |
| 5–6 | Phase 4 |
| 7 | Phase 6 |
| 8+ | Phase 5 (move earlier when second model onboards) |

---

## Verification per phase

- [ ] Phase 0: `pnpm build` green; mobile + desktop smoke; Lighthouse > 90
- [ ] Phase 1: events appear in Plausible and Supabase `events` within seconds of click
- [ ] Phase 2: form submit → row in `inquiries` → email + Telegram alert; Turnstile blocks spam
- [ ] Phase 3: Stripe test-mode payment → webhook → `bookings.status = confirmed` → ICS email received
- [ ] Phase 4: Google Rich Results Test passes; PT/FR variants serve correct `<html lang>`; sitemap updated
- [ ] Phase 5: concierge form → forwarded inquiry pre-fills correct model's intake with attribution UTM
- [ ] Phase 6: scheduled emails fire on pg_cron; geo-blast respects opt-in
- [ ] Phase 7: magic-link login works; RLS blocks cross-model data; config edits appear on public site
