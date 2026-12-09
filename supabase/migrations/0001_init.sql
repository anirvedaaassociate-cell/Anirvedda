-- Anirvedaa Associate LLP — initial schema
-- Two tables: contact_submissions and quote_requests.
-- Public (anon) clients are NOT granted any access; all writes happen via
-- server-side API routes using the secret key. RLS is enabled with no
-- policies for the anon/authenticated roles, so public reads/writes are denied.

create extension if not exists "pgcrypto";

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  city text,
  service text not null,
  investment_range text,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;
alter table public.quote_requests enable row level security;

-- No policies are created for anon/authenticated roles. Combined with RLS
-- being enabled, this means the anon/public key cannot read or write these
-- tables at all. All inserts must go through the server (secret key
-- via API routes), which bypasses RLS.

revoke all on public.contact_submissions from anon, authenticated;
revoke all on public.quote_requests from anon, authenticated;
