grant usage on schema public to anon;
grant select, insert on table public.users to anon;

alter table public.users enable row level security;

drop policy if exists "users_login_select" on public.users;
create policy "users_login_select"
  on public.users
  for select
  to anon
  using (true);

drop policy if exists "users_login_insert" on public.users;
create policy "users_login_insert"
  on public.users
  for insert
  to anon
  with check (true);
