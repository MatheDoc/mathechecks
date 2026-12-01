-- Lernbereich Matrizenrechnung: Checks 05 und 07-10 gestrichen, Check 06 wird 05.
--   alt 05 (Inverse 4x4)          -> gestrichen (per Hand im Unterricht nicht mehr verlangt)
--   alt 06 (Matrizengleichungen)  -> neu 05 (Inhalt unverändert)
--   alt 07 (Transponierte)        -> gestrichen
--   alt 08 (Determinante 2x2)     -> gestrichen (Determinante nur noch als Exkurs im Skript)
--   alt 09 (Determinante 3x3)     -> gestrichen
--   alt 10 (Determinante 4x4)     -> gestrichen
--
-- Behandlung der Nutzerdaten wie 20261127120000_rentenrechnung_check_03_streichen.sql:
--   * Verschobener Check: alle Daten 1:1 auf die neue ID umgeschlüsselt (Mitgliedschaft, Ausschlüsse,
--     Abschlüsse, Historie, XP, Lernkarten, Notizen).
--   * Gestrichene Checks: Historie und XP bekommen die Alt-IDs lineare-algebra__matrizenrechnung__altNN,
--     ebenso die Notizen (eigener Text der Nutzer, nicht löschen). Mitgliedschaft, Ausschlüsse,
--     Session-Abschlüsse und Lernkarten-Zustände entfallen; aktive Lernkarten-Runden mit Karten dieser
--     Checks werden verworfen.
--   * Geteilte Sessions: gestrichene IDs entfallen, die verschobene wird umgeschlüsselt.
--   * Reihenfolge: Die Zeilen von alt 05 werden in Schritt 2 gelöscht bzw. in Schritt 1 auf __alt05
--     umgeschlüsselt, bevor alt 06 -> neu 05 (über eine tmp-ID) folgt; dadurch keine Kollisionen.

create temporary table mr_check_map (
    old_id text primary key,
    new_id text null,
    tmp_id text null
);

insert into mr_check_map (old_id, new_id)
select
    'lineare-algebra__matrizenrechnung__' || lpad(n::text, 2, '0'),
    case when n = 6 then 'lineare-algebra__matrizenrechnung__05'
         else null
    end
from generate_series(5, 10) as n;

update mr_check_map
set tmp_id = 'lineare-algebra__matrizenrechnung__tmp' || right(new_id, 2)
where new_id is not null;

-- 1. Historie ---------------------------------------------------------------------------------
-- Keine Eindeutigkeit auf check_id, daher einstufig.

update public.user_activity_events t
set check_id = coalesce(m.new_id, 'lineare-algebra__matrizenrechnung__alt' || right(m.old_id, 2))
from mr_check_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = coalesce(m.new_id, 'lineare-algebra__matrizenrechnung__alt' || right(m.old_id, 2))
from mr_check_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = coalesce(m.new_id, 'lineare-algebra__matrizenrechnung__alt' || right(m.old_id, 2))
from mr_check_map m
where t.check_id = m.old_id;

-- Notizen sind eigener Text der Nutzer: beim gestrichenen Check unter der Alt-ID behalten.
-- (user_id, check_id) ist Primärschlüssel; die Alt-ID ist neu, daher keine Kollision.

update public.user_check_notes t
set check_id = 'lineare-algebra__matrizenrechnung__alt' || right(m.old_id, 2)
from mr_check_map m
where m.new_id is null and t.check_id = m.old_id;

-- 2. Zeilen gestrichener Checks entfernen ------------------------------------------------------

delete from public.session_check_state
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.session_check_exclusions
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.user_retention_check_exclusions
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.session_activity_completions
where check_id in (select old_id from mr_check_map where new_id is null);

-- Aktive Runden mit Karten gestrichener Checks verwerfen (round_cards per Kaskade).
delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from mr_check_map where new_id is null)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from mr_check_map where new_id is null)
  );

delete from public.session_flashcard_round_cards
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.retention_flashcard_round_cards
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.session_flashcard_card_state
where check_id in (select old_id from mr_check_map where new_id is null);

delete from public.retention_flashcard_card_state
where check_id in (select old_id from mr_check_map where new_id is null);

-- 3. Verschobene Checks umschlüsseln: Stufe 1 (alt -> tmp) -----------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.user_retention_check_exclusions t
set check_id = m.tmp_id
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.retention_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.retention_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from mr_check_map m
where m.new_id is not null and t.check_id = m.old_id;

-- 4. Stufe 2 (tmp -> neu) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.new_id
from mr_check_map m
where t.check_id = m.tmp_id;

update public.session_check_exclusions t
set check_id = m.new_id
from mr_check_map m
where t.check_id = m.tmp_id;

update public.user_retention_check_exclusions t
set check_id = m.new_id
from mr_check_map m
where t.check_id = m.tmp_id;

update public.session_activity_completions t
set check_id = m.new_id,
    activity_key = replace(t.activity_key, m.tmp_id, m.new_id)
from mr_check_map m
where t.check_id = m.tmp_id;

update public.session_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mr_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mr_check_map m
where t.check_id = m.tmp_id;

update public.session_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mr_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mr_check_map m
where t.check_id = m.tmp_id;

update public.user_check_notes t
set check_id = m.new_id
from mr_check_map m
where t.check_id = m.tmp_id;

-- 5. Geteilte Sessions -------------------------------------------------------------------------

update public.shared_sessions s
set config_json = jsonb_set(
    s.config_json,
    '{check_ids}',
    coalesce(
        (
            select jsonb_agg(mapped.check_id order by mapped.check_id)
            from (
                select distinct
                    case when m.old_id is null then c.value else m.new_id end as check_id
                from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
                left join mr_check_map m on m.old_id = c.value
            ) as mapped
            where mapped.check_id is not null
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from mr_check_map)
  );

drop table mr_check_map;
