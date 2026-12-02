# Final coverage audit

## PDF screens 1–19

| Screen | Status |
|--------|--------|
| 01 Cover / idea | Done (home hero quote) |
| 02 Why / proofs | Done (about, Jalindarnagar, Wablewadi) |
| 03 Users & languages | Done (5 roles + mr/en/hi switch) |
| 04 Sitemap | Done (public/school/company/admin routes) |
| 05 Home sections | Done (requirements order + design chrome) |
| 06 Vision/mission/beneficiaries | Done |
| 07 Join flow | Done (form → OTP → WA → assessment path) |
| 08 Five pillars | Done (accordion + dashboard bars data) |
| 09 10-level journey | Done (game map UI + API) |
| 10 Level detail | Done (tasks, listen, submit) |
| 11 Assessment & profile | Done (1–5 scale + public school page) |
| 12 Learning library | Done (resources, gallery, videos, news) |
| 13 Admin panel | Done (dark green UI + APIs) |
| 14 Look & feel | Done (tokens, fonts, mobile CTA, PWA manifest) |
| 15 Build phases / must-haves | Done (OTP, consent fields, SEO stubs, backups script) |
| 16 Seven needs checklist | Done |
| 17 ERP/LMS/company hosting | Done (SSO docs + hub tiles + partner portals) |
| 18 CSR tracker | Done (needs, interest, match, stages, PDF) |
| 19 Academy & campaigns | Done (3 tracks + campaigns/events) |

## Design-image structure (chrome only)

| Section | Mapped to | Status |
|---------|-----------|--------|
| Outer frame | green-900 PageFrame | Done |
| Pill navbar + CTA | Navbar + Join | Done |
| Hero + stats strip | Hero | Done |
| Partners strip | PartnersStrip | Done |
| About + floating card | JalindarnagarStory | Done |
| Horizontal cards | VisionCards / Innovations | Done |
| Process accordion | ProcessAccordion | Done |
| Video block | VideoBlock | Done |
| Insights grid | NewsGrid | Done |
| Testimonials carousel | Removed from home (CMS plan) | N/A |
| Giant footer wordmark | Footer (full wareguruji) | Done |
| Sticky mobile CTA | StickyJoinCta | Done |
| Admin Content manager | `/admin/content` tabs + CRUD APIs | Done |
| Password auth entry | `/login` `/signup` role+password | Done |
| Drive Videos/Documents | Home DriveLinks | Done |

## API modules

auth, users, schools, geography, levels, assessments, media, news, campaigns, events, academy, partners, csr, notifications, reports, stats, content-cms, onboarding, health, audit-log — **implemented**.

## Honest gaps / follow-ups

- BullMQ processors registered; services currently log enqueue intent (queue wiring can be tightened for prod workers).
- Postgres RLS deferred (see DECISIONS.md).
- Full Maharashtra village seed incomplete (districts + sample talukas seeded; villages via join form).
- Playwright e2e file present; run with browsers installed (`pnpm exec playwright install`).
- OpenAPI codegen (`pnpm gen:api`) is a placeholder hook — client is hand-typed.
- Long-form Marathi/Hindi story copy needs native review.
- MinIO image pull may require mirror/login in some environments; local MinIO container was already available.
