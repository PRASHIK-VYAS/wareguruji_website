#!/usr/bin/env bash
set -euo pipefail
FILE=${1:?usage: restore-db.sh backup.sql.gz}
gunzip -c "$FILE" | docker compose -f infra/docker/docker-compose.yml exec -T postgres \
  psql -U wareguruji wareguruji
