# Anirvedaa Associate LLP — Website

"Partnering your Financial Journey" — a premium financial advisory website built with Next.js (App
Router), TypeScript, Tailwind CSS, Supabase, and Resend.

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
NOTIFICATION_EMAIL=connect@anirvedaa.co.in
```

The `SUPABASE_SECRET_KEY` and `RESEND_API_KEY` are server-only secrets and must never be
exposed to the client. All privileged database writes happen through the API routes in `app/api/`.

## Database Setup

Run the SQL migration in `supabase/migrations/0001_init.sql` against your Supabase project (via the
SQL editor or the Supabase CLI). It creates the `contact_submissions` and `quote_requests` tables
with Row Level Security enabled and no public policies — all inserts happen server-side using the
secret key.

## Project Structure

```
app/            Routes (pages, API routes, sitemap, robots)
components/     Reusable UI, layout, and section components
lib/            Constants, validation schemas, and server-only integrations (Supabase, Resend)
public/         Images and logo assets
supabase/       SQL migrations
```

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint
