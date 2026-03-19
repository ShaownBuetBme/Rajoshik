# 07 - Deployment Plan (GitHub vs Vercel)

Short answer:

- Use GitHub for source control and collaboration.
- Use Vercel to deploy the web frontend (and simple API routes).

GitHub and Vercel are complementary, not alternatives.

## Recommended Learning Setup

## Option A (Easiest)

- Frontend + API routes: Vercel
- Database: Neon/Supabase Postgres
- Source code: GitHub

Best when your backend logic is moderate and works well in serverless functions.

## Option B (More control)

- Frontend: Vercel
- Backend API server: Railway/Render/Fly.io
- Database: managed Postgres
- Source code: GitHub

Best if you need long-running jobs, heavy backend processing, or custom infra.

## Deployment Steps

1. Push repository to GitHub.
2. Create hosted PostgreSQL database.
3. Add required environment variables in hosting dashboard.
4. Connect GitHub repo to Vercel.
5. Configure build command and output.
6. Run migrations on production database.
7. Deploy preview branch first, then production.

## Environment Variables Checklist

- `DATABASE_URL`
- `AUTH_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `APP_URL`
- `PAYMENT_PROVIDER_KEY` (sandbox)

## Branch and Release Strategy

- `main`: production
- `develop`: integration (optional)
- feature branches: one feature per branch
- Pull request required before merge
- CI required: lint + tests + build

## CI/CD Baseline

On each pull request:

1. Install dependencies
2. Run type checks
3. Run lint
4. Run tests
5. Build app

Reject merge if any check fails.

## Post-Deployment Validation

- Registration and email verification flow works
- Login and protected routes behave correctly
- Product listing and product detail pages load
- Cart and checkout complete in sandbox mode
- Admin product creation works only for admin role
