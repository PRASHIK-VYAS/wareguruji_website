#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +%Y%m%d_%H%M%S)
OUT=${BACKUP_DIR:-./backups}/wareguruji_${STAMP}.sql.gz
mkdir -p "$(dirname "$OUT")"
docker compose -f infra/docker/docker-compose.yml exec -T postgres \
  pg_dump -U wareguruji wareguruji | gzip > "$OUT"
echo "Wrote $OUT"
# Optional: aws s3 cp "$OUT" "s3://${BACKUP_S3_BUCKET}/db/"
