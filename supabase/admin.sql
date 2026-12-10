-- Repaso: the class control panel (admin.html). Run this once in the Supabase
-- dashboard (SQL Editor > New query > paste > Run), after setup.sql.
--
-- It adds a list of admins and one function that returns every account with its
-- progress. Only people in the admins list can call it; everyone else gets an error.
-- The progress table's own rules do not change: students still see only their own row.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- No policies on purpose: the list can't be read or changed through the site's public
-- key. Add or remove admins here in the SQL editor.
alter table public.admins enable row level security;

create or replace function public.admin_overview()
returns table (user_id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, updated_at timestamptz, data jsonb)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not exists (select 1 from public.admins a where a.user_id = (select auth.uid())) then
    raise exception 'not_admin' using errcode = '42501', hint = 'This account is not in the admins list.';
  end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at, p.updated_at,
           p.data - 'log'                                    -- the answer-by-answer log is large and not needed here
    from auth.users u
    left join public.progress p on p.user_id = u.id
    order by p.updated_at desc nulls last, u.created_at desc;
end;
$$;

revoke all on function public.admin_overview() from public, anon;
grant execute on function public.admin_overview() to authenticated;

-- Make yourself an admin: sign up on the site first, then put your email below and run
-- just this line.
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
--
-- See who is an admin:
--   select u.email from public.admins a join auth.users u on u.id = a.user_id;
--
-- Remove an admin:
--   delete from public.admins where user_id = (select id from auth.users where email = 'them@example.com');
