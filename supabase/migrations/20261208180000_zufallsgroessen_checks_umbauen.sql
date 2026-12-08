-- Lernbereich Zufallsgrößen: Check-Einteilung umgebaut (weiter 5 Checks).
--   neu 01 verteilung-aufstellen                                   -> neuer Check ohne Altdaten
--   alt 01 kennzahlen-erwartungswert, alt 02 kennzahlen-standardabweichung
--                                                                  -> neu 02 (kennzahlen-ew-sigma)
--   03 .. 05                                                       -> unverändert, Sammlungen neu (Sachkontext)
--
-- Behandlung der Nutzerdaten (wie 20261126140000_binomialverteilung_checks_zusammenlegen.sql):
--   * Historie (user_activity_events, learning_activity_attempts, user_xp_awards) der alten Checks 01/02
--     bekommt eindeutige Alt-IDs nach Sammlung (stochastik__zufallsgroessen__alt-<sammlung>).
--     XP-Summen bleiben gleich, alte Quoten werden nicht dem neuen Check 02 zugeordnet.
--   * Mitgliedschaft: Neu 02 gehört zur Session, wenn alt 01 oder alt 02 dazugehörte.
--   * Session-Abschlüsse: je Session und Aktivitätstyp der früheste Abschluss von alt 01/02.
--   * Ausschlüsse: wie in der Vorlage (Retention-Ausschluss nur, wenn beide Quell-Checks
--     ausgeschlossen waren).
--   * Lernkarten von alt 01/02 und von 03 .. 05 werden zurückgesetzt, weil sich die
--     Aufgabensammlungen geändert haben.
--   * Neu 01 startet ohne Daten: Weil seine ID mit alt 01 zusammenfällt, werden die Quellzeilen
--     zuerst auf tmp-IDs umbenannt und am Ende entfernt.
--   * Geteilte Sessions: alt 01/02 -> neu 02.

create temporary table zg_merge_map (
    old_id text primary key,
    new_id text not null,
    tmp_id text not null,
    alt_id text not null
);

insert into zg_merge_map (old_id, new_id, tmp_id, alt_id)
select
    'stochastik__zufallsgroessen__' || lpad(v.old_n::text, 2, '0'),
    'stochastik__zufallsgroessen__' || lpad(v.new_n::text, 2, '0'),
    'stochastik__zufallsgroessen__src' || lpad(v.old_n::text, 2, '0'),
    'stochastik__zufallsgroessen__alt-' || v.sammlung
from (values
    (1, 2, 'kennzahlen-erwartungswert'),
    (2, 2, 'kennzahlen-standardabweichung')
) as v(old_n, new_n, sammlung);

-- 1. Historie auf Alt-IDs ---------------------------------------------------------------------

update public.user_activity_events t
set check_id = m.alt_id
from zg_merge_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = m.alt_id
from zg_merge_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = m.alt_id
from zg_merge_map m
where t.check_id = m.old_id;

-- 2. Lernkarten der Quell-Checks zurücksetzen -------------------------------------------------

delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from zg_merge_map)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from zg_merge_map)
  );

delete from public.session_flashcard_round_cards
where check_id in (select old_id from zg_merge_map);

delete from public.retention_flashcard_round_cards
where check_id in (select old_id from zg_merge_map);

delete from public.session_flashcard_card_state
where check_id in (select old_id from zg_merge_map);

delete from public.retention_flashcard_card_state
where check_id in (select old_id from zg_merge_map);

-- 2b. Lernkarten der Checks 03 .. 05 zurücksetzen (Sammlungen neu erzeugt) -------------------

create temporary table zg_reset (check_id text primary key);
insert into zg_reset values
    ('stochastik__zufallsgroessen__03'),
    ('stochastik__zufallsgroessen__04'),
    ('stochastik__zufallsgroessen__05');

delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select check_id from zg_reset)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select check_id from zg_reset)
  );

delete from public.session_flashcard_round_cards
where check_id in (select check_id from zg_reset);

delete from public.retention_flashcard_round_cards
where check_id in (select check_id from zg_reset);

delete from public.session_flashcard_card_state
where check_id in (select check_id from zg_reset);

delete from public.retention_flashcard_card_state
where check_id in (select check_id from zg_reset);

drop table zg_reset;

-- 3. Quellzeilen auf tmp-IDs ------------------------------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from zg_merge_map m
where t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from zg_merge_map m
where t.check_id = m.old_id;

update public.user_retention_check_exclusions t
set check_id = m.tmp_id
from zg_merge_map m
where t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from zg_merge_map m
where t.check_id = m.old_id;

-- 4. Zusammenführen ---------------------------------------------------------------------------

-- Mitgliedschaft
insert into public.session_check_state (session_id, check_id)
select distinct t.session_id, m.new_id
from public.session_check_state t
join zg_merge_map m on m.tmp_id = t.check_id
on conflict (session_id, check_id) do nothing;

-- Session-Ausschlüsse
insert into public.session_check_exclusions (session_id, check_id)
select distinct e.session_id, m.new_id
from public.session_check_exclusions e
join zg_merge_map m on m.tmp_id = e.check_id
where not exists (
    select 1
    from public.session_check_state s
    join zg_merge_map m2 on m2.tmp_id = s.check_id
    where s.session_id = e.session_id
      and m2.new_id = m.new_id
)
on conflict (session_id, check_id) do nothing;

-- Retention-Ausschlüsse: nur wenn alle Quell-Checks ausgeschlossen waren
insert into public.user_retention_check_exclusions (user_id, lernbereich_slug, check_id)
select e.user_id, e.lernbereich_slug, m.new_id
from public.user_retention_check_exclusions e
join zg_merge_map m on m.tmp_id = e.check_id
group by e.user_id, e.lernbereich_slug, m.new_id
having count(distinct e.check_id) = (
    select count(*) from zg_merge_map m2 where m2.new_id = m.new_id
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
join zg_merge_map m on m.tmp_id = c.check_id
group by c.session_id, m.new_id, c.activity_type
on conflict (session_id, activity_key) do nothing;

-- 5. tmp-Zeilen entfernen ---------------------------------------------------------------------

delete from public.session_check_state
where check_id in (select tmp_id from zg_merge_map);

delete from public.session_check_exclusions
where check_id in (select tmp_id from zg_merge_map);

delete from public.user_retention_check_exclusions
where check_id in (select tmp_id from zg_merge_map);

delete from public.session_activity_completions
where check_id in (select tmp_id from zg_merge_map);

-- 6. Geteilte Sessions ------------------------------------------------------------------------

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
                left join zg_merge_map m on m.old_id = c.value
            ) as mapped
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from zg_merge_map)
  );

drop table zg_merge_map;
