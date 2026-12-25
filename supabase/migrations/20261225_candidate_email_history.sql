-- List every saved candidate email for the admin Chat history tab.

create or replace function public.admin_list_all_candidate_emails(admin_password text)
returns table (
  id uuid,
  application_id uuid,
  direction text,
  subject text,
  body text,
  created_at timestamptz,
  read_at timestamptz,
  candidate_name text,
  candidate_email text,
  candidate_role text
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;

  return query
    select
      message.id,
      message.application_id,
      message.direction,
      message.subject,
      message.body,
      message.created_at,
      message.read_at,
      application.name,
      application.email,
      application.role
    from public.candidate_email_messages as message
    join public.career_applications as application
      on application.id = message.application_id
    order by message.created_at desc
    limit 2000;
end;
$$;

revoke all on function public.admin_list_all_candidate_emails(text) from public;
grant execute on function public.admin_list_all_candidate_emails(text) to anon, authenticated;

notify pgrst, 'reload schema';
