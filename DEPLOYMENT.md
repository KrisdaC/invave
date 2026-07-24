# Deploying to Ubuntu 24.04 LTS

Stack: Node.js 22, PostgreSQL, Nginx (reverse proxy), PM2 (process manager).
Assumes a fresh server with a non-root sudo user and SSH access already working.

## 1. System setup (Node, Postgres, Nginx, PM2, firewall)

Copy the `deploy/` folder to the server (or clone the repo there first — see step 3),
then run:

```bash
bash deploy/setup-server.sh
```

This installs Node.js 22 LTS, PostgreSQL, Nginx, and PM2, and configures `ufw` to
only allow SSH and HTTP/HTTPS.

## 2. Create the database

```bash
DB_PASSWORD='choose-a-strong-password' bash deploy/setup-database.sh
```

This prints a `DATABASE_URL` — save it, you'll need it in step 4.

(Defaults to database `invave_platform` and user `invave`; pass different names
as extra args if you want: `setup-database.sh mydb myuser`.)

## 3. Clone the repo

```bash
cd ~
git clone https://github.com/KrisdaC/invave.git
cd invave
```

## 4. Configure environment variables

```bash
cp .env.example .env   # if you don't have one yet — otherwise just edit .env
```

Generate the admin auth secrets:

```bash
node deploy/generate-admin-secrets.js
```

This prints a random admin password (save it — shown once) plus
`ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET` to paste into `.env`.
(Pass your own password instead: `node deploy/generate-admin-secrets.js 'my-password'`.)

Fill in `.env` with:

```
DATABASE_URL="postgresql://invave:...@localhost:5432/invave_platform?schema=public"
ADMIN_PASSWORD_HASH="..."
ADMIN_SESSION_SECRET="..."
NEXT_PUBLIC_GA_ID="G-N2KGVGXNTH"   # optional
```

## 5. Install dependencies and set up the database schema

```bash
npm ci
npx prisma migrate deploy
npm run db:seed
```

> If `npm ci` gets killed partway through (check `dmesg | tail` for an
> out-of-memory kill), your server likely doesn't have enough RAM for the
> install and it needs swap space. `setup-server.sh` now adds a 2GB swapfile
> automatically on fresh installs; if you already ran an older version of the
> script, add swap manually before retrying:
> ```bash
> sudo fallocate -l 2G /swapfile
> sudo chmod 600 /swapfile
> sudo mkswap /swapfile
> sudo swapon /swapfile
> echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
> ```

`db:seed` only creates the singleton homepage/about/service-item content
rows — it does **not** populate the portfolio posts. Run this too (always,
on a fresh database):

```bash
npx tsx --env-file=.env prisma/import-posts.ts
```

Thumbnails are already committed to the repo (`public/uploads/posts/`), so
the script reuses the local file instead of re-downloading when one already
exists for a given post ID — it doesn't depend on the old WordPress image
URLs in the CSV still being reachable (they aren't, once DNS points at this
server instead of the old one). Safe and idempotent to re-run any time.

## 6. Build and start with PM2

```bash
npm run build
pm2 start ecosystem.config.js
pm2 save
pm2 startup   # follow the printed instructions to enable start-on-boot
```

Check it's up: `curl http://localhost:3000` should return HTML.

Useful PM2 commands: `pm2 logs invave-platform`, `pm2 restart invave-platform`,
`pm2 status`.

## 7. Nginx reverse proxy

```bash
sudo cp deploy/nginx.conf.template /etc/nginx/sites-available/invave
sudo ln -s /etc/nginx/sites-available/invave /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
```

Before testing, edit `/etc/nginx/sites-available/invave` and replace
`/path/to/invave` in the `location /uploads/` block with the actual absolute
path where you cloned the repo (e.g. `/root/invave`) — check with `pwd` from
inside the project directory. Then:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

The site is now reachable at `http://<server-ip>/`.

## 8. Domain + SSL (once you have a domain)

Point the domain's A record at the server's IP, then:

```bash
sudo apt install -y certbot python3-certbot-nginx
```

Edit `/etc/nginx/sites-available/invave`, replace `server_name _;` with
`server_name yourdomain.com;`, then:

```bash
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yourdomain.com
```

Certbot edits the Nginx config to serve HTTPS and sets up auto-renewal.

## Deploying updates later

```bash
cd ~/invave
git pull
npm ci
npx prisma migrate deploy
npm run build
pm2 restart invave-platform
```
