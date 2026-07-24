#!/usr/bin/env bash
# Creates the Postgres database and user for this app.
# Usage: DB_PASSWORD='a-strong-password' bash deploy/setup-database.sh [dbname] [dbuser]
set -euo pipefail

DB_NAME="${1:-invave_platform}"
DB_USER="${2:-invave}"

if [ -z "${DB_PASSWORD:-}" ]; then
  echo "Set DB_PASSWORD first, e.g.:"
  echo "  DB_PASSWORD='a-strong-password' bash deploy/setup-database.sh"
  exit 1
fi

sudo -u postgres psql <<SQL
CREATE DATABASE ${DB_NAME};
CREATE USER ${DB_USER} WITH ENCRYPTED PASSWORD '${DB_PASSWORD}';
GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};
ALTER DATABASE ${DB_NAME} OWNER TO ${DB_USER};
SQL

echo ""
echo "Database '${DB_NAME}' and user '${DB_USER}' created."
echo "Put this in your .env:"
echo "DATABASE_URL=\"postgresql://${DB_USER}:${DB_PASSWORD}@localhost:5432/${DB_NAME}?schema=public\""
