-- भूगोल अध्ययन — Supabase (PostgreSQL) setup for usage tracking.
-- Paste this whole file into Supabase: SQL Editor → New query → Run. Running it again is safe.
--
-- Security model:
--   * The website uses the project's public "anon"/"publishable" key. That key is visible to anyone,
--     so it must not be able to read or change the tables.
--   * Row Level Security is on and the tables have no access for anon/authenticated at all.
--   * The website may call exactly two functions: register_user() and log_visit().
--     They check every input and run with the owner's rights (SECURITY DEFINER), so visitors can add
--     a sign-up or a visit, but can never list, read, edit or delete anyone's data.
--   * You see everything in the Supabase dashboard (Table Editor), which uses your own login.

-- ---------- tables ----------
create table if not exists public.users (
  id            uuid        primary key default gen_random_uuid(),
  name          text        not null check (char_length(name)    between 2 and 80),
  college       text        not null check (char_length(college) between 2 and 150),
  consent_at    timestamptz not null,
  created_at    timestamptz not null default now(),
  last_seen_at  timestamptz,
  visit_count   integer     not null default 0
);

-- One row per visit. No IP address and no device details are stored.
create table if not exists public.visits (
  id          bigint      generated always as identity primary key,
  user_id     uuid        not null references public.users(id) on delete cascade,
  visited_at  timestamptz not null default now()
);

-- If an older version of this file was run, remove the email column and its data.
alter table public.users drop column if exists email;

create index if not exists idx_visits_user on public.visits(user_id);
create index if not exists idx_visits_time on public.visits(visited_at);

-- Lock the tables: RLS on, and no rights for the public roles.
alter table public.users  enable row level security;
alter table public.visits enable row level security;
revoke all on table public.users, public.visits from anon, authenticated;

-- Daily summary in Indian time (for the dashboard / SQL editor only).
create or replace view public.daily_usage with (security_invoker = on) as
  select (visited_at at time zone 'Asia/Kolkata')::date as day,
         count(*)                as visits,
         count(distinct user_id) as active_users
  from public.visits
  group by 1;
revoke all on table public.daily_usage from anon, authenticated;

-- ---------- helper: clean a text input ----------
-- Removes control characters and < >, joins spaces, trims, caps the length.
create or replace function public.clean_text(v text, max_len int)
returns text
language sql
immutable
set search_path = ''
as $$
  select left(btrim(regexp_replace(regexp_replace(coalesce(v, ''), '[[:cntrl:]<>]', '', 'g'), '\s+', ' ', 'g')), max_len)
$$;

-- ---------- visit counting ----------
-- Returns false if the id is unknown (the website then shows the form again).
-- Visits less than 10 minutes apart count once, so reloads cannot inflate the numbers.
create or replace function public.log_visit(p_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_last timestamptz;
begin
  select last_seen_at into v_last from public.users where id = p_id for update;
  if not found then
    return false;
  end if;
  if v_last is not null and v_last > now() - interval '10 minutes' then
    return true;
  end if;
  insert into public.visits (user_id) values (p_id);
  update public.users set last_seen_at = now(), visit_count = visit_count + 1 where id = p_id;
  return true;
end;
$$;

-- ---------- first-visit sign-up ----------
-- Returns a new random id. It returns nothing about anyone else.
-- (Older version of this function took an email; drop it so it cannot be called any more.)
drop function if exists public.register_user(text, text, text, boolean);

create or replace function public.register_user(p_name text, p_college text, p_consent boolean)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name    text := public.clean_text(p_name, 80);
  v_college text := public.clean_text(p_college, 150);
  v_id      uuid;
begin
  if char_length(v_name) < 2 then
    raise exception 'invalid name' using errcode = '22023';
  end if;
  if char_length(v_college) < 2 then
    raise exception 'invalid college' using errcode = '22023';
  end if;
  if p_consent is not true then
    raise exception 'consent required' using errcode = '22023';
  end if;

  insert into public.users (name, college, consent_at)
  values (v_name, v_college, now())
  returning id into v_id;

  perform public.log_visit(v_id);
  return v_id;
end;
$$;

-- ---------- who may call what ----------
revoke execute on function public.clean_text(text, int)                        from public, anon, authenticated;
revoke execute on function public.log_visit(uuid)                              from public, anon, authenticated;
revoke execute on function public.register_user(text, text, boolean)           from public, anon, authenticated;
grant  execute on function public.log_visit(uuid)                              to anon, authenticated;
grant  execute on function public.register_user(text, text, boolean)           to anon, authenticated;

-- ---------- admin access (for admin.html) ----------
-- Admins are normal Supabase Auth users that you add by hand, listed in this table.
-- Nothing is built in. To make someone an admin:
--   1. Authentication → Users → Add user → Create new user (email + strong password, Auto Confirm on)
--   2. insert into public.admins (user_id) select id from auth.users where email = 'admin@example.com';
-- Also turn OFF public sign-ups: Authentication → Sign In / Providers → "Allow new users to sign up".
create table if not exists public.admins (
  user_id   uuid        primary key references auth.users(id) on delete cascade,
  added_at  timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on table public.admins from anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;
revoke execute on function public.is_admin() from public, anon, authenticated;
grant  execute on function public.is_admin() to authenticated;

-- Signed-in admins may read (never change) the usage tables. Everyone else still sees nothing.
drop policy if exists admins_read_users on public.users;
create policy admins_read_users on public.users for select to authenticated using (public.is_admin());
drop policy if exists admins_read_visits on public.visits;
create policy admins_read_visits on public.visits for select to authenticated using (public.is_admin());
grant select on table public.users, public.visits, public.daily_usage to authenticated;

-- ---------- reports (run these yourself in the SQL Editor) ----------
--   select * from public.daily_usage order by day desc;
--   select college, count(*) as users from public.users group by college order by users desc;
--   select name, college, visit_count, last_seen_at from public.users order by visit_count desc;
--   select count(*) from public.users where created_at >= now() - interval '7 days';   -- new this week
-- To delete one student's data on request (their visits go too):
--   delete from public.users where name = 'Student Name' and college = 'College Name';
