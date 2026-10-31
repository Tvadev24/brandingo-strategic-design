#!/usr/bin/env bash
# Build step for Vercel: compile the API, update the database schema, add the starter content,
# then build the website.
set -euo pipefail

# Migrations need a direct connection; Neon's Vercel integration provides one as
# DATABASE_URL_UNPOOLED (the regular DATABASE_URL goes through the connection pooler).
MIGRATE_URL="${DATABASE_URL_UNPOOLED:-${DATABASE_URL:-}}"
if [ -z "$MIGRATE_URL" ]; then
  echo "DATABASE_URL is not set. Connect a Postgres database (Storage → Neon) in the Vercel project first." >&2
  exit 1
fi

cd backend
npm run build
DATABASE_URL="$MIGRATE_URL" npx prisma migrate deploy
# Idempotent: adds the services and articles if missing, and the first admin if SEED_ADMIN_* are set
DATABASE_URL="$MIGRATE_URL" npx tsx prisma/seed.ts
cd ..

npm --prefix frontend run build
