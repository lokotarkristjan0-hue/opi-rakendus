-- Olümpiaadinurk: õpilase edenemine ja lahenduste võrdlemine õpiruumis.
-- Kuidas kasutada: Supabase → SQL Editor → New query → kleebi kogu fail → Run.
-- Enne peab olema käivitatud 03_oppegrupid.sql. Faili võib mitu korda käivitada.
--
-- Turvalisus:
--  * Mustandeid ja edenemist näeb ainult õpilane ise.
--  * Jagatud lahendust näevad ainult selle õpiruumi liikmed, kuhu see jagati,
--    ja ainult need, kes on sama ülesande kohta ise lahenduse jaganud.

-- 1) Edenemine (privaatne)
create table if not exists public.olympiad_attempts (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  problem_id text not null check (char_length(problem_id) between 1 and 60),
  data jsonb not null check (pg_column_size(data) <= 40000),
  updated_at timestamptz not null default now(),
  primary key (user_id, problem_id)
);
alter table public.olympiad_attempts enable row level security;
drop policy if exists "oma andmed" on public.olympiad_attempts;
create policy "oma andmed" on public.olympiad_attempts for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- 2) Õpiruumi jagatud lahendused
create table if not exists public.olympiad_solutions (
  room_id text not null references public.study_rooms on delete cascade,
  problem_id text not null check (char_length(problem_id) between 1 and 60),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  answer text not null default '' check (char_length(answer) <= 200),
  body text not null check (char_length(body) between 1 and 8000),
  created_at timestamptz not null default now(),
  primary key (room_id, problem_id, user_id)
);
create index if not exists olympiad_solutions_user_id_idx on public.olympiad_solutions (user_id);

-- Kas ma olen selles ruumis selle ülesande lahenduse juba jaganud?
create or replace function public.on_lahenduse_jaganud(p_room text, p_problem text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.olympiad_solutions s
    where s.room_id = p_room and s.problem_id = p_problem and s.user_id = (select auth.uid())
  );
$$;
revoke all on function public.on_lahenduse_jaganud(text, text) from public, anon;
grant execute on function public.on_lahenduse_jaganud(text, text) to authenticated;

alter table public.olympiad_solutions enable row level security;

drop policy if exists "jaganud liikmed näevad" on public.olympiad_solutions;
create policy "jaganud liikmed näevad" on public.olympiad_solutions for select to authenticated
  using (
    user_id = (select auth.uid())
    or (public.on_ruumi_liige(room_id) and public.on_lahenduse_jaganud(room_id, problem_id))
  );
drop policy if exists "liige jagab" on public.olympiad_solutions;
create policy "liige jagab" on public.olympiad_solutions for insert to authenticated
  with check (user_id = (select auth.uid()) and public.on_ruumi_liige(room_id));
drop policy if exists "autor muudab" on public.olympiad_solutions;
create policy "autor muudab" on public.olympiad_solutions for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and public.on_ruumi_liige(room_id));
drop policy if exists "autor või looja kustutab" on public.olympiad_solutions;
create policy "autor või looja kustutab" on public.olympiad_solutions for delete to authenticated
  using (user_id = (select auth.uid()) or public.on_ruumi_looja(room_id));

grant select, insert, update, delete on public.olympiad_attempts, public.olympiad_solutions to authenticated;
revoke all on public.olympiad_attempts, public.olympiad_solutions from anon;
