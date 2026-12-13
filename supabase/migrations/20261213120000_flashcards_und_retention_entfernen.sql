-- Flashcards-Modul und Retention vollständig entfernen.
--
-- Karteikarten werden später als eigenes Lernformat neu gebaut (docs/plattform/lernformate.md).
-- Die Retention (Wiederholungen) war ausschließlich an Flashcards gebunden und entfällt mit.
--
-- 1) Daten: erledigte Flashcards-Schritte und Flashcards-Ereignisse löschen (keine Historie behalten)
-- 2) Constraints ohne 'flashcards'
-- 3) Feed: kein Schritt 'flashcards' je Lernbereich mehr; Gutschrift ohne Retention-Takt
-- 4) Aktivitätsübersicht ohne byType.flashcards; Session löschen ohne Zählerreset
-- 5) Retention-RPCs, Retention-/Flashcard-Tabellen, Aktivitätszähler und Settings entfernen

-- 1) Daten ------------------------------------------------------------------------------------

delete from public.session_activity_completions
where activity_type = 'flashcards';

delete from public.user_activity_events
where activity_type = 'flashcards';

-- 2) Constraints ------------------------------------------------------------------------------

alter table public.session_activity_completions
    drop constraint if exists session_activity_completions_activity_type_check;

alter table public.session_activity_completions
    add constraint session_activity_completions_activity_type_check
    check (activity_type in ('start', 'training', 'test', 'recall', 'feynman'));

alter table public.user_activity_events
    drop constraint if exists user_activity_events_activity_type_check;

alter table public.user_activity_events
    add constraint user_activity_events_activity_type_check
    check (activity_type in ('training', 'recall', 'feynman', 'test', 'warmup'));

-- 3) Feed -------------------------------------------------------------------------------------

-- Alle Aktivitaeten einer Session mit Abschlusszeitpunkt (null = offen).
-- start je Lernbereich, training/test/recall/feynman je Check.
create or replace function public.session_activity_items(p_session_id uuid)
returns table (
    activity_key text,
    activity_type text,
    lernbereich_slug text,
    check_id text,
    lernbereich_order integer,
    check_order integer,
    step_rank integer,
    completed_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
with session_checks as (
    select
        scs.check_id,
        public.check_id_lernbereich_slug(scs.check_id) as lernbereich_slug
    from public.session_check_state scs
    where scs.session_id = p_session_id
      and not exists (
          select 1
          from public.session_check_exclusions sce
          where sce.session_id = scs.session_id
            and sce.check_id = scs.check_id
      )
),
session_lbs as (
    select
        slb.lernbereich_slug,
        coalesce(slb.gebiet_order, 0) * 100000 + coalesce(slb.sort_index, 0) as lernbereich_order
    from public.session_lernbereiche slb
    where slb.session_id = p_session_id
),
items as (
    select
        'lernbereich:' || sl.lernbereich_slug || ':start' as activity_key,
        'start'::text as activity_type,
        sl.lernbereich_slug,
        null::text as check_id,
        sl.lernbereich_order,
        0 as check_order,
        0 as step_rank
    from session_lbs sl

    union all

    select
        'check:' || sc.check_id || ':' || steps.step_key,
        steps.step_key,
        sc.lernbereich_slug,
        sc.check_id,
        coalesce(sl.lernbereich_order, 0),
        public.feed_check_sequence_number(sc.check_id),
        public.feed_chain_step_rank(steps.step_key)
    from session_checks sc
    left join session_lbs sl
      on sl.lernbereich_slug = sc.lernbereich_slug
    cross join (values ('training'), ('test'), ('recall'), ('feynman')) as steps(step_key)
    where sc.lernbereich_slug is not null
)
select
    items.activity_key,
    items.activity_type,
    items.lernbereich_slug,
    items.check_id,
    items.lernbereich_order,
    items.check_order,
    items.step_rank,
    sac.completed_at
from items
left join public.session_activity_completions sac
  on sac.session_id = p_session_id
 and sac.activity_key = items.activity_key;
$$;

revoke all on function public.session_activity_items(uuid) from public;
revoke all on function public.session_activity_items(uuid) from anon;
revoke all on function public.session_activity_items(uuid) from authenticated;

-- Empfehlungsreihenfolge (docs/plattform/feed.md): fällige Folgeschritte laufender Ketten zuerst,
-- dann Start und neue Ketten, zuletzt vorgezogene Folgeschritte.
create or replace function public.session_feed_recommendations(p_session_id uuid)
returns table (
    activity_key text,
    activity_type text,
    lernbereich_slug text,
    check_id text,
    priority_class integer,
    ready_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
with params as (
    select make_interval(
        secs => greatest(public.get_system_setting_numeric('feed.recommendation_gap_hours', 20), 0) * 3600
    ) as gap
),
items as (
    select *
    from public.session_activity_items(p_session_id)
),
chain_state as (
    select
        i.check_id,
        max(i.completed_at) as anchor_at,
        count(i.completed_at)::integer as done_count
    from items i
    where i.check_id is not null
    group by i.check_id
),
next_check_steps as (
    select distinct on (i.check_id)
        i.*
    from items i
    where i.check_id is not null
      and i.completed_at is null
    order by i.check_id, i.step_rank
),
candidates as (
    select
        i.activity_key,
        i.activity_type,
        i.lernbereich_slug,
        i.check_id,
        2 as priority_class,
        null::timestamptz as ready_at,
        0 as done_count,
        i.lernbereich_order,
        i.check_order,
        i.step_rank
    from items i
    where i.activity_type = 'start'
      and i.completed_at is null

    union all

    select
        ns.activity_key,
        ns.activity_type,
        ns.lernbereich_slug,
        ns.check_id,
        case
            when cs.anchor_at is null then 2
            when cs.anchor_at + params.gap <= now() then 1
            else 3
        end,
        cs.anchor_at + params.gap,
        cs.done_count,
        ns.lernbereich_order,
        ns.check_order,
        ns.step_rank
    from next_check_steps ns
    join chain_state cs
      on cs.check_id = ns.check_id
    cross join params
)
select
    c.activity_key,
    c.activity_type,
    c.lernbereich_slug,
    c.check_id,
    c.priority_class,
    c.ready_at
from candidates c
order by
    c.priority_class,
    case when c.priority_class = 1 then -c.done_count else 0 end,
    case when c.priority_class <> 2 then c.ready_at end nulls last,
    c.lernbereich_order,
    c.check_order,
    c.step_rank,
    c.activity_key;
$$;

revoke all on function public.session_feed_recommendations(uuid) from public;
revoke all on function public.session_feed_recommendations(uuid) from anon;
revoke all on function public.session_feed_recommendations(uuid) from authenticated;

-- Schreibt einen Abschluss in die aktive Session des Users, falls die Aktivitaet dazugehoert
-- und noch offen ist. Gibt true zurueck, wenn der Abschluss neu ist.
create or replace function public.credit_session_activity(
    p_user_id uuid,
    p_activity_type text,
    p_lernbereich_slug text,
    p_check_id text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
    normalized_activity_type text := lower(coalesce(nullif(trim(p_activity_type), ''), ''));
    normalized_lernbereich_slug text := nullif(trim(coalesce(p_lernbereich_slug, '')), '');
    normalized_check_id text := nullif(trim(coalesce(p_check_id, '')), '');
    target_activity_key text;
    active_session_id uuid;
    item_lernbereich_slug text;
    item_check_id text;
    item_completed_at timestamptz;
    inserted_count integer := 0;
begin
    if p_user_id is null then
        return false;
    end if;

    if normalized_activity_type in ('training', 'test', 'recall', 'feynman') then
        if normalized_check_id is null then
            return false;
        end if;
        target_activity_key := 'check:' || normalized_check_id || ':' || normalized_activity_type;
    elsif normalized_activity_type = 'start' then
        if normalized_lernbereich_slug is null then
            return false;
        end if;
        target_activity_key := 'lernbereich:' || normalized_lernbereich_slug || ':start';
    else
        return false;
    end if;

    select ls.id
    into active_session_id
    from public.learning_sessions ls
    where ls.user_id = p_user_id
      and ls.status = 'active'
    order by ls.started_at desc
    limit 1;

    if active_session_id is null then
        return false;
    end if;

    select items.lernbereich_slug, items.check_id, items.completed_at
    into item_lernbereich_slug, item_check_id, item_completed_at
    from public.session_activity_items(active_session_id) as items
    where items.activity_key = target_activity_key;

    if not found or item_completed_at is not null then
        return false;
    end if;

    insert into public.session_activity_completions (
        session_id,
        activity_key,
        activity_type,
        lernbereich_slug,
        check_id
    )
    values (
        active_session_id,
        target_activity_key,
        normalized_activity_type,
        item_lernbereich_slug,
        item_check_id
    )
    on conflict on constraint session_activity_completions_pkey do nothing;

    get diagnostics inserted_count = row_count;
    return inserted_count > 0;
end;
$$;

revoke all on function public.credit_session_activity(uuid, text, text, text) from public;
revoke all on function public.credit_session_activity(uuid, text, text, text) from anon;
revoke all on function public.credit_session_activity(uuid, text, text, text) from authenticated;

-- Quelle: 20261121120000_feed_simplification.sql, ohne 'flashcards'.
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

    perform public.credit_session_activity(
        current_user_id,
        normalized_activity_type,
        normalized_lernbereich_slug,
        normalized_check_id
    );

    return inserted_row;
end;
$$;

-- 4) Aktivitätsübersicht und Session-Löschung -----------------------------------------------

-- Quelle: 20260827090000_activity_overview_bytype_test.sql, ohne byType.flashcards.
create or replace function public.get_user_activity_overview()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    v_penalty numeric := public.get_system_setting_numeric('proficiency.retry_penalty', 0.5);
    v_proficiency jsonb;
    v_recall_proficiency jsonb;
    overview jsonb;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;

    v_proficiency := public.get_user_check_proficiency();
    v_recall_proficiency := public.get_user_recall_proficiency();

    with local_clock as (
        select
            timezone('Europe/Berlin', now())::date as today_local,
            date_trunc('week', timezone('Europe/Berlin', now()))::date as current_week_start
    ),
    map_window as (
        select
            (current_week_start - interval '11 weeks')::date as start_date,
            (current_week_start + interval '6 days')::date as end_date,
            today_local
        from local_clock
    ),
    base as (
        select
            activity_type,
            timezone('Europe/Berlin', created_at)::date as activity_date,
            created_at,
            details
        from public.user_activity_events
        where user_id = current_user_id
    ),
    summary as (
        select
            count(*)::integer as total_count,
            count(distinct activity_date)::integer as active_days,
            min(activity_date) as first_activity_date,
            max(activity_date) as last_activity_date
        from base
    ),
    distinct_activity_days as (
        select distinct activity_date
        from base
        where activity_date is not null
    ),
    streak_groups as (
        select
            activity_date,
            activity_date - (row_number() over (order by activity_date))::integer as streak_group
        from distinct_activity_days
    ),
    longest_streak as (
        select
            count(*)::integer as streak_length,
            min(activity_date) as start_date,
            max(activity_date) as end_date
        from streak_groups
        group by streak_group
        order by streak_length desc, end_date desc
        limit 1
    ),
    counts_by_type as (
        select
            activity_type,
            count(*)::integer as activity_count
        from base
        group by activity_type
    ),
    training_scored as (
        select public._compute_training_task_score(details, v_penalty) as task_score
        from base
        where activity_type = 'training'
    ),
    training_summary as (
        select count(*) filter (where task_score is not null)::integer as scored_task_count
        from training_scored
    ),
    daily_counts as (
        select
            activity_date,
            count(*)::integer as activity_count
        from base
        group by activity_date
    ),
    last_7_days as (
        select
            series.activity_date,
            coalesce(daily_counts.activity_count, 0)::integer as activity_count
        from (
            select generate_series(
                (select today_local from local_clock) - 6,
                (select today_local from local_clock),
                interval '1 day'
            )::date as activity_date
        ) as series
        left join daily_counts
            on daily_counts.activity_date = series.activity_date
        order by series.activity_date
    ),
    activity_map_days as (
        select
            series.activity_date,
            coalesce(daily_counts.activity_count, 0)::integer as activity_count
        from map_window
        cross join lateral (
            select generate_series(
                map_window.start_date,
                map_window.end_date,
                interval '1 day'
            )::date as activity_date
        ) as series
        left join daily_counts
            on daily_counts.activity_date = series.activity_date
        order by series.activity_date
    )
    select jsonb_build_object(
        'totalCount', coalesce(summary.total_count, 0),
        'activeDays', coalesce(summary.active_days, 0),
        'firstActivityDate', summary.first_activity_date,
        'lastActivityDate', summary.last_activity_date,
        'averagePerActiveDay', case
            when coalesce(summary.active_days, 0) > 0 then round(summary.total_count::numeric / summary.active_days, 1)
            else 0
        end,
        'longestStreak', jsonb_build_object(
            'length', coalesce(longest_streak.streak_length, 0),
            'startDate', longest_streak.start_date,
            'endDate', longest_streak.end_date
        ),
        'trainingSuccess', jsonb_build_object(
            'rate', v_proficiency -> 'overall' -> 'rate',
            'checkCount', coalesce((v_proficiency -> 'overall' ->> 'checkCount')::integer, 0),
            'scoredTaskCount', coalesce(training_summary.scored_task_count, 0)
        ),
        'proficiency', v_proficiency,
        'recallProficiency', v_recall_proficiency,
        'byType', jsonb_build_object(
            'training', coalesce((select activity_count from counts_by_type where activity_type = 'training'), 0),
            'recall', coalesce((select activity_count from counts_by_type where activity_type = 'recall'), 0),
            'feynman', coalesce((select activity_count from counts_by_type where activity_type = 'feynman'), 0),
            'test', coalesce((select activity_count from counts_by_type where activity_type = 'test'), 0)
        ),
        'last7Days', coalesce(
            (
                select jsonb_agg(
                    jsonb_build_object(
                        'date', activity_date,
                        'count', activity_count
                    )
                    order by activity_date
                )
                from last_7_days
            ),
            '[]'::jsonb
        ),
        'activityMap', jsonb_build_object(
            'weeks', 12,
            'todayDate', map_window.today_local,
            'startDate', map_window.start_date,
            'endDate', map_window.end_date,
            'days', coalesce(
                (
                    select jsonb_agg(
                        jsonb_build_object(
                            'date', activity_date,
                            'count', activity_count
                        )
                        order by activity_date
                    )
                    from activity_map_days
                ),
                '[]'::jsonb
            )
        )
    )
    into overview
    from summary
    left join longest_streak on true
    left join training_summary on true
    left join map_window on true;

    return coalesce(
        overview,
        jsonb_build_object(
            'totalCount', 0,
            'activeDays', 0,
            'firstActivityDate', null,
            'lastActivityDate', null,
            'averagePerActiveDay', 0,
            'longestStreak', jsonb_build_object(
                'length', 0,
                'startDate', null,
                'endDate', null
            ),
            'trainingSuccess', jsonb_build_object(
                'rate', null,
                'checkCount', 0,
                'scoredTaskCount', 0
            ),
            'proficiency', jsonb_build_object(
                'overall', jsonb_build_object('rate', null, 'checkCount', 0),
                'checks', '[]'::jsonb,
                'byLernbereich', '{}'::jsonb
            ),
            'recallProficiency', jsonb_build_object(
                'overall', jsonb_build_object('rate', null, 'checkCount', 0),
                'checks', '[]'::jsonb,
                'byLernbereich', '{}'::jsonb
            ),
            'byType', jsonb_build_object(
                'training', 0,
                'recall', 0,
                'feynman', 0,
                'test', 0
            ),
            'last7Days', '[]'::jsonb,
            'activityMap', jsonb_build_object(
                'weeks', 12,
                'todayDate', null,
                'startDate', null,
                'endDate', null,
                'days', '[]'::jsonb
            )
        )
    );
end;
$$;

-- Quelle: 20260526113000_reset_feed_counter_when_feed_is_empty.sql, ohne Zählerreset
-- (der Aktivitätszähler diente nur dem Retention-Takt).
create or replace function public.delete_active_learning_session()
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    deleted_session_id uuid;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;

    select learning_sessions.id
    into deleted_session_id
    from public.learning_sessions
    where learning_sessions.user_id = current_user_id
      and learning_sessions.status = 'active'
    order by learning_sessions.started_at desc
    limit 1
    for update;

    if deleted_session_id is null then
        return null;
    end if;

    delete from public.learning_activity_attempts
    where user_id = current_user_id
      and session_id = deleted_session_id;

    delete from public.learning_sessions
    where id = deleted_session_id
      and user_id = current_user_id
      and status = 'active';

    return deleted_session_id;
end;
$$;

-- 5) Retention und Flashcards entfernen -----------------------------------------------------

-- Funktionen (alle Überladungen)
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
              'handle_session_lernbereich_completion',
              'finish_learning_session',
              'reset_feed_progress_if_empty',
              'get_current_feed_activity_completion_count',
              'bump_feed_activity_completion_count',
              'manage_retention_scopes',
              'set_retention_scope_status',
              'delete_all_retention_data',
              'get_or_create_retention_flashcard_round',
              'get_or_create_retention_flashcard_round_with_options',
              'record_retention_flashcard_review',
              'resolve_retention_flashcard_round',
              'refresh_flashcard_activity_for_lernbereich',
              'get_or_create_flashcard_round',
              'record_flashcard_review',
              'resolve_flashcard_round'
          ])
    loop
        execute 'drop function ' || fn.signature;
    end loop;
end;
$$;

-- Tabellen (Kindtabellen zuerst)
drop table if exists public.retention_flashcard_round_cards;
drop table if exists public.retention_flashcard_rounds;
drop table if exists public.retention_flashcard_card_state;
drop table if exists public.session_flashcard_round_cards;
drop table if exists public.session_flashcard_rounds;
drop table if exists public.session_flashcard_card_state;
drop table if exists public.user_retention_check_exclusions;
drop table if exists public.user_retention_scopes;
drop table if exists public.user_feed_activity_counters;

-- Einstellungen der Retention
delete from public.system_settings
where setting_key like 'feed.retention%';
