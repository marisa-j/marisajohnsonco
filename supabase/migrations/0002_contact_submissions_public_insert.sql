-- Website visitors (anon / publishable key) may add a submission,
-- never read, update or delete one. Applied to the live project on 2026-12-06.
revoke all on public.contact_submissions from anon, authenticated;
grant insert (name, email, message, user_agent) on public.contact_submissions to anon;

create policy "Anyone can submit the contact form"
  on public.contact_submissions
  for insert
  to anon
  with check (handled = false);
