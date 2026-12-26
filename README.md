# Brandingo Strategic Design — Website & Admin

Company website, careers portal and admin dashboard.

```
frontend/   React 19 + Vite + TypeScript + Tailwind CSS 4 + Framer Motion + GSAP
backend/    Node.js + Express 5 + Prisma + PostgreSQL (REST API, JWT auth)
scripts/    Logo/OG image generation from the original brand file
```

## Requirements

- Node.js 20+ (tested with 22)
- PostgreSQL 14+ with a **UTF-8** database (needed for ₹, – and other non-ASCII text):
  `CREATE DATABASE vortexx ENCODING 'UTF8' TEMPLATE template0;`

## Quick start (from the project root)

No PostgreSQL installed? The root scripts include a local one.

```bash
npm run install:all   # first time only
npm run dev:all       # local PostgreSQL + API + website, all in one terminal
```

First time only, in a second terminal while `dev:all` is running: `npm run setup` (creates tables, adds
services, articles and the admin user from `backend/.env`).

Website: http://localhost:5173 · Admin: http://localhost:5173/admin

If you have your own PostgreSQL, set `DATABASE_URL` in `backend/.env` and use `npm run dev` instead of
`dev:all`.

## 1. Backend (manual)

```bash
cd backend
npm install
cp .env.example .env          # then edit DATABASE_URL, JWT_SECRET, SEED_ADMIN_*
npx prisma migrate deploy      # or `npm run db:migrate` in development
npm run db:seed                # services, starter articles, first super admin
npm run dev                    # http://localhost:5000
```

Create or reset a super admin at any time:

```bash
npm run admin:create -- --email you@company.com --name "Your Name" --password "Long-password-123"
```

## 2. Frontend

```bash
cd frontend
npm install
npm run dev                    # http://localhost:5173 (proxies /api to :5000)
```

Admin dashboard: `http://localhost:5173/admin`.

## Production

```bash
cd frontend && npm run build
cd ../backend && npm run build && NODE_ENV=production npm start
```

On Windows, stop the dev server before `npm run build` — `prisma generate` cannot replace the query
engine file while another process has it loaded.

With `NODE_ENV=production` the API also serves `frontend/dist`, so one Node process hosts the whole
site (put Nginx or a load balancer with HTTPS in front). To host the frontend separately, set
`VITE_API_URL` in the frontend and add that origin to `CORS_ORIGINS` in the backend. Note that the admin
session cookie is `SameSite=Strict`, so the API should share the site's domain.

### Deploying to Vercel

`vercel.json` deploys the whole site as one Vercel project: the website is served from
`frontend/dist` and the Express API runs as a serverless function (`api/index.js`) on the same domain.
Each build compiles the API, runs `prisma migrate deploy` and the (idempotent) seed, then builds the
website — see `scripts/vercel-build.sh`.

1. Import the GitHub repository in Vercel. Leave **Root Directory** as the repository root; the
   build settings come from `vercel.json`.
2. **Storage → Create Database → Neon (Postgres)** and connect it to the project. This adds
   `DATABASE_URL` (pooled, used at runtime) and `DATABASE_URL_UNPOOLED` (used for migrations).
3. **Settings → Environment Variables**: `NODE_ENV=production`, `JWT_SECRET`, `SITE_URL` and
   `CORS_ORIGINS` (both the site's URL), `SEED_ADMIN_NAME/EMAIL/PASSWORD` for the first admin, the
   `CLOUDINARY_*` keys and optionally `SMTP_*`.
4. Deploy (or redeploy after adding variables).

The function's disk is read-only, so **Cloudinary is required on Vercel**: images and résumés are
stored there (résumés as private, authenticated files that only admins can download through the API).
Without it, uploads and job applications return a "not configured" message.

## Content you must fill in (nothing is invented)

The site deliberately ships **without** made-up facts. Before launch, in **Admin → Website content**:

| What | Where | Until filled |
|---|---|---|
| Email, phone, address, hours, map | Website content → Company | hidden on the site |
| Social profiles | Website content → Social media | hidden |
| Years / projects / satisfaction counters | Website content → Highlights | capability figures shown (12 services, 24+ technologies, 10 industries, 7 steps) |
| Portfolio projects | Portfolio projects | empty state on /portfolio, section hidden on home |
| Testimonials | Testimonials | section hidden |
| Team members | Team | team photos shown instead |
| Job openings | Job openings | "send a general application" state |

Also review: the career benefits/culture copy in `frontend/src/data/company.ts`, the Privacy Policy and
Terms text in `frontend/src/pages/Legal.tsx` (have counsel review), and the budget ranges in
`BUDGETS`. Stock photography (Unsplash) is centralised in `frontend/src/data/images.ts` and
`frontend/src/data/industries.ts` — replace with real office/team photos when available.

## Email & uploads

- **SMTP** (`SMTP_*`): when empty, emails are logged to the console instead of sent. Notifications go to
  `ADMIN_NOTIFY_EMAIL` / `HR_NOTIFY_EMAIL`, or fall back to the emails set in Website content.
- **Cloudinary** (`CLOUDINARY_*`): used for images uploaded in the admin. When empty, images go to
  `backend/uploads/images`.
- **Résumés** are always stored privately in `backend/uploads/resumes` (never publicly served) and are
  only downloadable by signed-in Admin/HR users. Back this folder up with the database.

## Roles

| Role | Access |
|---|---|
| SUPER_ADMIN | Everything, including admin users |
| ADMIN | Everything except admin users |
| EDITOR | Services, portfolio, blog, testimonials, team, website content |
| HR | Job openings and applications |

## Security notes

Helmet security headers + CSP, CORS allow-list, rate limiting (API, forms, login), Zod validation on
every input, Prisma parameterised queries, bcrypt (12 rounds), httpOnly `SameSite=Strict` JWT cookie,
honeypot spam fields, upload type/size limits with magic-byte checks, duplicate application protection
(one application per email per opening), CSV-injection-safe exports, no stack traces in production
responses. Markdown content is rendered without raw HTML.
