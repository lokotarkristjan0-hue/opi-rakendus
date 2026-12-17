-- Õppematerjalid (failid) ja AI abiline.
-- Kuidas kasutada: Supabase → SQL Editor → New query → kleebi kogu fail → Run.
-- (Pilves on see juba peal, migratsioon "materjalid_ja_ai".)

-- 1) Failide info. Fail ise on Storage'is (kaust "materjalid").
create table if not exists public.materials (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  topic_id text not null references public.topics on delete cascade,
  name text not null,
  path text not null, -- asukoht Storage'is: <user_id>/<topic_id>/<id>-<nimi>
  mime text not null,
  size int not null,
  created_at timestamptz not null default now()
);

-- 2) AI loodud harjutustestid (küsimused + vihjed + vastused).
create table if not exists public.practice_tests (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  topic_id text not null references public.topics on delete cascade,
  title text not null,
  data jsonb not null, -- { kysimused: [...], kokkuvote: "..." }
  created_at timestamptz not null default now()
);

-- 3) AI päringute arv päevas (päevalimiit, et kulud ei läheks käest).
create table if not exists public.ai_usage (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  day date not null default current_date,
  count int not null default 0,
  primary key (user_id, day)
);

-- Turvareeglid: kasutaja näeb ainult oma ridu.
alter table public.materials enable row level security;
alter table public.practice_tests enable row level security;
alter table public.ai_usage enable row level security;

drop policy if exists "oma andmed" on public.materials;
create policy "oma andmed" on public.materials for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "oma andmed" on public.practice_tests;
create policy "oma andmed" on public.practice_tests for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ai_usage: ainult lugeda. Suurendada saab ainult allpool oleva funktsiooniga.
drop policy if exists "oma kasutus" on public.ai_usage;
create policy "oma kasutus" on public.ai_usage for select to authenticated
  using (user_id = (select auth.uid()));

create index if not exists materials_user_id_idx on public.materials (user_id);
create index if not exists materials_topic_id_idx on public.materials (topic_id);
create index if not exists practice_tests_user_id_idx on public.practice_tests (user_id);
create index if not exists practice_tests_topic_id_idx on public.practice_tests (topic_id);

-- Võtab ühe AI päringu tänasest limiidist. Tagastab true, kui limiit lubab.
create or replace function public.ai_kasuta(p_limit int)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null then return false; end if;
  insert into public.ai_usage (user_id, day, count) values (uid, current_date, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
  where public.ai_usage.count < p_limit
  returning count into n;
  return n is not null;
end $$;

revoke all on function public.ai_kasuta(int) from public, anon;
grant execute on function public.ai_kasuta(int) to authenticated;

-- 4) Failide hoidla (privaatne) ja selle turvareeglid:
-- iga kasutaja saab faile panna, lugeda ja kustutada ainult oma kaustas (<user_id>/...).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'materjalid', 'materjalid', false, 10485760,
  array['image/jpeg','image/png','image/webp','image/gif','application/pdf','text/plain','text/markdown']
)
on conflict (id) do nothing;

drop policy if exists "materjalid: oma failid lugeda" on storage.objects;
create policy "materjalid: oma failid lugeda" on storage.objects for select to authenticated
  using (bucket_id = 'materjalid' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "materjalid: oma failid lisada" on storage.objects;
create policy "materjalid: oma failid lisada" on storage.objects for insert to authenticated
  with check (bucket_id = 'materjalid' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "materjalid: oma failid kustutada" on storage.objects;
create policy "materjalid: oma failid kustutada" on storage.objects for delete to authenticated
  using (bucket_id = 'materjalid' and (storage.foldername(name))[1] = (select auth.uid())::text);
