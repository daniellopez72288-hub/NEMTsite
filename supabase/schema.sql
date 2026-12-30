create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  area text not null,
  interest text,
  frequency text,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
