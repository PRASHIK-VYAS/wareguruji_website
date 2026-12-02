# Architecture

```
Browser / PWA → apps/web (Next.js)
                 → packages/api-client
                 → apps/api (NestJS /api/v1)
                      → PostgreSQL (Prisma)
                      → Redis (OTP, BullMQ)
                      → S3/MinIO (presigned uploads)
                      → SMS / WhatsApp / Email adapters
```

Domain modules are self-contained under `apps/api/src/modules/*`. Shared types live only in `packages/shared`. Web features import other features only via `index.ts` barrels.

Future `apps/erp` and `apps/lms` reuse packages + the same cookie session.
