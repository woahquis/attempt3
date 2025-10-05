create table if not exists public.subscribers (id bigserial primary key, email text unique not null, created_at timestamptz default now());

-- Subscribers with double opt-in
create table if not exists public.subscribers (
  id bigserial primary key,
  email text unique not null,
  status text default 'pending',
  token text unique,
  ip text,
  user_agent text,
  confirmed_at timestamptz,
  created_at timestamptz default now()
);
alter table public.subscribers enable row level security;
