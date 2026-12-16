-- Lernbereich Differentialrechnung ganzrationaler Funktionen: neuer Check 04 „Tangenten- und
-- Normalengleichungen aufstellen“, außerdem tauschen die graphischen Checks ihre Reihenfolge.
--   alt 04 (Graphen von f und f' deuten)   -> neu 06 (Inhalt unverändert)
--   alt 05 (aus dem Graphen von f' folgern) -> bleibt 05
--   alt 06 .. 14                            -> neu 07 .. 15 (Inhalt unverändert; 15 Steckbrief verbreitert)
--   neu 04 (Tangentengleichung)             -> neuer Check, keine Nutzerdaten
--
-- Nichts wird gestrichen. Alle Daten werden 1:1 umgeschlüsselt (Mitgliedschaft, Ausschlüsse, Abschlüsse,
-- Historie, XP, Notizen, geteilte Sessions). Tabellen mit Eindeutigkeit auf check_id laufen zweistufig
-- über tmp-IDs (alt -> tmp -> neu), damit sich die verschobenen IDs nicht überschneiden.
-- Vorlage: 20261206120000_zufallsexperimente_check_04_einfuegen.sql, ohne die Lernkarten- und
-- Retention-Tabellen (entfernt mit 20261213120000_flashcards_und_retention_entfernen.sql).

create temporary table drg_check_map (
    old_id text primary key,
    new_id text not null,
    tmp_id text null
);

insert into drg_check_map (old_id, new_id)
select
    'analysis__differentialrechnung-ganzrationaler-funktionen__' || lpad(n::text, 2, '0'),
    'analysis__differentialrechnung-ganzrationaler-funktionen__'
        || lpad((case when n = 4 then 6 else n + 1 end)::text, 2, '0')
from generate_series(4, 14) as n
where n <> 5;

update drg_check_map
set tmp_id = 'analysis__differentialrechnung-ganzrationaler-funktionen__tmp' || right(new_id, 2);

-- 1. Historie (keine Eindeutigkeit auf check_id, daher einstufig) ------------------------------

update public.user_activity_events t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.old_id;

-- 2. Stufe 1 (alt -> tmp) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from drg_check_map m
where t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from drg_check_map m
where t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from drg_check_map m
where t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from drg_check_map m
where t.check_id = m.old_id;

-- 3. Stufe 2 (tmp -> neu) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.tmp_id;

update public.session_check_exclusions t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.tmp_id;

update public.session_activity_completions t
set check_id = m.new_id,
    activity_key = replace(t.activity_key, m.tmp_id, m.new_id)
from drg_check_map m
where t.check_id = m.tmp_id;

update public.user_check_notes t
set check_id = m.new_id
from drg_check_map m
where t.check_id = m.tmp_id;

-- 4. Geteilte Sessions -------------------------------------------------------------------------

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
                left join drg_check_map m on m.old_id = c.value
            ) as mapped
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from drg_check_map)
  );

drop table drg_check_map;
