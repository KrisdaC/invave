# Invave

The Invave marketing site and content platform — a Next.js (App Router) frontend backed by PostgreSQL via Prisma, with a password-protected admin dashboard for editing site content without touching code.

## Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS 4
- **Backend**: Next.js API routes, Prisma 7 (via `@prisma/adapter-pg`)
- **Database**: PostgreSQL

## Pages

- `/` — homepage (hero, description, showreel, our work, our services, footer)
- `/portfolio` — grid of published portfolio posts
- `/portfolio/[id]` — individual post detail page with prev/next navigation
- `/about` — about page

## Admin

- `/admin/login` — password login (session cookie, no external auth provider)
- `/admin/homepage` — edit hero/description/showreel/footer content and service icons
- `/admin/posts` — create, edit, publish/unpublish, and delete portfolio posts (YouTube or Vimeo)
- `/admin/about` — edit About page content

Admin write routes are protected by a signed session cookie (see `src/lib/auth.ts`). Image fields support either pasting a path or uploading a file directly (stored under `public/uploads/`).

## Getting started

1. Copy `.env` and set `DATABASE_URL` to your local PostgreSQL instance.
2. Install dependencies and set up the database:

   ```bash
   npm install
   npx prisma migrate dev
   npm run db:seed
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `ADMIN_PASSWORD_HASH` | scrypt hash (`salt:hash`) for the admin login password |
| `ADMIN_SESSION_SECRET` | HMAC secret for signing admin session cookies |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID (optional; only loads in production) |
