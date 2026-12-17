-- Lernbereich Quadratische Funktionen: 12 Checks -> 12 Checks (neuer Check 01, alt 05 und 06 zusammengelegt).
--   neu 01 Quadratische Zusammenhänge erkennen                        -> neuer Check, keine Nutzerdaten
--   alt 01 .. 04                                                      -> neu 02 .. 05 (alt 03 Wertetabelle um Tabelle -> Gleichung erweitert)
--   alt 05 Nullstellen faktorisiert, alt 06 Nullstellen Scheitelpunktform -> neu 06 (zusammengelegt: nullstellen-ohne-pq)
--   alt 07 .. 12                                                      -> unverändert (07 um Punktprobe erweitert, 11 und 12 neu zugeschnitten)
--
-- Behandlung der Nutzerdaten wie in 20261217120000_lineare_funktionen_checks_zusammenlegen.sql:
--   * Zusammengelegte Checks (alt 05, 06): Historie (user_activity_events, learning_activity_attempts,
--     user_xp_awards) bekommt eindeutige Alt-IDs nach Sammlung (analysis__quadratische-funktionen__alt-<sammlung>).
--     XP-Summen bleiben gleich, alte Quoten werden nicht dem neuen Check 06 zugeordnet.
--   * Verschobene Checks (alt 01 .. 04): Historie und XP werden 1:1 auf die neue ID umgeschlüsselt.
--   * Für alle Checks:
--       - Mitgliedschaft: Ein neuer Check gehört zur Session, wenn mindestens ein Quell-Check dazugehörte.
--       - Session-Abschlüsse: je Session, neuem Check und Aktivitätstyp der früheste Abschluss eines Quell-Checks.
--       - Session-Ausschluss bleibt, wenn die Session den neuen Check über keinen Quell-Check enthält, aber
--         mindestens einen Quell-Check ausgeschlossen hatte.
--       - Notizen: Texte der Quell-Checks werden in Nummernfolge aneinandergehängt, neuester Zeitstempel.
--       - Geteilte Sessions werden auf die neuen IDs umgestellt.
--
-- Weil neue IDs (02 .. 06) mit alten IDs zusammenfallen, laufen alle Tabellen mit Eindeutigkeit auf check_id
-- über eindeutige tmp-IDs (alt -> tmp -> neu).

create temporary table qf_check_map (
    old_id text primary key,
    new_id text not null,
    tmp_id text not null,
    alt_id text not null,
    historie_behalten boolean not null
);

insert into qf_check_map (old_id, new_id, tmp_id, alt_id, historie_behalten)
select
    'analysis__quadratische-funktionen__' || lpad(v.old_n::text, 2, '0'),
    'analysis__quadratische-funktionen__' || lpad(v.new_n::text, 2, '0'),
    'analysis__quadratische-funktionen__src' || lpad(v.old_n::text, 2, '0'),
    'analysis__quadratische-funktionen__alt-' || v.sammlung,
    v.historie_behalten
from (values
    (1, 2, 'zuordnung-graphen-quad',        true),
    (2, 3, 'graph-zu-gleichung-quad',       true),
    (3, 4, 'gleichung-zu-tabelle-quad',     true),
    (4, 5, 'nullstellen-pq-formel',         true),
    (5, 6, 'nullstellen-faktorisiert',      false),
    (6, 6, 'nullstellen-scheitelpunktform', false)
) as v(old_n, new_n, sammlung, historie_behalten);

-- 1. Historie ---------------------------------------------------------------------------------
-- Keine Eindeutigkeit auf check_id, daher einstufig.

update public.user_activity_events t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from qf_check_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from qf_check_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from qf_check_map m
where t.check_id = m.old_id;

-- 2. Alle Quellzeilen auf tmp-IDs ---------------------------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from qf_check_map m
where t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from qf_check_map m
where t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from qf_check_map m
where t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from qf_check_map m
where t.check_id = m.old_id;

-- 3. Zusammenführen auf neue IDs ----------------------------------------------------------------

-- Mitgliedschaft
insert into public.session_check_state (session_id, check_id)
select distinct t.session_id, m.new_id
from public.session_check_state t
join qf_check_map m on m.tmp_id = t.check_id
on conflict (session_id, check_id) do nothing;

-- Session-Ausschlüsse
insert into public.session_check_exclusions (session_id, check_id)
select distinct e.session_id, m.new_id
from public.session_check_exclusions e
join qf_check_map m on m.tmp_id = e.check_id
where not exists (
    select 1
    from public.session_check_state s
    join qf_check_map m2 on m2.tmp_id = s.check_id
    where s.session_id = e.session_id
      and m2.new_id = m.new_id
)
on conflict (session_id, check_id) do nothing;

-- Session-Abschlüsse: frühester Abschluss je Session, neuem Check und Aktivitätstyp
insert into public.session_activity_completions (
    session_id, activity_key, activity_type, lernbereich_slug, check_id, completed_at
)
select
    c.session_id,
    'check:' || m.new_id || ':' || c.activity_type,
    c.activity_type,
    min(c.lernbereich_slug),
    m.new_id,
    min(c.completed_at)
from public.session_activity_completions c
join qf_check_map m on m.tmp_id = c.check_id
group by c.session_id, m.new_id, c.activity_type
on conflict (session_id, activity_key) do nothing;

-- Notizen: Texte der Quell-Checks aneinanderhängen
insert into public.user_check_notes (user_id, check_id, body, updated_at)
select
    n.user_id,
    m.new_id,
    left(string_agg(n.body, E'\n\n' order by m.old_id), 20000),
    max(n.updated_at)
from public.user_check_notes n
join qf_check_map m on m.tmp_id = n.check_id
group by n.user_id, m.new_id
on conflict (user_id, check_id) do nothing;

-- 4. tmp-Zeilen entfernen -----------------------------------------------------------------------

delete from public.session_check_state
where check_id in (select tmp_id from qf_check_map);

delete from public.session_check_exclusions
where check_id in (select tmp_id from qf_check_map);

delete from public.session_activity_completions
where check_id in (select tmp_id from qf_check_map);

delete from public.user_check_notes
where check_id in (select tmp_id from qf_check_map);

-- 5. Geteilte Sessions --------------------------------------------------------------------------

update public.shared_sessions s
set config_json = jsonb_set(
    s.config_json,
    '{check_ids}',
    coalesce(
        (
            select jsonb_agg(mapped.check_id order by mapped.check_id)
            from (
                select distinct coalesce(m.new_id, c.value) as check_id
                from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
                left join qf_check_map m on m.old_id = c.value
            ) as mapped
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from qf_check_map)
  );

drop table qf_check_map;
