-- Feed und Dashboard vollständig entfernen (Strang E, docs/plattform/lernformate.md).
--
-- Meine Checks (/meine-checks/) ersetzt das Dashboard. Die aktive Lern-Session bleibt als reine
-- Auswahl bestehen: Name, Zieldatum, Lernbereiche und abgewählte Checks. Session-Fortschritt,
-- Empfehlung, Tagesziel, Planungsparameter und geteilte Sessions entfallen ohne Historie.
--
-- 1) record_user_activity ohne Session-Gutschrift
-- 2) save_active_learning_session nur noch mit Name, Zieldatum, Lernbereichen und Ausschlüssen
-- 3) Funktionen von Feed, Session-Fortschritt, Session-Löschung und geteilten Sessions entfernen
-- 4) Tabellen entfernen
-- 5) Planungsspalten der Session-Tabellen entfernen
-- 6) Systemwerte und Zählerstände entfernen
--
-- Bleibt bestehen: learning_sessions, session_lernbereiche, session_check_exclusions, alle Quoten-RPCs,
-- get_user_activity_overview (Streak), XP, Notizen, format_runs.

-- 1) Aktivität ohne Session-Gutschrift ----------------------------------------------------------

-- Quelle: 20261213120000_flashcards_und_retention_entfernen.sql, ohne credit_session_activity.
create or replace function public.record_user_activity(
    p_activity_type text,
    p_lernbereich_slug text default null,
    p_check_id text default null,
    p_context_key text default null,
    p_details jsonb default '{}'::jsonb
)
returns public.user_activity_events
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    normalized_activity_type text := lower(coalesce(nullif(trim(p_activity_type), ''), ''));
    normalized_lernbereich_slug text := nullif(trim(p_lernbereich_slug), '');
    normalized_check_id text := nullif(trim(p_check_id), '');
    normalized_context_key text := nullif(trim(p_context_key), '');
    normalized_details jsonb := coalesce(p_details, '{}'::jsonb);
    inserted_row public.user_activity_events;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;

    if normalized_activity_type not in ('training', 'recall', 'feynman', 'test', 'warmup') then
        raise exception 'Unsupported activity type';
    end if;

    if jsonb_typeof(normalized_details) <> 'object' then
        raise exception 'details must be a JSON object';
    end if;

    insert into public.user_activity_events (
        user_id,
        activity_type,
        lernbereich_slug,
        check_id,
        context_key,
        details
    )
    values (
        current_user_id,
        normalized_activity_type,
        normalized_lernbereich_slug,
        normalized_check_id,
        normalized_context_key,
        normalized_details
    )
    returning * into inserted_row;

    return inserted_row;
end;
$$;

-- 2) Auswahl speichern --------------------------------------------------------------------------

drop function if exists public.save_active_learning_session(text[], text[], numeric, text[], date, text, jsonb, text);

-- Legt die aktive Session an oder ersetzt ihre Auswahl. Ohne Lernbereiche wird die aktive Session
-- beendet (status 'aborted') und null zurückgegeben.
create function public.save_active_learning_session(
    p_name text default null,
    p_target_date date default null,
    p_lernbereiche text[] default array[]::text[],
    p_excluded_check_ids text[] default array[]::text[]
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    active_session_id uuid;
    normalized_name text := left(nullif(trim(coalesce(p_name, '')), ''), 80);
    normalized_lernbereiche text[];
    normalized_excluded_check_ids text[];
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;

    if p_target_date is not null and p_target_date < current_date then
        raise exception 'target_date must be today or later';
    end if;

    normalized_lernbereiche := array(
        select distinct slug
        from (
            select nullif(trim(lb.value), '') as slug
            from unnest(coalesce(p_lernbereiche, array[]::text[])) as lb(value)
        ) normalized
        where slug is not null
    );

    normalized_excluded_check_ids := array(
        select distinct check_id
        from (
            select nullif(trim(excluded.value), '') as check_id
            from unnest(coalesce(p_excluded_check_ids, array[]::text[])) as excluded(value)
        ) normalized
        where check_id is not null
    );

    select id
    into active_session_id
    from public.learning_sessions
    where user_id = current_user_id
      and status = 'active'
    for update;

    if coalesce(array_length(normalized_lernbereiche, 1), 0) = 0 then
        if active_session_id is not null then
            update public.learning_sessions
            set status = 'aborted',
                ended_at = coalesce(ended_at, now())
            where id = active_session_id
              and status = 'active';
        end if;

        return null;
    end if;

    if active_session_id is null then
        begin
            insert into public.learning_sessions (user_id, status, target_date, name)
            values (current_user_id, 'active', p_target_date, normalized_name)
            returning id into active_session_id;
        exception
            when unique_violation then
                raise exception 'An active learning session already exists';
        end;
    else
        update public.learning_sessions
        set target_date = p_target_date,
            name = coalesce(normalized_name, name)
        where id = active_session_id;

        delete from public.session_check_exclusions
        where session_id = active_session_id;

        delete from public.session_lernbereiche
        where session_id = active_session_id;
    end if;

    insert into public.session_lernbereiche (session_id, lernbereich_slug)
    select active_session_id, slug
    from unnest(normalized_lernbereiche) as lb(slug);

    if coalesce(array_length(normalized_excluded_check_ids, 1), 0) > 0 then
        insert into public.session_check_exclusions (session_id, check_id)
        select active_session_id, check_id
        from unnest(normalized_excluded_check_ids) as excluded_checks(check_id);
    end if;

    return active_session_id;
end;
$$;

revoke all on function public.save_active_learning_session(text, date, text[], text[]) from public;
revoke all on function public.save_active_learning_session(text, date, text[], text[]) from anon;
grant execute on function public.save_active_learning_session(text, date, text[], text[]) to authenticated;

-- 3) Funktionen (alle Überladungen) -------------------------------------------------------------

do $$
declare
    fn record;
begin
    for fn in
        select p.oid::regprocedure as signature
        from pg_proc p
        join pg_namespace n on n.oid = p.pronamespace
        where n.nspname = 'public'
          and p.proname = any (array[
              'get_feed_recommendation',
              'feed_attention_summary',
              'session_feed_recommendations',
              'session_activity_items',
              'credit_session_activity',
              'complete_session_start',
              'feed_chain_step_rank',
              'feed_check_sequence_number',
              'check_id_lernbereich_slug',
              'get_default_activities_per_day',
              'delete_active_learning_session',
              'create_shared_session',
              'get_shared_session'
          ])
    loop
        execute 'drop function ' || fn.signature;
    end loop;
end;
$$;

-- 4) Tabellen -----------------------------------------------------------------------------------

drop table if exists public.session_activity_completions;
drop table if exists public.session_check_state;
drop table if exists public.shared_sessions;
drop table if exists public.learning_activity_attempts;

-- 5) Planungsspalten ----------------------------------------------------------------------------

alter table public.learning_sessions
    drop constraint if exists learning_sessions_target_date_source_check,
    drop constraint if exists learning_sessions_activities_per_day_check;

alter table public.learning_sessions
    drop column if exists activities_per_day,
    drop column if exists target_source,
    drop column if exists planning_timezone,
    drop column if exists daily_new_release_limit,
    drop column if exists max_parallel_check_streams,
    drop column if exists planning_revision;

alter table public.session_lernbereiche
    drop column if exists sort_index,
    drop column if exists gebiet,
    drop column if exists gebiet_order;

-- 6) Systemwerte und Zählerstände ---------------------------------------------------------------

delete from public.system_settings
where setting_key like 'feed.%'
   or setting_key like 'planning.%'
   or setting_key = 'share_session.daily_request_limit';

delete from public.user_ai_request_counters
where scope = 'share_session';

notify pgrst, 'reload schema';
