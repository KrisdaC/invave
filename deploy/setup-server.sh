#!/usr/bin/env bash
# One-time system setup for a fresh Ubuntu 24.04 LTS server.
# Run as a user with sudo access: bash deploy/setup-server.sh
set -euo pipefail

echo "==> Updating system packages"
sudo apt update && sudo apt upgrade -y

echo "==> Adding swap space (npm ci / next build can OOM on small VPS instances)"
if [ -f /swapfile ]; then
  echo "    /swapfile already exists, skipping"
else
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi
free -h

echo "==> Installing base tools"
sudo apt install -y curl git build-essential ufw

echo "==> Installing Node.js 22.x LTS"
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

echo "==> Installing PostgreSQL"
sudo apt install -y postgresql postgresql-contrib

echo "==> Installing Nginx"
sudo apt install -y nginx

echo "==> Installing PM2 (process manager) globally"
sudo npm install -g pm2

echo "==> Configuring firewall (allow SSH + HTTP/HTTPS only)"
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable

echo ""
echo "==> Installed versions:"
node --version
npm --version
psql --version
nginx -v
pm2 --version

cat <<'EOF'

Done. Next steps (see DEPLOYMENT.md):
  1. Create the database:      deploy/setup-database.sh
  2. Clone the repo and configure .env
  3. Generate admin secrets:   node deploy/generate-admin-secrets.js
  4. Build and run with PM2 + Nginx
EOF
