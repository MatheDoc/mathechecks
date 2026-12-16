-- Lernbereich Lineare Funktionen: neuer Check 01 „Lineare Zusammenhänge erkennen“.
--   alt 01 .. 09 -> neu 02 .. 10 (Inhalt unverändert; neu 04 Wertetabelle um die Richtung Tabelle -> Gleichung erweitert)
--   neu 01       -> neuer Check, keine Nutzerdaten
--
-- Nichts wird gestrichen. Alle Daten werden 1:1 umgeschlüsselt (Mitgliedschaft, Ausschlüsse, Abschlüsse,
-- Historie, XP, Notizen, geteilte Sessions). Tabellen mit Eindeutigkeit auf check_id laufen zweistufig
-- über tmp-IDs (alt -> tmp -> neu), damit sich die verschobenen IDs nicht überschneiden.
-- Vorlage: 20261216120000_differentialrechnung_ganzrational_checks_umbauen.sql.

create temporary table lf_shift_map (
    old_id text primary key,
    new_id text not null,
    tmp_id text null
);

insert into lf_shift_map (old_id, new_id)
select
    'analysis__lineare-funktionen__' || lpad(n::text, 2, '0'),
    'analysis__lineare-funktionen__' || lpad((n + 1)::text, 2, '0')
from generate_series(1, 9) as n;

update lf_shift_map
set tmp_id = 'analysis__lineare-funktionen__tmp' || right(new_id, 2);

-- 1. Historie (keine Eindeutigkeit auf check_id, daher einstufig) ------------------------------

update public.user_activity_events t
set check_id = m.new_id
from lf_shift_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = m.new_id
from lf_shift_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = m.new_id
from lf_shift_map m
where t.check_id = m.old_id;

-- 2. Stufe 1 (alt -> tmp) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from lf_shift_map m
where t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from lf_shift_map m
where t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from lf_shift_map m
where t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from lf_shift_map m
where t.check_id = m.old_id;

-- 3. Stufe 2 (tmp -> neu) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.new_id
from lf_shift_map m
where t.check_id = m.tmp_id;

update public.session_check_exclusions t
set check_id = m.new_id
from lf_shift_map m
where t.check_id = m.tmp_id;

update public.session_activity_completions t
set check_id = m.new_id,
    activity_key = replace(t.activity_key, m.tmp_id, m.new_id)
from lf_shift_map m
where t.check_id = m.tmp_id;

update public.user_check_notes t
set check_id = m.new_id
from lf_shift_map m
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
                left join lf_shift_map m on m.old_id = c.value
            ) as mapped
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from lf_shift_map)
  );

drop table lf_shift_map;
