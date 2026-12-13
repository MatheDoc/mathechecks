-- Warm-Up-Quote: eigenes Read-Model analog zur Test-Quote (docs/plattform/quoten.md, „Warm-Up-Quote“).
-- Rohdaten: Ereignisse activity_type = 'warmup' (seit 20261103120000_xp_and_warmup_activity.sql),
-- details.steps = [{ typ, attempts, revealed }, …] je bewertetem Schritt.
-- Schrittscore wie der Feldscore im Training: aufgedeckt 0, sonst max(0, 1 - (n - 1) * p).
-- Taskscore = Mittel der Schrittscores; Warm-Ups ohne bewertete Schritte erzeugen keinen Taskscore.
-- Check-Quote: recency-gewichtetes Mittel der letzten N Taskscores (eigene Stellschrauben warmup_proficiency.*).
-- Bestehende Warm-Up-Ereignisse zählen rückwirkend.

insert into public.system_settings (setting_key, value_integer, description)
values
    ('warmup_proficiency.window_size', 3, 'Warm-Up-Quote: Anzahl der juengsten Warm-Up-Durchgaenge je Check im Recency-Fenster (N).')
on conflict (setting_key) do nothing;

insert into public.system_settings (setting_key, value_numeric, description)
values
    ('warmup_proficiency.recency_decay', 0.5, 'Warm-Up-Quote: Recency-Decay d je Position im Fenster (juengere Durchgaenge zaehlen staerker).'),
    ('warmup_proficiency.retry_penalty', 0.5, 'Warm-Up-Quote: Versuchsabzug p je weiterem Versuch eines Schritts (wie proficiency.retry_penalty).')
on conflict (setting_key) do nothing;

create or replace function public._compute_warmup_task_score(
    p_details jsonb,
    p_retry_penalty numeric default 0.5
)
returns numeric
language plpgsql
immutable
as $$
declare
    v_step jsonb;
    v_attempts integer;
    v_sum numeric := 0;
    v_count integer := 0;
begin
    if p_details is null or jsonb_typeof(p_details) <> 'object' then
        return null;
    end if;
    if jsonb_typeof(p_details -> 'steps') <> 'array' then
        return null;
    end if;

    for v_step in
        select value from jsonb_array_elements(p_details -> 'steps') as t(value)
    loop
        if jsonb_typeof(v_step) <> 'object' then
            continue;
        end if;
        v_count := v_count + 1;
        if coalesce((v_step ->> 'revealed')::boolean, false) then
            continue; -- aufgedeckt: Score 0
        end if;
        v_attempts := greatest(1, coalesce(nullif(v_step ->> 'attempts', '')::integer, 1));
        v_sum := v_sum + greatest(0, 1 - (v_attempts - 1) * coalesce(p_retry_penalty, 0.5));
    end loop;

    if v_count = 0 then
        return null;
    end if;
    return greatest(0, least(1, v_sum / v_count));
end;
$$;

create or replace function public.get_user_warmup_proficiency()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    v_window integer := greatest(public.get_system_setting_integer('warmup_proficiency.window_size', 3), 1);
    v_decay numeric := public.get_system_setting_numeric('warmup_proficiency.recency_decay', 0.5);
    v_penalty numeric := public.get_system_setting_numeric('warmup_proficiency.retry_penalty', 0.5);
    result jsonb;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;

    with scored as (
        select
            check_id,
            lernbereich_slug,
            created_at,
            public._compute_warmup_task_score(details, v_penalty) as task_score
        from public.user_activity_events
        where user_id = current_user_id
          and activity_type = 'warmup'
          and check_id is not null
    ),
    filtered as (
        select * from scored where task_score is not null
    ),
    ranked as (
        select
            check_id,
            lernbereich_slug,
            created_at,
            task_score,
            row_number() over (partition by check_id order by created_at desc) as rn
        from filtered
    ),
    windowed as (
        select * from ranked where rn <= v_window
    ),
    check_quotes as (
        select
            check_id,
            max(lernbereich_slug) as lernbereich_slug,
            sum(power(v_decay, rn - 1) * task_score)
                / nullif(sum(power(v_decay, rn - 1)), 0) as quote,
            max(case when rn = 1 then task_score end) as last_task_score,
            count(*)::integer as window_count,
            max(created_at) as last_warmup_at
        from windowed
        group by check_id
    )
    select jsonb_build_object(
        'overall', (
            select jsonb_build_object(
                'rate', case when count(*) > 0 then round(avg(quote) * 100, 1) else null end,
                'checkCount', count(*)::integer
            )
            from check_quotes
        ),
        'checks', coalesce((
            select jsonb_agg(
                jsonb_build_object(
                    'checkId', check_id,
                    'lernbereichSlug', lernbereich_slug,
                    'rate', round(quote * 100, 1),
                    'lastTaskScore', round(last_task_score * 100, 1),
                    'windowCount', window_count,
                    'lastWarmupAt', last_warmup_at
                )
                order by quote asc, last_warmup_at desc
            )
            from check_quotes
        ), '[]'::jsonb),
        'byLernbereich', coalesce((
            select jsonb_object_agg(lernbereich_slug, lb_obj)
            from (
                select
                    lernbereich_slug,
                    jsonb_build_object(
                        'rate', round(avg(quote) * 100, 1),
                        'checkCount', count(*)::integer
                    ) as lb_obj
                from check_quotes
                where lernbereich_slug is not null
                group by lernbereich_slug
            ) as lb
        ), '{}'::jsonb)
    )
    into result;

    return coalesce(result, jsonb_build_object(
        'overall', jsonb_build_object('rate', null, 'checkCount', 0),
        'checks', '[]'::jsonb,
        'byLernbereich', '{}'::jsonb
    ));
end;
$$;

revoke all on function public.get_user_warmup_proficiency() from public;
revoke all on function public.get_user_warmup_proficiency() from anon;
grant execute on function public.get_user_warmup_proficiency() to authenticated;
