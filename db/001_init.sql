-- =============================================================================
-- Pulse — schéma initial (schema dédié « pulse »)
-- À exécuter sur un projet Supabase (psql, CLI `supabase db push` ou SQL editor).
-- Idempotent : peut être rejoué sans casser l'existant.
--
-- Le schéma est isolé dans `pulse` : il peut cohabiter avec n'importe quel autre
-- projet déjà installé sur le même instance Postgres.
-- =============================================================================

create schema if not exists pulse;
create extension if not exists pgcrypto;

grant usage on schema pulse to anon, authenticated, service_role;

-- Expose le schéma à l'API REST (PostgREST). Tolérant : si l'on n'a pas les
-- droits sur le rôle `authenticator`, il faudra l'ajouter dans
-- Project Settings → API → Exposed schemas.
do $$
begin
  execute 'alter role authenticator set pgrst.db_schemas = ''public, pulse''';
  notify pgrst, 'reload config';
exception when others then
  raise notice 'pgrst.db_schemas non modifié (%). Ajouter « pulse » dans Project Settings → API → Exposed schemas.', sqlerrm;
end $$;

-- -----------------------------------------------------------------------------
-- 1. Profils & réglages
-- -----------------------------------------------------------------------------
create table if not exists pulse.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  prenom      text,
  nom         text,
  telephone   text,                       -- +2126xxxxxxxx (OTP SMS)
  email       text,                       -- rapports de journée
  ville       text default 'Casablanca',
  timezone    text default 'Africa/Casablanca',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists pulse.settings (
  user_id       uuid primary key references pulse.profiles(id) on delete cascade,
  rem_morning   boolean not null default true,
  rem_next      boolean not null default true,
  rem_prayer    boolean not null default true,
  rem_evening   boolean not null default true,
  email_daily   boolean not null default true,
  email_weekly  boolean not null default true,
  email_hour    time    not null default '21:00',
  updated_at    timestamptz not null default now()
);

-- « Ma journée type » : sommeil, travail, prières, repas, sport, blocs perso.
-- Stocké en JSONB : le moteur de répartition évolue vite, le format suit.
create table if not exists pulse.day_config (
  user_id     uuid primary key references pulse.profiles(id) on delete cascade,
  sleep       jsonb not null default '{"wake":390,"sleep":1330}'::jsonb,
  work        jsonb not null default '{}'::jsonb,
  prayers     jsonb not null default '{}'::jsonb,
  meals       jsonb not null default '{}'::jsonb,
  gym         jsonb not null default '{}'::jsonb,
  custom      jsonb not null default '[]'::jsonb,
  updated_at  timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 2. Journées, blocs, tâches
-- -----------------------------------------------------------------------------
create table if not exists pulse.days (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references pulse.profiles(id) on delete cascade,
  jour        date not null,
  score       int  not null default 0 check (score between 0 and 100),
  done_count  int  not null default 0,
  total_count int  not null default 0,
  created_at  timestamptz not null default now(),
  unique (user_id, jour)
);
create index if not exists days_user_jour_idx on pulse.days (user_id, jour desc);

create table if not exists pulse.blocks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references pulse.profiles(id) on delete cascade,
  day_id      uuid not null references pulse.days(id) on delete cascade,
  label       text not null,
  icon        text not null default 'spark',
  color       text not null default '#8892FF',
  skill       text,                                   -- anglais, workout, business…
  start_min   int  not null check (start_min between 0 and 1439),  -- minutes depuis 00:00
  end_min     int  not null check (end_min   between 1 and 1440),
  position    int  not null default 0,
  check (end_min > start_min)
);
create index if not exists blocks_day_idx on pulse.blocks (day_id, position);
create index if not exists blocks_user_idx on pulse.blocks (user_id);

create table if not exists pulse.tasks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references pulse.profiles(id) on delete cascade,
  block_id    uuid not null references pulse.blocks(id) on delete cascade,
  label       text not null,
  minutes     int  not null default 10 check (minutes between 1 and 480),
  position    int  not null default 0
);
create index if not exists tasks_block_idx on pulse.tasks (block_id, position);

-- Journal des validations : c'est la source de vérité du score.
create table if not exists pulse.task_events (
  id         bigserial primary key,
  user_id    uuid not null references pulse.profiles(id) on delete cascade,
  task_id    uuid not null references pulse.tasks(id) on delete cascade,
  task_date  date not null default current_date,
  status     text not null check (status in ('done', 'undone', 'skipped')),
  at         timestamptz not null default now()
);
create index if not exists task_events_user_idx on pulse.task_events (user_id, task_date desc);
create index if not exists task_events_task_idx on pulse.task_events (task_id, at desc);

-- -----------------------------------------------------------------------------
-- 3. Objectifs & compétences
-- -----------------------------------------------------------------------------
create table if not exists pulse.goals (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references pulse.profiles(id) on delete cascade,
  ref_key    text not null,                          -- 'anglais', 'workout', 'comm'…
  title      text not null,
  sub        text,
  icon       text default 'target',
  color      text default '#4B63E8',
  skill      text,
  weekly     int  not null default 3 check (weekly between 1 and 21),
  level      text,
  global     int  not null default 0 check (global between 0 and 100),
  horizon    date,
  actions    jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, ref_key)
);

create table if not exists pulse.goal_logs (
  id      bigserial primary key,
  user_id uuid not null references pulse.profiles(id) on delete cascade,
  goal_id uuid not null references pulse.goals(id) on delete cascade,
  week    date not null,                              -- lundi de la semaine ISO
  at      timestamptz not null default now()
);
create index if not exists goal_logs_user_week_idx on pulse.goal_logs (user_id, week desc);

-- -----------------------------------------------------------------------------
-- 4. Ressources (catalogue partagé) + progression
-- -----------------------------------------------------------------------------
create table if not exists pulse.resources (
  id          text primary key,                      -- 'bbc-6min', 'cambridge-test'…
  title       text not null,
  kind        text not null,                         -- podcast, quiz, vidéo, pdf, article
  skill       text not null,                         -- anglais, communication, workout…
  level_min   text,                                  -- A1…C2
  level_max   text,
  minutes     int,
  url         text not null,
  description text,
  tier        text not null default 'free' check (tier in ('free', 'plus')),
  created_at  timestamptz not null default now()
);
create index if not exists resources_skill_idx on pulse.resources (skill, level_min);

create table if not exists pulse.resource_done (
  user_id     uuid not null references pulse.profiles(id) on delete cascade,
  resource_id text not null references pulse.resources(id) on delete cascade,
  at          timestamptz not null default now(),
  primary key (user_id, resource_id)
);

-- -----------------------------------------------------------------------------
-- 5. Rapports de journée
-- -----------------------------------------------------------------------------
create table if not exists pulse.reports (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references pulse.profiles(id) on delete cascade,
  jour       date not null,
  channel    text not null default 'email' check (channel in ('email', 'sms', 'push')),
  payload    jsonb not null default '{}'::jsonb,
  sent_at    timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, jour, channel)
);
create index if not exists reports_user_idx on pulse.reports (user_id, jour desc);
