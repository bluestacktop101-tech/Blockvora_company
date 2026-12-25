-- The live email history table was created with a foreign key to job_applications.
-- Blockvora applications live in career_applications, so history inserts fail after send.

alter table public.candidate_email_messages
  drop constraint if exists candidate_email_messages_application_id_fkey;

alter table public.candidate_email_messages
  add constraint candidate_email_messages_application_id_fkey
  foreign key (application_id)
  references public.career_applications(id)
  on delete cascade;

notify pgrst, 'reload schema';
