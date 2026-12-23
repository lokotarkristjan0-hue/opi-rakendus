-- Valemilehed: õpilase edenemine, mõtted ja oma valemid (üks rida kasutaja kohta).
-- Kuidas kasutada: Supabase → SQL Editor → New query → kleebi kogu fail → Run.
-- Faili võib käivitada mitu korda, andmed jäävad alles.

create table if not exists public.formula_data (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- Turvareegel (RLS): kasutaja näeb ja muudab AINULT oma andmeid.
alter table public.formula_data enable row level security;
drop policy if exists "oma andmed" on public.formula_data;
create policy "oma andmed" on public.formula_data
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

revoke all on public.formula_data from anon;
grant select, insert, update, delete on public.formula_data to authenticated;
