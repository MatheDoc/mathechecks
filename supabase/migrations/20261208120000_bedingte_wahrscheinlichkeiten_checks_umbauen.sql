-- Lernbereich Bedingte Wahrscheinlichkeiten: 9 Checks -> 7 Checks.
--   01 .. 03                                                       -> unverändert
--   04 vierfelder-erstellen-ohne-unabh, 06 vierfelder-erstellen-mit-unabh -> neu 04 (vierfelder-erstellen)
--   05 vierfelder-folgern-ohne-unabh,   07 vierfelder-folgern-mit-unabh   -> neu 05 (vierfelder-folgern)
--   08 ohne-struktur-ohne-info-unabh, 09 ohne-struktur-mit-info-unabh     -> gestrichen
--   neu 06 (sachtext-zwei-merkmale), neu 07 (komplexe-sachverhalte)       -> neue Checks ohne Altdaten
--
-- Behandlung der Nutzerdaten:
--   * Zusammengelegte Checks (wie 20261126140000_binomialverteilung_checks_zusammenlegen.sql):
--       - Historie (user_activity_events, learning_activity_attempts, user_xp_awards) bekommt eindeutige
--         Alt-IDs nach Sammlung (stochastik__bedingte-wahrscheinlichkeiten__alt-<sammlung>). XP-Summen
--         bleiben gleich, alte Quoten werden nicht den neuen Checks zugeordnet. Der Client ignoriert
--         unbekannte check_ids.
--       - Mitgliedschaft: Ein neuer Check gehört zur Session, wenn mindestens ein Quell-Check dazugehörte.
--       - Session-Abschlüsse: je Session, neuem Check und Aktivitätstyp der früheste Abschluss eines
--         Quell-Checks.
--       - Ausschlüsse: Session-Ausschluss bleibt, wenn die Session den neuen Check über keinen Quell-Check
--         enthält, aber mindestens einen ausgeschlossen hatte. Retention-Ausschluss bleibt, wenn alle
--         Quell-Checks ausgeschlossen waren.
--       - Lernkarten der Quell-Checks werden zurückgesetzt (Aufgabensammlungen geändert). Aktive Runden
--         mit solchen Karten werden verworfen und beim nächsten Aufruf neu erzeugt.
--   * Gestrichene Checks (wie 20261127120000_rentenrechnung_check_03_streichen.sql):
--       - Historie bekommt Alt-IDs nach Sammlung, Mitgliedschaft, Ausschlüsse, Abschlüsse und
--         Lernkarten entfallen.
--   * Die neuen Checks 06 und 07 starten ohne Daten. Ihre IDs fallen mit alten IDs zusammen, deshalb
--     werden alle Quellzeilen zuerst auf eindeutige tmp-IDs umbenannt bzw. entfernt.
--   * Geteilte Sessions: alte 04/06 -> 04, alte 05/07 -> 05, alte 08/09 entfallen.
--   * Die Checks 01 .. 03 bleiben unverändert, einschließlich ihrer Lernkarten.

create temporary table bedingt_map (
    old_id text primary key,
    new_id text null,      -- null = gestrichen
    tmp_id text not null,
    alt_id text not null
);

insert into bedingt_map (old_id, new_id, tmp_id, alt_id)
select
    'stochastik__bedingte-wahrscheinlichkeiten__' || lpad(v.old_n::text, 2, '0'),
    case when v.new_n is null then null
         else 'stochastik__bedingte-wahrscheinlichkeiten__' || lpad(v.new_n::text, 2, '0') end,
    'stochastik__bedingte-wahrscheinlichkeiten__src' || lpad(v.old_n::text, 2, '0'),
    'stochastik__bedingte-wahrscheinlichkeiten__alt-' || v.sammlung
from (values
    (4, 4,    'vierfelder-erstellen-ohne-unabh'),
    (6, 4,    'vierfelder-erstellen-mit-unabh'),
    (5, 5,    'vierfelder-folgern-ohne-unabh'),
    (7, 5,    'vierfelder-folgern-mit-unabh'),
    (8, null, 'ohne-struktur-ohne-info-unabh'),
    (9, null, 'ohne-struktur-mit-info-unabh')
) as v(old_n, new_n, sammlung);

-- 1. Historie auf Alt-IDs ---------------------------------------------------------------------

update public.user_activity_events t
set check_id = m.alt_id
from bedingt_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = m.alt_id
from bedingt_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = m.alt_id
from bedingt_map m
where t.check_id = m.old_id;

-- 2. Lernkarten aller betroffenen Checks zurücksetzen -----------------------------------------

delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from bedingt_map)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from bedingt_map)
  );

delete from public.session_flashcard_round_cards
where check_id in (select old_id from bedingt_map);

delete from public.retention_flashcard_round_cards
where check_id in (select old_id from bedingt_map);

delete from public.session_flashcard_card_state
where check_id in (select old_id from bedingt_map);

delete from public.retention_flashcard_card_state
where check_id in (select old_id from bedingt_map);

-- 3. Zeilen gestrichener Checks entfernen -------------------------------------------------------

delete from public.session_check_state
where check_id in (select old_id from bedingt_map where new_id is null);

delete from public.session_check_exclusions
where check_id in (select old_id from bedingt_map where new_id is null);

delete from public.user_retention_check_exclusions
where check_id in (select old_id from bedingt_map where new_id is null);

delete from public.session_activity_completions
where check_id in (select old_id from bedingt_map where new_id is null);

-- 4. Quellzeilen zusammengelegter Checks auf tmp-IDs ------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from bedingt_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from bedingt_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.user_retention_check_exclusions t
set check_id = m.tmp_id
from bedingt_map m
where m.new_id is not null and t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from bedingt_map m
where m.new_id is not null and t.check_id = m.old_id;

-- 5. Zusammenführen ---------------------------------------------------------------------------

-- Mitgliedschaft
insert into public.session_check_state (session_id, check_id)
select distinct t.session_id, m.new_id
from public.session_check_state t
join bedingt_map m on m.tmp_id = t.check_id
on conflict (session_id, check_id) do nothing;

-- Session-Ausschlüsse
insert into public.session_check_exclusions (session_id, check_id)
select distinct e.session_id, m.new_id
from public.session_check_exclusions e
join bedingt_map m on m.tmp_id = e.check_id
where not exists (
    select 1
    from public.session_check_state s
    join bedingt_map m2 on m2.tmp_id = s.check_id
    where s.session_id = e.session_id
      and m2.new_id = m.new_id
)
on conflict (session_id, check_id) do nothing;

-- Retention-Ausschlüsse: nur wenn alle Quell-Checks ausgeschlossen waren
insert into public.user_retention_check_exclusions (user_id, lernbereich_slug, check_id)
select e.user_id, e.lernbereich_slug, m.new_id
from public.user_retention_check_exclusions e
join bedingt_map m on m.tmp_id = e.check_id
group by e.user_id, e.lernbereich_slug, m.new_id
having count(distinct e.check_id) = (
    select count(*) from bedingt_map m2 where m2.new_id = m.new_id
)
on conflict (user_id, lernbereich_slug, check_id) do nothing;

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
join bedingt_map m on m.tmp_id = c.check_id
group by c.session_id, m.new_id, c.activity_type
on conflict (session_id, activity_key) do nothing;

-- 6. tmp-Zeilen entfernen ---------------------------------------------------------------------

delete from public.session_check_state
where check_id in (select tmp_id from bedingt_map);

delete from public.session_check_exclusions
where check_id in (select tmp_id from bedingt_map);

delete from public.user_retention_check_exclusions
where check_id in (select tmp_id from bedingt_map);

delete from public.session_activity_completions
where check_id in (select tmp_id from bedingt_map);

-- 7. Geteilte Sessions ------------------------------------------------------------------------

update public.shared_sessions s
set config_json = jsonb_set(
    s.config_json,
    '{check_ids}',
    coalesce(
        (
            select jsonb_agg(mapped.check_id order by mapped.check_id)
            from (
                select distinct case when m.old_id is null then c.value else m.new_id end as check_id
                from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
                left join bedingt_map m on m.old_id = c.value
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
      where c.value in (select old_id from bedingt_map)
  );

drop table bedingt_map;
