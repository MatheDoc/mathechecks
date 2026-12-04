-- Lernbereich Ertragsgesetzliche Kostenfunktionen: 6 Checks -> 5 Checks.
--   alt 04 (Ansatz zur Berechnung von Kostenkennzahlen angeben) -> gestrichen
--          (die Ansätze stehen jetzt auf der ersten Mitmachen-Karte des Warm-ups zu „Kostenkennzahlen berechnen“)
--   alt 05 (Kostenkennzahlen berechnen)   -> neu 04 (Inhalt unverändert)
--   alt 06 (Kostenfunktion aufstellen)    -> neu 05 (Inhalt unverändert)
--
-- Behandlung der Nutzerdaten wie 20261201120000_lineare_gleichungssysteme_check_03_streichen.sql:
--   * Verschobene Checks: alle Daten 1:1 auf die neue ID umgeschlüsselt (Mitgliedschaft, Ausschlüsse,
--     Abschlüsse, Historie, XP, Lernkarten, Notizen).
--   * Gestrichener Check: Historie, XP und Notizen bekommen die Alt-ID
--     analysis__ertragsgesetzliche-kostenfunktionen__alt04. Mitgliedschaft, Ausschlüsse,
--     Session-Abschlüsse und Lernkarten-Zustände entfallen; aktive Lernkarten-Runden mit Karten dieses
--     Checks werden verworfen.
--   * Geteilte Sessions: die gestrichene ID entfällt, verschobene werden umgeschlüsselt.
--   * Umschlüsseln zweistufig über tmp-IDs (alt -> tmp -> neu), damit keine Schlüsselkollision entsteht.

create temporary table ekf_check_map (
    old_id text primary key,
    new_id text null,
    tmp_id text null
);

insert into ekf_check_map (old_id, new_id)
select
    'analysis__ertragsgesetzliche-kostenfunktionen__' || lpad(n::text, 2, '0'),
    case when n = 4 then null
         else 'analysis__ertragsgesetzliche-kostenfunktionen__' || lpad((n - 1)::text, 2, '0')
    end
from generate_series(4, 6) as n;

update ekf_check_map
set tmp_id = 'analysis__ertragsgesetzliche-kostenfunktionen__tmp' || right(new_id, 2)
where new_id is not null;

-- 1. Historie ---------------------------------------------------------------------------------
-- Keine Eindeutigkeit auf check_id, daher einstufig.

update public.user_activity_events t
set check_id = coalesce(m.new_id, 'analysis__ertragsgesetzliche-kostenfunktionen__alt' || right(m.old_id, 2))
from ekf_check_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = coalesce(m.new_id, 'analysis__ertragsgesetzliche-kostenfunktionen__alt' || right(m.old_id, 2))
from ekf_check_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = coalesce(m.new_id, 'analysis__ertragsgesetzliche-kostenfunktionen__alt' || right(m.old_id, 2))
from ekf_check_map m
where t.check_id = m.old_id;

-- Notizen sind eigener Text der Nutzer: beim gestrichenen Check unter der Alt-ID behalten.
-- (user_id, check_id) ist Primärschlüssel; die Alt-ID ist neu, daher keine Kollision.

update public.user_check_notes t
set check_id = 'analysis__ertragsgesetzliche-kostenfunktionen__alt' || right(m.old_id, 2)
from ekf_check_map m
where m.new_id is null and t.check_id = m.old_id;

-- 2. Zeilen gestrichener Checks entfernen ------------------------------------------------------

delete from public.session_check_state
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.session_check_exclusions
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.user_retention_check_exclusions
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.session_activity_completions
where check_id in (select old_id from ekf_check_map where new_id is null);

-- Aktive Runden mit Karten gestrichener Checks verwerfen (round_cards per Kaskade).
delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from ekf_check_map where new_id is null)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from ekf_check_map where new_id is null)
  );

delete from public.session_flashcard_round_cards
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.retention_flashcard_round_cards
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.session_flashcard_card_state
where check_id in (select old_id from ekf_check_map where new_id is null);

delete from public.retention_flashcard_card_state
where check_id in (select old_id from ekf_check_map where new_id is null);

-- 3. Verschobene Checks umschlüsseln: Stufe 1 (alt -> tmp) -----------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.user_retention_check_exclusions t
set check_id = m.tmp_id
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.retention_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.retention_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from ekf_check_map m
where m.new_id is not null and t.check_id = m.old_id;

-- 4. Stufe 2 (tmp -> neu) ----------------------------------------------------------------------

update public.session_check_state t
set check_id = m.new_id
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.session_check_exclusions t
set check_id = m.new_id
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.user_retention_check_exclusions t
set check_id = m.new_id
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.session_activity_completions t
set check_id = m.new_id,
    activity_key = replace(t.activity_key, m.tmp_id, m.new_id)
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.session_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.session_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from ekf_check_map m
where t.check_id = m.tmp_id;

update public.user_check_notes t
set check_id = m.new_id
from ekf_check_map m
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
                left join ekf_check_map m on m.old_id = c.value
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
      where c.value in (select old_id from ekf_check_map)
  );

drop table ekf_check_map;
