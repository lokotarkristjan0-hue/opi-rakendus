-- Õpiruumid (grupid): kohad, kus õpilased mõtlevad koos ülesannete peale.
-- Kuidas kasutada: Supabase → SQL Editor → New query → kleebi kogu fail → Run.
-- Faili võib mitu korda käivitada.
--
-- Turvalisus:
--  * Ruumi pääseb ainult kutsekoodiga (sobib ka alla 18-aastastele: oma klass / oma kutse).
--  * Ruumi sisu (liikmed, probleemid, vastused) näevad ainult selle ruumi liikmed.
--  * Teised näevad sinu hüüdnime, mitte e-posti.
--  * Igaüks saab kustutada oma postitusi; ruumi looja saab kustutada kõike oma ruumis.

-- 1) Tabelid
create table if not exists public.study_rooms (
  id text primary key,
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  invite_code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.room_members (
  room_id text not null references public.study_rooms on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 30),
  role text not null default 'liige' check (role in ('looja', 'liige')),
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create table if not exists public.room_problems (
  id text primary key,
  room_id text not null references public.study_rooms on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null default '' check (char_length(body) <= 4000),
  solved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.room_replies (
  id text primary key,
  problem_id text not null references public.room_problems on delete cascade,
  room_id text not null references public.study_rooms on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists room_members_user_id_idx on public.room_members (user_id);
create index if not exists room_problems_room_id_idx on public.room_problems (room_id);
create index if not exists room_problems_user_id_idx on public.room_problems (user_id);
create index if not exists room_replies_problem_id_idx on public.room_replies (problem_id);
create index if not exists room_replies_room_id_idx on public.room_replies (room_id);
create index if not exists room_replies_user_id_idx on public.room_replies (user_id);
create index if not exists study_rooms_owner_id_idx on public.study_rooms (owner_id);

-- 2) Abifunktsioonid turvareeglitele: kas ma olen selle ruumi liige / looja?
create or replace function public.on_ruumi_liige(p_room text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.room_members m where m.room_id = p_room and m.user_id = (select auth.uid()));
$$;

create or replace function public.on_ruumi_looja(p_room text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.study_rooms r where r.id = p_room and r.owner_id = (select auth.uid()));
$$;

revoke all on function public.on_ruumi_liige(text) from public, anon;
revoke all on function public.on_ruumi_looja(text) from public, anon;
grant execute on function public.on_ruumi_liige(text) to authenticated;
grant execute on function public.on_ruumi_looja(text) to authenticated;

-- 3) Ruumi loomine ja liitumine käivad ainult nende funktsioonide kaudu.
create or replace function public.loo_ruum(p_name text, p_nickname text)
returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); rid text := gen_random_uuid()::text; code text;
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  -- 10-märgiline juhuslik kood (nt 4F7A9C21B0)
  code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
  insert into public.study_rooms (id, owner_id, name, invite_code) values (rid, uid, trim(p_name), code);
  insert into public.room_members (room_id, user_id, nickname, role) values (rid, uid, trim(p_nickname), 'looja');
  return rid;
end $$;

create or replace function public.liitu_ruumiga(p_code text, p_nickname text)
returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); rid text;
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  select id into rid from public.study_rooms where invite_code = upper(trim(p_code));
  if rid is null then return null; end if;
  insert into public.room_members (room_id, user_id, nickname) values (rid, uid, trim(p_nickname))
  on conflict (room_id, user_id) do update set nickname = excluded.nickname;
  return rid;
end $$;

revoke all on function public.loo_ruum(text, text) from public, anon;
revoke all on function public.liitu_ruumiga(text, text) from public, anon;
grant execute on function public.loo_ruum(text, text) to authenticated;
grant execute on function public.liitu_ruumiga(text, text) to authenticated;

-- 4) Turvareeglid (RLS)
alter table public.study_rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.room_problems enable row level security;
alter table public.room_replies enable row level security;

drop policy if exists "liikmed näevad" on public.study_rooms;
create policy "liikmed näevad" on public.study_rooms for select to authenticated
  using ((select public.on_ruumi_liige(id)));
drop policy if exists "looja kustutab" on public.study_rooms;
create policy "looja kustutab" on public.study_rooms for delete to authenticated
  using (owner_id = (select auth.uid()));

drop policy if exists "liikmed näevad" on public.room_members;
create policy "liikmed näevad" on public.room_members for select to authenticated
  using ((select public.on_ruumi_liige(room_id)));
drop policy if exists "lahku või eemalda" on public.room_members;
create policy "lahku või eemalda" on public.room_members for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.on_ruumi_looja(room_id)));

drop policy if exists "liikmed näevad" on public.room_problems;
create policy "liikmed näevad" on public.room_problems for select to authenticated
  using ((select public.on_ruumi_liige(room_id)));
drop policy if exists "liige lisab" on public.room_problems;
create policy "liige lisab" on public.room_problems for insert to authenticated
  with check (user_id = (select auth.uid()) and (select public.on_ruumi_liige(room_id)));
drop policy if exists "autor muudab" on public.room_problems;
create policy "autor muudab" on public.room_problems for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select public.on_ruumi_liige(room_id)));
drop policy if exists "autor või looja kustutab" on public.room_problems;
create policy "autor või looja kustutab" on public.room_problems for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.on_ruumi_looja(room_id)));

drop policy if exists "liikmed näevad" on public.room_replies;
create policy "liikmed näevad" on public.room_replies for select to authenticated
  using ((select public.on_ruumi_liige(room_id)));
drop policy if exists "liige vastab" on public.room_replies;
create policy "liige vastab" on public.room_replies for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (select public.on_ruumi_liige(room_id))
    and exists (select 1 from public.room_problems p where p.id = problem_id and p.room_id = room_replies.room_id)
  );
drop policy if exists "autor või looja kustutab" on public.room_replies;
create policy "autor või looja kustutab" on public.room_replies for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.on_ruumi_looja(room_id)));

-- 5) Reaalajas uuendused: uus probleem või vastus ilmub teistele kohe.
do $$
begin
  begin alter publication supabase_realtime add table public.room_problems; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.room_replies; exception when duplicate_object then null; end;
end $$;
