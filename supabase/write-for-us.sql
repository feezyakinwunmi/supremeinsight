-- SupremeInsight: "Write for us" contributor pitches
-- Run this once in Supabase > SQL Editor. Safe to run more than once.
-- (It is also included at the end of schema.sql for fresh projects.)
-- =====================================================================

create table if not exists public.contributor_pitches (
  id                 uuid primary key default gen_random_uuid(),
  -- about the writer
  full_name          text not null,
  email              text not null,
  phone              text,
  location           text,
  role_title         text not null,            -- current role and organisation
  bio                text not null,            -- short bio / expertise
  -- the pitch
  department_id      uuid references public.departments(id) on delete set null,
  piece_type         text not null default 'Opinion',
  pitch_title        text not null,
  pitch_summary      text not null,
  why_you            text not null,            -- why they are the right person to write it
  -- background
  writing_samples    text,                     -- links, one per line
  social_links       text,
  published_before   boolean not null default false,
  frequency          text not null default 'One-off piece',
  -- review
  status             text not null default 'new'
                     check (status in ('new', 'reviewing', 'accepted', 'declined')),
  staff_notes        text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists contributor_pitches_created_idx on public.contributor_pitches (created_at desc);
create index if not exists contributor_pitches_status_idx  on public.contributor_pitches (status);

alter table public.contributor_pitches enable row level security;

-- Visitors can never read pitches. Staff read and update them, admins can delete.
drop policy if exists "staff read pitches"    on public.contributor_pitches;
drop policy if exists "staff update pitches"  on public.contributor_pitches;
drop policy if exists "admin delete pitches"  on public.contributor_pitches;
create policy "staff read pitches"   on public.contributor_pitches for select using (public.is_staff());
create policy "staff update pitches" on public.contributor_pitches for update using (public.is_staff()) with check (public.is_staff());
create policy "admin delete pitches" on public.contributor_pitches for delete using (public.is_admin());

-- Visitors submit through this function, which validates every field.
create or replace function public.submit_contributor_pitch(
  p_full_name        text,
  p_email            text,
  p_phone            text,
  p_location         text,
  p_role_title       text,
  p_bio              text,
  p_department_id    uuid,
  p_piece_type       text,
  p_pitch_title      text,
  p_pitch_summary    text,
  p_why_you          text,
  p_writing_samples  text,
  p_social_links     text,
  p_published_before boolean,
  p_frequency        text,
  p_agree            boolean
)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_dept  uuid;
begin
  if not coalesce(p_agree, false) then
    raise exception 'Please confirm the piece is your own original work';
  end if;
  if length(trim(coalesce(p_full_name, ''))) < 2 or length(p_full_name) > 120 then
    raise exception 'Please enter your full name';
  end if;
  if length(v_email) > 254 or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Please enter a valid email address';
  end if;
  if length(trim(coalesce(p_role_title, ''))) < 2 or length(p_role_title) > 160 then
    raise exception 'Please tell us your current role';
  end if;
  if length(trim(coalesce(p_bio, ''))) < 20 or length(p_bio) > 1500 then
    raise exception 'Please write a short bio (20 to 1500 characters)';
  end if;
  if length(trim(coalesce(p_pitch_title, ''))) < 5 or length(p_pitch_title) > 200 then
    raise exception 'Please give your piece a working title';
  end if;
  if length(trim(coalesce(p_pitch_summary, ''))) < 50 or length(p_pitch_summary) > 4000 then
    raise exception 'Please summarise your pitch (50 to 4000 characters)';
  end if;
  if length(trim(coalesce(p_why_you, ''))) < 20 or length(p_why_you) > 2000 then
    raise exception 'Please tell us why you should write this (20 to 2000 characters)';
  end if;
  if length(coalesce(p_writing_samples, '')) > 2000 or length(coalesce(p_social_links, '')) > 1000
     or length(coalesce(p_phone, '')) > 40 or length(coalesce(p_location, '')) > 120 then
    raise exception 'Please shorten your answers';
  end if;

  -- simple flood guard: at most 3 pitches per email per day
  if (select count(*) from public.contributor_pitches
      where email = v_email and created_at > now() - interval '1 day') >= 3 then
    raise exception 'Please wait a day before sending another pitch';
  end if;

  select id into v_dept from public.departments where id = p_department_id;

  insert into public.contributor_pitches (
    full_name, email, phone, location, role_title, bio,
    department_id, piece_type, pitch_title, pitch_summary, why_you,
    writing_samples, social_links, published_before, frequency
  ) values (
    trim(p_full_name), v_email, nullif(trim(p_phone), ''), nullif(trim(p_location), ''), trim(p_role_title), trim(p_bio),
    v_dept, left(coalesce(nullif(trim(p_piece_type), ''), 'Opinion'), 60), trim(p_pitch_title), trim(p_pitch_summary), trim(p_why_you),
    nullif(trim(p_writing_samples), ''), nullif(trim(p_social_links), ''), coalesce(p_published_before, false),
    left(coalesce(nullif(trim(p_frequency), ''), 'One-off piece'), 60)
  );
end $$;

grant execute on function public.submit_contributor_pitch(
  text, text, text, text, text, text, uuid, text, text, text, text, text, text, boolean, text, boolean
) to anon, authenticated;
