# Datenbank und Benutzerverwaltung (Supabase)

Ist-Stand der persistenten Plattform: welche Tabelle und welche RPC wofür da ist und welche Regeln gelten. Spalten und Funktionssignaturen stehen verbindlich in `supabase/migrations/` (die neueste Definition gilt). Betrieb, CLI und Deploy: `supabase/README.md`. Quoten: `quoten.md`. Begriffe: `docs/glossary.md`.

## Grundsätze

- **Source of Truth:** Das Repo hält Lernbereiche, Checks, Modultexte und Aufgabenpools. Die Datenbank speichert nur Identität, Profil, Lern-Sessions, persönliche Zustände und Ereignisse, keine Kopien von Repo-Inhalten. Bezüge auf Inhalte laufen über stabile Schlüssel (`lernbereich_slug`, `check_id`).
- **Logs und Read-Models getrennt:** Ereignisse (`user_activity_events`, `user_xp_awards`, `format_runs`) sind Append-only-Logs. Quoten, XP-Stand und Aktivitätsübersicht werden daraus berechnet, nicht gespeichert.
- **Begriffe nicht vermischen:** Auth-Session (Login von Supabase) ≠ Lern-Session (Check-Auswahl in Meine Checks).
- **Systemwerte** (Quoten-, XP-Parameter, KI-Limits) stehen mit Kurzbeschreibung in `system_settings` und werden serverseitig gelesen (`get_system_setting_integer/numeric`).

## Sicherheit

- Alle Browserzugriffe über Supabase mit Row Level Security: Nutzer lesen nur eigene Zeilen (Session-Tabellen über `learning_sessions.user_id`).
- Geschrieben wird ausschließlich über RPCs mit Besitzprüfung, nicht per Tabellen-CRUD aus dem Browser.
- Rollen (`profiles.role`: `user`, `admin`) sind nicht vom Nutzer editierbar; Admin-Rechte nie aus Client-Metadaten ableiten.
- KI-Endpunkte (`supabase/functions/recall-evaluate`, `feynman-evaluate`, `karte-hoeren`) sind an einen angemeldeten Nutzer gebunden und über ein Tageslimit pro Nutzer begrenzt (`user_ai_request_counters`, `consume_ai_rate_limit`).
- Konto löschen entfernt `auth.users`; alle abhängigen Daten folgen per `on delete cascade`.

## Tabellen

| Tabelle | Zweck und Regeln |
|---|---|
| `auth.users` | Login-Identität, gepflegt von Supabase Auth |
| `profiles` | Anzeigename und Rolle; Zeile entsteht per Trigger `on_auth_user_created` (`handle_new_user`) |
| `learning_sessions` | Auswahl in Meine Checks (Name, Status `active`/`completed`/`aborted`, optionaler Zieltermin `target_date`); höchstens eine aktive pro Nutzer (partieller Unique Index); beendete bleiben erhalten |
| `session_lernbereiche` | Lernbereiche einer Session; die Reihenfolge kommt aus dem Repo |
| `session_check_exclusions` | abgewählte Checks einer Session; zur Auswahl gehören alle Checks der Lernbereiche ohne diese. Bei Umnummerierung von Checks mit umschlüsseln |
| `user_activity_events` | Append-only-Log je abgeschlossenem Durchgang (`training` je Aufgabe, `test`, `recall`, `feynman`, `warmup`) mit Rohdaten in `details`; Grundlage für Quoten, Aktivitätsübersicht (Streak), Wiederholungsplan und XP-Altbestand |
| `user_xp_awards` | unveränderliche XP-Vergaben je richtiger Teilantwort (Training je Feld, Test je Frage, Warm-Up je Schritt) bzw. je KI-Auswertung (Recall, Feynman) |
| `user_ai_request_counters` | KI-Anfragen je Nutzer und Tag |
| `user_check_notes` | eigene Notiz je Nutzer und Check (Text, höchstens 20 000 Zeichen, `updated_at`); Werkzeug „Notizen“. Lesen per RLS, Schreiben nur über `save_check_note`. Bei Umnummerierung von Checks mit umschlüsseln |
| `format_runs` | Ergebnisse von Spielen und (später) Formaten, nur angehängt: eine Zeile je abgeschlossenem Planspiel-Kapitel bzw. beendeter Arcade-Partie (`format_key` wie `planspiel:bude`, `unit_key` = Kapitel, `check_ids` = gefragte Checks, `result` als JSON, `id` vom Client). Kein Einfluss auf Quoten oder XP; Stände berechnet der Client. Lesen per RLS, Schreiben nur über `record_format_runs`. Bei Umnummerierung von Checks `check_ids` mit umschlüsseln. Regeln: `spiele.md`, „Speicherung: Browser und Konto“ |
| `system_settings` | zentrale Systemwerte mit Kurzbeschreibung (`proficiency.*`, `xp.*`, `*.daily_request_limit` …) |

## RPCs für angemeldete Nutzer

| Bereich | RPCs |
|---|---|
| Konto | `update_own_profile`, `delete_current_user_account` |
| Notizen | `save_check_note` (speichert, leerer Text löscht; ältere Fassung überschreibt keine neuere) |
| Spiele und Formate | `record_format_runs` (hängt eigene Ergebnisse an; vorhandene `id` und ungültige Einträge werden übergangen) |
| Session | `save_active_learning_session(p_name, p_target_date, p_lernbereiche, p_excluded_check_ids)` |
| Aktivität | `record_user_activity` (alle Module), `award_xp` |
| Auswertung | `get_user_activity_overview`, `get_user_activity_review_schedule`, `get_user_check_proficiency`, `get_user_test_proficiency`, `get_user_warmup_proficiency`, `get_user_recall_proficiency`, `get_user_feynman_proficiency`, `get_user_xp_summary` |
| KI-Limit | `consume_ai_rate_limit`, `get_ai_rate_limit_status` |
| Systemwerte | `get_system_setting_integer`, `get_system_setting_numeric` |

Interne Hilfsfunktionen ohne Nutzer-Freigabe, u. a.: `_compute_*_score` (Scores je Aktivität), `_xp_level_*` (Stufen).

## Schreibflüsse

- **Anmeldung:** E-Mail und Passwort oder OAuth (Google, Apple) über Supabase Auth auf `konto.html`; dort auch Passwortänderung und Recovery. Mindestalter und Kenntnisnahme der Datenschutzerklärung stehen mit Zeitpunkt in den Nutzerdaten von Supabase Auth (`consent_min_age_16`, `consent_privacy_accepted_at`): bei E-Mail direkt mit der Registrierung, bei OAuth nach der Rückkehr und nur für gerade angelegte Konten (`saveConsent` in `konto.js`). Die E-Mail-Bestätigung ist im gehosteten Projekt derzeit deaktiviert. Provider-Secrets, Redirect-URLs und SMTP liegen im Supabase-Dashboard.
- **Auswahl speichern:** Meine Checks übergibt Name, Zieltermin, Lernbereiche und die abgewählten `check_id`s an `save_active_learning_session`. Die RPC legt die aktive Session an oder ersetzt ihre Auswahl atomar. Eine leere Auswahl beendet die Session als `aborted`.
- **Aktivität abschließen:** Das Modul ruft `record_user_activity` auf; das schreibt das Ereignis.
- **XP:** `award_xp` sofort je richtiger Teilantwort bzw. KI-Auswertung.
- **Notizen:** `assets/js/modules/ui/notes-store.js` speichert jede Notiz im Browser und mit Konto über `save_check_note`. Beim Öffnen werden Browser- und Konto-Fassung verglichen, die neuere gewinnt (auch ein geleerter Stand). Ohne Konto bleiben Notizen im Browser.
- **Spielergebnisse:** `assets/js/spielstand.js` hält jedes Ergebnis im Browser und sendet es mit Konto über `record_format_runs`. Beim Laden eines Spiels wird Offenes nachgereicht und der Stand des Formats aus dem Konto geholt; beim Anmelden gehen Gast-Ergebnisse ins Konto über, beim Abmelden wird die Kopie im Browser gelöscht. Die Spielseiten haben keinen Jekyll-Kopf und lesen die Supabase-Werte aus `assets/js/platform/supabase-config.json`.
