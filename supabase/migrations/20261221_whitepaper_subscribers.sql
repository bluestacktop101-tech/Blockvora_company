-- Store emails that requested the Luxvora whitepaper.
-- Run in the Supabase SQL editor for this project, then reload the schema if needed.

create table if not exists public.whitepaper_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

create index if not exists whitepaper_subscribers_created_at_idx
  on public.whitepaper_subscribers (created_at desc);

alter table public.whitepaper_subscribers enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.whitepaper_subscribers to anon, authenticated;

drop policy if exists "Anyone can subscribe for the whitepaper" on public.whitepaper_subscribers;
create policy "Anyone can subscribe for the whitepaper"
  on public.whitepaper_subscribers
  for insert
  to anon, authenticated
  with check (true);

notify pgrst, 'reload schema';
