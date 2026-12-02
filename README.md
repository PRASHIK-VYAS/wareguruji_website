# wareguruji.com — मिशन रयतेची शाळा

Full-stack monorepo for Mission Raytechi Shala: public website, school journey (10 levels), CSR partner portal, and admin — with NestJS API, PostgreSQL, Redis, and S3-compatible storage.

## Quick start

```bash
# 1) Infra
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
docker compose -f infra/docker/docker-compose.yml up -d

# 2) Install & generate
pnpm install
pnpm db:generate
pnpm --filter @wareguruji/api exec prisma migrate dev --name init
pnpm db:seed

# 3) Dev (web :3000, api :4000)
pnpm dev
```

Open http://localhost:3000/mr

### Demo logins

Password for all seeded users: **`Ware@1234`**  
OTP for Join / legacy OTP login (dev): **`123456`**

| Role | Mobile | Login as |
|------|--------|----------|
| Super admin | `9999999999` | Admin |
| Content editor | `9999999998` | Admin |
| School principal | `9888888888` | School |
| School teacher | `9888888887` | School |
| Company user | `9777777777` | CSR company |
| Visitor demo | `9666666666` | Visitor |

Admin CMS: `/admin/content` (after Admin login).

## Structure

- `apps/web` — Next.js App Router, next-intl (`mr` default, `en`, `hi`)
- `apps/api` — NestJS `/api/v1`, Swagger at `/api/docs`
- `packages/shared` — zod schemas & enums (single source of truth)
- `packages/api-client` — typed fetch client
- `packages/config` — design tokens (village green + saffron)
- `infra/docker` — Postgres, Redis, MinIO, Mailpit

## Adding a language

1. Add locale to `packages/shared` / `packages/i18n` and `apps/web` routing
2. Create `apps/web/messages/<locale>.json`
3. CMS JSONB fields already support `mr|en|hi`

## Adding ERP / LMS apps later

Create `apps/erp` or `apps/lms` consuming `packages/*`. Auth is cookie SSO on `.wareguruji.com` via `/auth/sso/session` — no API contract change required beyond new modules.

## Swapping providers

SMS / WhatsApp / Email use adapter interfaces under `apps/api/src/infra/providers`. Set `SMS_PROVIDER`, `WHATSAPP_PROVIDER`, `EMAIL_PROVIDER` (`console` for local).

## Scripts

- `pnpm db:seed:base` — geography, pillars, levels, admin
- `pnpm db:seed:demo` — wipeable demo schools/company/project
- `pnpm gen:api` — OpenAPI client codegen hook
- `pnpm test` / `pnpm lint` / `pnpm build`

## Docs

See `docs/` for ARCHITECTURE, API, DATA_MODEL, SSO, DEPLOYMENT, CONTRIBUTING. Also `DECISIONS.md` and `PLACEHOLDERS.md`.
