-- Contact form submissions from marisajohnson.co/lets-talk
-- Applied to the live project on 2026-12-06. For a new project, run 0001 then 0002 in the SQL Editor.

create table if not exists public.contact_submissions (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 320),
  message     text not null check (char_length(message) between 1 and 5000),
  user_agent  text,
  handled     boolean not null default false
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

-- Lock the table down. 0002 then allows insert-only access for the website;
-- nobody can read submissions except you in the Supabase dashboard.
alter table public.contact_submissions enable row level security;
