-- Õpi rakenduse andmebaas.
-- Kuidas kasutada: Supabase → SQL Editor → New query → kleebi kogu fail → Run.
-- Iga tabeli juures on turvareegel (RLS): kasutaja näeb ja muudab AINULT oma andmeid.

create table if not exists public.subjects (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null,
  color_index int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.topics (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  subject_id text not null references public.subjects on delete cascade,
  name text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cards (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  topic_id text not null references public.topics on delete cascade,
  kind text not null,
  front text not null,
  back text not null,
  fsrs jsonb not null, -- kordamise seis (FSRS)
  created_at timestamptz not null default now()
);

create table if not exists public.exams (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  subject_id text not null references public.subjects on delete cascade,
  title text not null,
  date timestamptz not null,
  topic_ids text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.review_log (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  at timestamptz not null,
  day text not null,
  card_id text not null,
  topic_id text not null,
  subject_id text not null,
  grade int not null
);

create table if not exists public.snapshots (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  subject_id text not null,
  day text not null,
  mastery int not null,
  cards int not null,
  primary key (user_id, subject_id, day)
);

create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  points int not null default 0,
  active_days text[] not null default '{}',
  reviews_today jsonb not null default '{"day":"","count":0}'
);

-- Turvareeglid
do $$
declare t text;
begin
  foreach t in array array['subjects','topics','cards','exams','review_log','snapshots','progress'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "oma andmed" on public.%I', t);
    execute format(
      'create policy "oma andmed" on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))',
      t
    );
  end loop;
end $$;

-- Indeksid, et päringud (nt „kõik selle teema kaardid") oleksid kiired
create index if not exists subjects_user_id_idx on public.subjects (user_id);
create index if not exists topics_user_id_idx on public.topics (user_id);
create index if not exists topics_subject_id_idx on public.topics (subject_id);
create index if not exists cards_user_id_idx on public.cards (user_id);
create index if not exists cards_topic_id_idx on public.cards (topic_id);
create index if not exists exams_user_id_idx on public.exams (user_id);
create index if not exists exams_subject_id_idx on public.exams (subject_id);
create index if not exists review_log_user_id_idx on public.review_log (user_id);
