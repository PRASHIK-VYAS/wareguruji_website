# Decisions & Assumptions

## Source of truth
- Requirements PDF owns screens, features, content, **colors**, fonts, languages.
- Design reference image owns layout structure / UI chrome only (pill nav, radii, scroller, accordion, footer wordmark). Never purple/template branding.

## Product
- Company hosting = partner portals at `/partners/[slug]` + company login (not separate company websites).
- Students interact via school login (activity/project sharing), not a separate student auth app.
- Home section order follows requirements p.5; design-ref patterns are visual language only.

## Auth & security
- Mobile OTP only (no passwords). Dev OTP `123456` when `NODE_ENV=development`.
- JWT access (15m) + rotating refresh in httpOnly cookies; `COOKIE_DOMAIN=.wareguruji.com` in prod for SSO to erp/learn.
- Scope enforcement in Nest guards + repository filters. Postgres RLS deferred (documenting ops complexity vs benefit on current stack); revisit before launch if multi-tenant isolation needs DB-level defence.

## Tech
- Hand-typed `packages/api-client` on shared zod; OpenAPI `pnpm gen:api` wired in hardening phase.
- Console adapters for SMS / WhatsApp / Email in development.
- MinIO locally; S3/R2 in production via same interface.
- Long-form Marathi/Hindi story copy is machine-assisted and marked for **native review before launch**.

## Content
- Demo seed data is labelled demo and wipeable via `pnpm db:seed:demo` vs `pnpm db:seed:base`.
- Never invent awards/stats/quotes; placeholders listed in `PLACEHOLDERS.md`.
