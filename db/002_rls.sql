-- =============================================================================
-- Pulse — 002 : sécurité (RLS), fonctions & triggers
-- À exécuter APRÈS 001_init.sql.
-- Principe : chaque ligne appartient à un utilisateur (user_id = auth.uid()).
-- Le client ne peut lire/écrire que ses propres données ; le service_role
-- (Edge Functions, cron) passe outre.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. updated_at automatique
-- -----------------------------------------------------------------------------
create or replace function pulse.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_profiles_touch on pulse.profiles;
create trigger trg_profiles_touch before update on pulse.profiles
  for each row execute function pulse.touch_updated_at();

drop trigger if exists trg_settings_touch on pulse.settings;
create trigger trg_settings_touch before update on pulse.settings
  for each row execute function pulse.touch_updated_at();

drop trigger if exists trg_day_config_touch on pulse.day_config;
create trigger trg_day_config_touch before update on pulse.day_config
  for each row execute function pulse.touch_updated_at();

-- -----------------------------------------------------------------------------
-- 2. Provisioning à l'inscription (téléphone ou email)
-- -----------------------------------------------------------------------------
create or replace function pulse.handle_new_user()
returns trigger language plpgsql security definer set search_path = pulse, public as $$
begin
  insert into pulse.profiles (id, telephone, email, prenom)
  values (
    new.id,
    new.phone,
    new.email,
    coalesce(new.raw_user_meta_data->>'prenom', new.raw_user_meta_data->>'first_name')
  ) on conflict (id) do nothing;

  insert into pulse.settings (user_id) values (new.id) on conflict do nothing;
  insert into pulse.day_config (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;

-- Tolérant : selon le rôle qui exécute la migration, on peut ne pas avoir le
-- droit de poser un trigger sur auth.users (géré par Supabase).
do $$
begin
  drop trigger if exists trg_on_auth_user_created on auth.users;
  create trigger trg_on_auth_user_created
    after insert on auth.users
    for each row execute function pulse.handle_new_user();
exception when insufficient_privilege or undefined_table then
  raise notice 'Trigger auth.users non créé (%) : le provisioning du profil devra être fait côté application.', sqlerrm;
end $$;

-- -----------------------------------------------------------------------------
-- 3. Score du jour : recalculé depuis le journal des validations
-- -----------------------------------------------------------------------------
create or replace function pulse.refresh_day_score(p_user uuid, p_jour date)
returns void language plpgsql security definer set search_path = pulse, public as $$
declare v_total int; v_done int;
begin
  select count(*) into v_total
    from pulse.tasks t
    join pulse.blocks b on b.id = t.block_id
    join pulse.days d   on d.id = b.day_id
   where d.user_id = p_user and d.jour = p_jour;

  select count(distinct t.id) into v_done
    from pulse.tasks t
    join pulse.blocks b on b.id = t.block_id
    join pulse.days d   on d.id = b.day_id
    join pulse.task_events e on e.task_id = t.id
   where d.user_id = p_user and d.jour = p_jour
     and e.status = 'done'
     and e.at = (select ma
                   from pulse.task_events ma
                  where ma.task_id = e.task_id
                  order by ma.at desc limit 1);

  update pulse.days
     set total_count = coalesce(v_total, 0),
         done_count  = coalesce(v_done, 0),
         score       = case when coalesce(v_total, 0) = 0 then 0
                            else round(100.0 * v_done / v_total)::int end
   where user_id = p_user and jour = p_jour;
end $$;

create or replace function pulse.on_task_event()
returns trigger language plpgsql security definer set search_path = pulse, public as $$
begin
  perform pulse.refresh_day_score(new.user_id, new.task_date);
  return new;
end $$;

drop trigger if exists trg_task_events_score on pulse.task_events;
create trigger trg_task_events_score after insert on pulse.task_events
  for each row execute function pulse.on_task_event();

-- -----------------------------------------------------------------------------
-- 4. Vues de lecture (ce que consomme le prototype)
-- -----------------------------------------------------------------------------
create or replace view pulse.v_today_tasks
with (security_invoker = true) as
select b.user_id,
       d.jour,
       b.id   as block_id,
       b.label as block_label,
       b.color,
       b.icon,
       b.start_min,
       b.end_min,
       t.id   as task_id,
       t.label as task_label,
       t.minutes,
       t.position,
       (select e.status
          from pulse.task_events e
         where e.task_id = t.id
         order by e.at desc limit 1) as status
  from pulse.blocks b
  join pulse.days  d on d.id = b.day_id
  join pulse.tasks t on t.block_id = b.id
 where d.jour = current_date;

create or replace view pulse.v_week_scores
with (security_invoker = true) as
select user_id,
       jour,
       score,
       done_count,
       total_count,
       extract(isodow from jour)::int as dow
  from pulse.days
 where jour >= current_date - interval '6 days'
 order by jour;

-- -----------------------------------------------------------------------------
-- 5. RLS
-- -----------------------------------------------------------------------------
alter table pulse.profiles      enable row level security;
alter table pulse.settings      enable row level security;
alter table pulse.day_config    enable row level security;
alter table pulse.days          enable row level security;
alter table pulse.blocks        enable row level security;
alter table pulse.tasks         enable row level security;
alter table pulse.task_events   enable row level security;
alter table pulse.goals         enable row level security;
alter table pulse.goal_logs     enable row level security;
alter table pulse.resources     enable row level security;
alter table pulse.resource_done enable row level security;
alter table pulse.reports       enable row level security;

-- profils / réglages / config : le propriétaire uniquement
drop policy if exists own_profile on pulse.profiles;
create policy own_profile on pulse.profiles
  for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists own_settings on pulse.settings;
create policy own_settings on pulse.settings
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists own_day_config on pulse.day_config;
create policy own_day_config on pulse.day_config
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- journées / blocs / tâches / événements
drop policy if exists own_days on pulse.days;
create policy own_days on pulse.days
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists own_blocks on pulse.blocks;
create policy own_blocks on pulse.blocks
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists own_tasks on pulse.tasks;
create policy own_tasks on pulse.tasks
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists own_task_events on pulse.task_events;
create policy own_task_events on pulse.task_events
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- objectifs
drop policy if exists own_goals on pulse.goals;
create policy own_goals on pulse.goals
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists own_goal_logs on pulse.goal_logs;
create policy own_goal_logs on pulse.goal_logs
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ressources : catalogue public en lecture (même anonyme), écriture réservée au service_role
drop policy if exists read_resources on pulse.resources;
create policy read_resources on pulse.resources
  for select to anon, authenticated using (true);

drop policy if exists own_resource_done on pulse.resource_done;
create policy own_resource_done on pulse.resource_done
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- rapports : lecture par le propriétaire, écriture par le cron (service_role)
drop policy if exists read_reports on pulse.reports;
create policy read_reports on pulse.reports
  for select to authenticated using (user_id = auth.uid());

-- -----------------------------------------------------------------------------
-- 6. Droits
-- -----------------------------------------------------------------------------
grant select, insert, update, delete on all tables in schema pulse to authenticated;
grant select on all tables in schema pulse to anon;
grant usage, select on all sequences in schema pulse to authenticated, service_role;
grant execute on all functions in schema pulse to authenticated, service_role;
