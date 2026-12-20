-- Ergebnisse von Spielen und Formaten (docs/plattform/spiele.md, „Speicherung: Browser und Konto“;
-- Format-Ereignisse in docs/plattform/lernformate.md). Eine Zeile je abgeschlossenem Kapitel eines Planspiels
-- bzw. je beendeter Arcade-Partie, später auch je Durchlauf eines Formats. Nur angehängt, nie geändert:
-- Stände (gemeistert, Schlösser, Bestwerte) berechnet der Client aus den Zeilen (assets/js/spielstand.js).
-- Ohne Konto liegen dieselben Zeilen im Browser; beim Anmelden reicht der Client sie nach. Die id vergibt
-- der Client beim Entstehen, damit doppeltes Senden nichts verdoppelt.
-- Lesen per RLS (nur eigene Zeilen), Schreiben nur über die RPC record_format_runs.
-- Kein Einfluss auf Quoten, XP oder Session-Gutschriften.
-- check_ids: die in der Partie gefragten Checks; result.treffer ist dazu parallel. Bei Umnummerierung von
-- Checks elementweise mit umschlüsseln (vgl. 20261127120000_rentenrechnung_check_03_streichen.sql).

create table public.format_runs (
    user_id uuid not null references auth.users(id) on delete cascade,
    id uuid not null,
    format_key text not null check (format_key ~ '^[a-z0-9-]{1,30}(:[a-z0-9-]{1,30})?$'),
    unit_key text check (unit_key is null or unit_key ~ '^[a-z0-9-]{1,40}$'),
    check_ids text[] not null default '{}' check (cardinality(check_ids) <= 200),
    result jsonb not null default '{}'::jsonb check (char_length(result::text) <= 8000),
    finished_at timestamptz not null,
    created_at timestamptz not null default now(),
    primary key (user_id, id)
);

create index format_runs_user_format_idx
    on public.format_runs (user_id, format_key, finished_at desc);

alter table public.format_runs enable row level security;

create policy format_runs_select_own
    on public.format_runs
    for select
    to authenticated
    using ((select auth.uid()) = user_id);

grant select on public.format_runs to authenticated;


-- Hängt eigene Ergebnisse an. p_runs: Array aus { id, format_key, unit_key, check_ids, result, finished_at }.
-- Schon vorhandene ids und ungültige Einträge werden still übergangen (ein fehlerhafter Eintrag im Browser
-- darf die übrigen nicht aufhalten). Liefert die Zahl der neu angelegten Zeilen.
create or replace function public.record_format_runs(p_runs jsonb)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    inserted integer;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;
    if p_runs is null or jsonb_typeof(p_runs) <> 'array' or jsonb_array_length(p_runs) > 200 then
        raise exception 'runs must be an array of at most 200 entries';
    end if;

    insert into public.format_runs (user_id, id, format_key, unit_key, check_ids, result, finished_at)
    select
        current_user_id,
        (r.item ->> 'id')::uuid,
        r.item ->> 'format_key',
        nullif(r.item ->> 'unit_key', ''),
        r.check_ids,
        r.result,
        least(r.finished_at, now())
    from (
        select
            item,
            case when jsonb_typeof(item -> 'check_ids') = 'array'
                then array(select jsonb_array_elements_text(item -> 'check_ids'))
                else '{}'::text[] end as check_ids,
            case when jsonb_typeof(item -> 'result') = 'object' then item -> 'result' else '{}'::jsonb end as result,
            case when item ->> 'finished_at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$'
                then (item ->> 'finished_at')::timestamptz else now() end as finished_at
        from jsonb_array_elements(p_runs) as item
        where jsonb_typeof(item) = 'object'
    ) as r
    where r.item ->> 'id' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      and r.item ->> 'format_key' ~ '^[a-z0-9-]{1,30}(:[a-z0-9-]{1,30})?$'
      and coalesce(r.item ->> 'unit_key', '') ~ '^[a-z0-9-]{0,40}$'
      and cardinality(r.check_ids) <= 200
      and char_length(r.result::text) <= 8000
    on conflict (user_id, id) do nothing;

    get diagnostics inserted = row_count;
    return inserted;
end;
$$;

revoke all on function public.record_format_runs(jsonb) from public;
grant execute on function public.record_format_runs(jsonb) to authenticated;
