# Deployment

## Local

`docker compose -f infra/docker/docker-compose.yml up -d` then `pnpm dev`.

## Production sketch

- Build `apps/web` and `apps/api` Docker images
- `infra/docker/docker-compose.prod.yml` + nginx reverse proxy
- Env from secrets manager; never commit `.env`
- Daily Postgres backup: `infra/scripts/backup-db.sh` → S3
- Health: `/api/v1/health` and `/api/v1/health/ready`
- Bind API to `0.0.0.0:$PORT` (Render-compatible)

## CI

GitHub Actions: install → prisma generate → lint → typecheck → test → build.
