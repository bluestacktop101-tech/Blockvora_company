-- Candidate email conversation history for /admin.
-- Run once in the Supabase SQL editor after the admin candidates migration.

create table if not exists public.candidate_email_messages (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null,
  direction text not null check (direction in ('inbound', 'outbound')),
  provider_id text unique,
  subject text not null,
  body text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

alter table public.candidate_email_messages
  drop constraint if exists candidate_email_messages_application_id_fkey;

alter table public.candidate_email_messages
  add constraint candidate_email_messages_application_id_fkey
  foreign key (application_id)
  references public.career_applications(id)
  on delete cascade;

create index if not exists candidate_email_messages_application_id_created_at_idx
  on public.candidate_email_messages (application_id, created_at);

alter table public.candidate_email_messages enable row level security;
revoke all on public.candidate_email_messages from anon, authenticated;
grant all on public.candidate_email_messages to service_role;

create or replace function public.admin_list_candidate_emails(
  admin_password text,
  application_id uuid
)
returns setof public.candidate_email_messages
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;

  return query
    select *
    from public.candidate_email_messages
    where candidate_email_messages.application_id = admin_list_candidate_emails.application_id
    order by created_at asc;
end;
$$;

create or replace function public.admin_insert_candidate_email(
  admin_password text,
  application_id uuid,
  next_direction text,
  next_provider_id text,
  next_subject text,
  next_body text,
  next_read_at timestamptz
)
returns public.candidate_email_messages
language plpgsql
security definer
set search_path = public
as $$
declare
  saved public.candidate_email_messages;
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;
  if next_direction not in ('inbound', 'outbound') then
    raise exception 'unknown direction';
  end if;
  if not exists (select 1 from public.career_applications where id = application_id) then
    raise exception 'unknown application';
  end if;

  insert into public.candidate_email_messages (
    application_id,
    direction,
    provider_id,
    subject,
    body,
    read_at
  )
  values (
    application_id,
    next_direction,
    nullif(btrim(next_provider_id), ''),
    left(next_subject, 200),
    next_body,
    next_read_at
  )
  on conflict (provider_id) do nothing
  returning * into saved;

  if saved.id is null and nullif(btrim(next_provider_id), '') is not null then
    select *
      into saved
    from public.candidate_email_messages
    where provider_id = nullif(btrim(next_provider_id), '');
  end if;

  return saved;
end;
$$;

create or replace function public.admin_mark_candidate_emails_read(
  admin_password text,
  application_id uuid
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;

  update public.candidate_email_messages
  set read_at = now()
  where candidate_email_messages.application_id = admin_mark_candidate_emails_read.application_id
    and direction = 'inbound'
    and read_at is null;
end;
$$;

revoke all on function public.admin_list_candidate_emails(text, uuid) from public;
revoke all on function public.admin_insert_candidate_email(text, uuid, text, text, text, text, timestamptz) from public;
revoke all on function public.admin_mark_candidate_emails_read(text, uuid) from public;
grant execute on function public.admin_list_candidate_emails(text, uuid) to anon, authenticated;
grant execute on function public.admin_insert_candidate_email(text, uuid, text, text, text, text, timestamptz) to anon, authenticated;
grant execute on function public.admin_mark_candidate_emails_read(text, uuid) to anon, authenticated;

notify pgrst, 'reload schema';
