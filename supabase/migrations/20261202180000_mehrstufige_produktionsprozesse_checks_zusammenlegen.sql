-- Lernbereich Mehrstufige Produktionsprozesse: 8 Checks -> 6 Checks.
--   alt 01 Diagramm ↔ Matrizen, alt 02 Einträge interpretieren   -> neu 01 (zusammengelegt)
--   alt 03 Dritte Matrix berechnen                                -> neu 02 (Inhalt unverändert)
--   alt 04 Input-Bestimmung, alt 05 Output-Bestimmung              -> neu 03 (zusammengelegt, plus Lager/Verhältnis)
--   alt 06 Kennzahlen                                             -> neu 04 (eine Rückwärtsfrage angehängt)
--   alt 07 Lagerräumung optimieren                                -> neu 05 (zulässiger Bereich als erste Frage)
--   alt 08 Lagerräumung Parameter                                 -> neu 06 (auf drei Fragen gekürzt)
--
-- Behandlung der Nutzerdaten:
--   * Zusammengelegte Checks (alt 01, 02, 04, 05) wie 20261126140000_binomialverteilung_checks_zusammenlegen.sql:
--       - Historie (user_activity_events, learning_activity_attempts, user_xp_awards) bekommt eindeutige
--         Alt-IDs nach Sammlung (lineare-algebra__mehrstufige-produktionsprozesse__alt-<sammlung>).
--         XP-Summen bleiben gleich, alte Quoten werden nicht den neuen Checks zugeordnet.
--       - Lernkarten werden zurückgesetzt (Sammlungen geändert).
--   * Verschobene Checks (alt 03, 06, 07, 08) wie 20261127120000_rentenrechnung_check_03_streichen.sql:
--       - Historie und XP werden 1:1 auf die neue ID umgeschlüsselt.
--       - Lernkarten: alt 03 und alt 06 werden umgeschlüsselt (Fragen gleich bzw. nur angehängt);
--         alt 07 und alt 08 werden zurückgesetzt (Fragen verschoben bzw. gekürzt).
--   * Für alle Checks:
--       - Mitgliedschaft: Ein neuer Check gehört zur Session, wenn mindestens ein Quell-Check dazugehörte.
--       - Session-Abschlüsse: je Session, neuem Check und Aktivitätstyp der früheste Abschluss eines Quell-Checks.
--       - Session-Ausschluss bleibt, wenn die Session den neuen Check über keinen Quell-Check enthält, aber
--         mindestens einen Quell-Check ausgeschlossen hatte. Retention-Ausschluss bleibt, wenn alle Quell-Checks
--         ausgeschlossen waren.
--       - Notizen: Texte der Quell-Checks werden in Nummernfolge aneinandergehängt, neuester Zeitstempel.
--       - Geteilte Sessions werden auf die neuen IDs umgestellt.
--   * Aktive Lernkarten-Runden mit zurückgesetzten Karten werden verworfen und beim nächsten Aufruf neu erzeugt.
--
-- Weil neue IDs (01 .. 06) mit alten IDs zusammenfallen, laufen alle Tabellen mit Eindeutigkeit auf check_id
-- über eindeutige tmp-IDs (alt -> tmp -> neu).

create temporary table mpp_check_map (
    old_id text primary key,
    new_id text not null,
    tmp_id text not null,
    alt_id text not null,
    historie_behalten boolean not null,
    karten_behalten boolean not null
);

insert into mpp_check_map (old_id, new_id, tmp_id, alt_id, historie_behalten, karten_behalten)
select
    'lineare-algebra__mehrstufige-produktionsprozesse__' || lpad(v.old_n::text, 2, '0'),
    'lineare-algebra__mehrstufige-produktionsprozesse__' || lpad(v.new_n::text, 2, '0'),
    'lineare-algebra__mehrstufige-produktionsprozesse__src' || lpad(v.old_n::text, 2, '0'),
    'lineare-algebra__mehrstufige-produktionsprozesse__alt-' || v.sammlung,
    v.historie_behalten,
    v.karten_behalten
from (values
    (1, 1, 'verflechtungsdiagramm-matrizen',  false, false),
    (2, 1, 'matrizenelemente-interpretation', false, false),
    (3, 2, 'bestimmung-produktionsmatrizen',  true,  true),
    (4, 3, 'bestimmung-input',                false, false),
    (5, 3, 'bestimmung-output',               false, false),
    (6, 4, 'ekg-kennzahlen',                  true,  true),
    (7, 5, 'lagerraeumung-optimierung',       true,  false),
    (8, 6, 'lagerraeumung-parameter',         true,  false)
) as v(old_n, new_n, sammlung, historie_behalten, karten_behalten);

-- 1. Historie ---------------------------------------------------------------------------------
-- Keine Eindeutigkeit auf check_id, daher einstufig.

update public.user_activity_events t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from mpp_check_map m
where t.check_id = m.old_id;

update public.learning_activity_attempts t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from mpp_check_map m
where t.check_id = m.old_id;

update public.user_xp_awards t
set check_id = case when m.historie_behalten then m.new_id else m.alt_id end
from mpp_check_map m
where t.check_id = m.old_id;

-- 2. Lernkarten zurücksetzen (zusammengelegte und geänderte Checks) ----------------------------

delete from public.session_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.session_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from mpp_check_map where not karten_behalten)
  );

delete from public.retention_flashcard_rounds r
where r.status = 'active'
  and exists (
      select 1
      from public.retention_flashcard_round_cards rc
      where rc.round_id = r.id
        and rc.check_id in (select old_id from mpp_check_map where not karten_behalten)
  );

delete from public.session_flashcard_round_cards
where check_id in (select old_id from mpp_check_map where not karten_behalten);

delete from public.retention_flashcard_round_cards
where check_id in (select old_id from mpp_check_map where not karten_behalten);

delete from public.session_flashcard_card_state
where check_id in (select old_id from mpp_check_map where not karten_behalten);

delete from public.retention_flashcard_card_state
where check_id in (select old_id from mpp_check_map where not karten_behalten);

-- 3. Alle Quellzeilen auf tmp-IDs ---------------------------------------------------------------

update public.session_check_state t
set check_id = m.tmp_id
from mpp_check_map m
where t.check_id = m.old_id;

update public.session_check_exclusions t
set check_id = m.tmp_id
from mpp_check_map m
where t.check_id = m.old_id;

update public.user_retention_check_exclusions t
set check_id = m.tmp_id
from mpp_check_map m
where t.check_id = m.old_id;

update public.session_activity_completions t
set check_id = m.tmp_id,
    activity_key = replace(t.activity_key, m.old_id, m.tmp_id)
from mpp_check_map m
where t.check_id = m.old_id;

update public.user_check_notes t
set check_id = m.tmp_id
from mpp_check_map m
where t.check_id = m.old_id;

update public.session_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mpp_check_map m
where m.karten_behalten and t.check_id = m.old_id;

update public.retention_flashcard_card_state t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mpp_check_map m
where m.karten_behalten and t.check_id = m.old_id;

update public.session_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mpp_check_map m
where m.karten_behalten and t.check_id = m.old_id;

update public.retention_flashcard_round_cards t
set check_id = m.tmp_id,
    card_id = replace(t.card_id, m.old_id, m.tmp_id)
from mpp_check_map m
where m.karten_behalten and t.check_id = m.old_id;

-- 4. Zusammenführen auf neue IDs ----------------------------------------------------------------

-- Mitgliedschaft
insert into public.session_check_state (session_id, check_id)
select distinct t.session_id, m.new_id
from public.session_check_state t
join mpp_check_map m on m.tmp_id = t.check_id
on conflict (session_id, check_id) do nothing;

-- Session-Ausschlüsse
insert into public.session_check_exclusions (session_id, check_id)
select distinct e.session_id, m.new_id
from public.session_check_exclusions e
join mpp_check_map m on m.tmp_id = e.check_id
where not exists (
    select 1
    from public.session_check_state s
    join mpp_check_map m2 on m2.tmp_id = s.check_id
    where s.session_id = e.session_id
      and m2.new_id = m.new_id
)
on conflict (session_id, check_id) do nothing;

-- Retention-Ausschlüsse: nur wenn alle Quell-Checks ausgeschlossen waren
insert into public.user_retention_check_exclusions (user_id, lernbereich_slug, check_id)
select e.user_id, e.lernbereich_slug, m.new_id
from public.user_retention_check_exclusions e
join mpp_check_map m on m.tmp_id = e.check_id
group by e.user_id, e.lernbereich_slug, m.new_id
having count(distinct e.check_id) = (
    select count(*) from mpp_check_map m2 where m2.new_id = m.new_id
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
join mpp_check_map m on m.tmp_id = c.check_id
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
join mpp_check_map m on m.tmp_id = n.check_id
group by n.user_id, m.new_id
on conflict (user_id, check_id) do nothing;

-- Lernkarten der unverändert verschobenen Checks (1:1, keine Kollision)
update public.session_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mpp_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_card_state t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mpp_check_map m
where t.check_id = m.tmp_id;

update public.session_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mpp_check_map m
where t.check_id = m.tmp_id;

update public.retention_flashcard_round_cards t
set check_id = m.new_id,
    card_id = replace(t.card_id, m.tmp_id, m.new_id)
from mpp_check_map m
where t.check_id = m.tmp_id;

-- 5. tmp-Zeilen entfernen -----------------------------------------------------------------------

delete from public.session_check_state
where check_id in (select tmp_id from mpp_check_map);

delete from public.session_check_exclusions
where check_id in (select tmp_id from mpp_check_map);

delete from public.user_retention_check_exclusions
where check_id in (select tmp_id from mpp_check_map);

delete from public.session_activity_completions
where check_id in (select tmp_id from mpp_check_map);

delete from public.user_check_notes
where check_id in (select tmp_id from mpp_check_map);

-- 6. Geteilte Sessions --------------------------------------------------------------------------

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
                left join mpp_check_map m on m.old_id = c.value
            ) as mapped
        ),
        '[]'::jsonb
    )
)
where jsonb_typeof(s.config_json -> 'check_ids') = 'array'
  and exists (
      select 1
      from jsonb_array_elements_text(s.config_json -> 'check_ids') as c(value)
      where c.value in (select old_id from mpp_check_map)
  );

drop table mpp_check_map;
