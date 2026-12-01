# Datenbank und Benutzerverwaltung (Supabase)

Ist-Stand der persistenten Plattform: welche Tabelle und welche RPC wofür da ist und welche Regeln gelten. Spalten und Funktionssignaturen stehen verbindlich in `supabase/migrations/` (die neueste Definition gilt). Betrieb, CLI und Deploy: `supabase/README.md`. Feed-Logik: `feed.md`. Quoten: `quoten.md`. Begriffe: `docs/glossary.md`.

## Grundsätze

- **Source of Truth:** Das Repo hält Lernbereiche, Checks, Modultexte und Aufgabenpools. Die Datenbank speichert nur Identität, Profil, Lern-Sessions, persönliche Zustände und Ereignisse, keine Kopien von Repo-Inhalten. Bezüge auf Inhalte laufen über stabile Schlüssel (`lernbereich_slug`, `check_id`).
- **Fakten, Logs, Read-Models getrennt:** Gutschriften (`session_activity_completions`) und Ereignisse (`user_activity_events`, `user_xp_awards`) sind Fakten bzw. Append-only-Logs. Quoten, XP-Stand, Feed-Empfehlung und Aktivitätsübersicht werden daraus berechnet, nicht gespeichert.
- **Begriffe nicht vermischen:** Auth-Session (Login von Supabase) ≠ Lern-Session (fachlicher Plan); Versuch ≠ Abschluss; Feed = Empfehlung, kein Zustand.
- **Systemwerte** (Abstände, Quoten-, XP-Parameter) stehen mit Kurzbeschreibung in `system_settings` und werden serverseitig gelesen (`get_system_setting_integer/numeric`).

## Sicherheit

- Alle Browserzugriffe über Supabase mit Row Level Security: Nutzer lesen nur eigene Zeilen (Session-Tabellen über `learning_sessions.user_id`).
- Geschrieben wird ausschließlich über RPCs mit Besitzprüfung, nicht per Tabellen-CRUD aus dem Browser.
- Rollen (`profiles.role`: `user`, `admin`) sind nicht vom Nutzer editierbar; Admin-Rechte nie aus Client-Metadaten ableiten.
- KI-Endpunkte (`supabase/functions/recall-evaluate`, `feynman-evaluate`) sind an einen angemeldeten Nutzer gebunden und über ein Tageslimit pro Nutzer begrenzt (`user_ai_request_counters`, `consume_ai_rate_limit`).
- Konto löschen entfernt `auth.users`; alle abhängigen Daten folgen per `on delete cascade`.

## Tabellen

| Tabelle | Zweck und Regeln |
|---|---|
| `auth.users` | Login-Identität, gepflegt von Supabase Auth |
| `profiles` | Anzeigename und Rolle; Zeile entsteht per Trigger `on_auth_user_created` (`handle_new_user`) |
| `learning_sessions` | Lern-Session eines Nutzers (Name, Status `active`/`completed`/`aborted`, Zieltermin `target_date` mit `target_source`); höchstens eine aktive pro Nutzer (partieller Unique Index); beendete bleiben erhalten |
| `session_lernbereiche` | Lernbereiche einer Session mit Repo-Snapshot der Reihenfolge (`sort_index`, `gebiet`, `gebiet_order` aus `lernbereiche.yml`/`gebiete.yml`); steuert die Reihenfolge neuen Stoffs im Feed |
| `session_check_exclusions` | abgewählte Checks einer Session |
| `session_check_state` | Mitgliedschaft: welche Checks zur Session gehören; wird von `save_active_learning_session` synchronisiert |
| `session_activity_completions` | genau eine Gutschrift je Session-Aktivität (`activity_key`); einzige Quelle des Session-Fortschritts; nur über `credit_session_activity` geschrieben (idempotent) |
| `shared_sessions` | per Link geteilte Session-Konfigurationen; Zugriff nur über RPCs, kein Listing |
| `user_activity_events` | Append-only-Log je abgeschlossenem Durchgang (`training` je Aufgabe, `test`, `recall`, `feynman`, `warmup`, `flashcards`) mit Rohdaten in `details`; Grundlage für Quoten, Aktivitätsübersicht, Wiederholungsplan und XP-Altbestand |
| `user_xp_awards` | unveränderliche XP-Vergaben je richtiger Teilantwort (Training je Feld, Test je Frage, Warm-Up je Schritt) bzw. je KI-Auswertung (Recall, Feynman); Flashcards geben keine XP |
| `learning_activity_attempts` | frühere Recall-/Feynman-Entscheidungen (`can_do`/`repeat`); nur noch Historie, wird nicht mehr geschrieben |
| `user_feed_activity_counters` | Zähler neuer Gutschriften und Retention-Runden je Nutzer; Referenz für Retention-Abstände |
| `user_retention_scopes` | Retention-Umfang je Lernbereich (`active`, `paused`, `opted_out`); entsteht, wenn ein Lernbereich in der Session vollständig erledigt ist |
| `user_retention_check_exclusions` | abgewählte Checks im Retention-Umfang |
| `retention_flashcard_card_state`, `retention_flashcard_rounds`, `retention_flashcard_round_cards` | Flashcard-Wiederholung über die Session hinaus: Kartenfälligkeit, Durchgänge, Kartenliste je Durchgang |
| `session_flashcard_*` | frühere session-gebundene Flashcard-Zustände; nur noch Historie, keine Schreibpfade |
| `user_ai_request_counters` | KI-Anfragen je Nutzer und Tag |
| `user_check_notes` | eigene Notiz je Nutzer und Check (Text, höchstens 20 000 Zeichen, `updated_at`); Werkzeug „Notizen“. Lesen per RLS, Schreiben nur über `save_check_note`. Bei Umnummerierung von Checks mit umschlüsseln |
| `system_settings` | zentrale Systemwerte mit Kurzbeschreibung (`feed.*`, `proficiency.*`, `xp.*` …) |

## RPCs für angemeldete Nutzer

| Bereich | RPCs |
|---|---|
| Konto | `update_own_profile`, `delete_current_user_account` |
| Notizen | `save_check_note` (speichert, leerer Text löscht; ältere Fassung überschreibt keine neuere) |
| Session | `save_active_learning_session`, `delete_active_learning_session`, `finish_learning_session`, `create_shared_session`, `get_shared_session` |
| Aktivität | `record_user_activity` (alle Module), `complete_session_start` (Start eines Lernbereichs), `award_xp` |
| Feed | `get_feed_recommendation`, `feed_attention_summary`, `get_current_feed_activity_completion_count`, `bump_feed_activity_completion_count` |
| Auswertung | `get_user_activity_overview`, `get_user_activity_review_schedule`, `get_user_check_proficiency`, `get_user_test_proficiency`, `get_user_recall_proficiency`, `get_user_feynman_proficiency`, `get_user_xp_summary` |
| Retention | `manage_retention_scopes`, `set_retention_scope_status`, `delete_all_retention_data`, `get_or_create_retention_flashcard_round` (`_with_options`), `record_retention_flashcard_review`, `resolve_retention_flashcard_round` |
| KI-Limit | `consume_ai_rate_limit`, `get_ai_rate_limit_status` |
| Systemwerte | `get_system_setting_integer`, `get_system_setting_numeric` |

Interne Hilfsfunktionen ohne Nutzer-Freigabe, u. a.: `credit_session_activity` (Gutschrift), `session_activity_items` (offene Aktivitäten einer Session), `session_feed_recommendations` (Kandidaten der Empfehlung), `handle_session_lernbereich_completion` (startet Retention), `_compute_*_score` (Scores je Aktivität), `_xp_level_*` (Stufen).

## Schreibflüsse

- **Anmeldung:** E-Mail und Passwort oder OAuth (Google, Apple) über Supabase Auth auf `konto.html`; dort auch Passwortänderung und Recovery. Die E-Mail-Bestätigung ist im gehosteten Projekt derzeit deaktiviert. Provider-Secrets, Redirect-URLs und SMTP liegen im Supabase-Dashboard.
- **Session speichern:** Das Frontend löst die enthaltenen `check_id`s aus `checks.json` auf und übergibt sie an `save_active_learning_session`. Die RPC legt die aktive Session an oder ersetzt ihre Auswahl atomar. Eine leere Auswahl beendet die Session als `aborted`.
- **Aktivität abschließen:** Das Modul ruft `record_user_activity` auf (Start: `complete_session_start`). Das schreibt das Ereignis und, falls die Aktivität zur aktiven Session gehört, die Gutschrift. Ist danach ein Lernbereich vollständig, startet seine Flashcard-Retention.
- **XP:** `award_xp` sofort je richtiger Teilantwort bzw. KI-Auswertung.
- **Notizen:** `assets/js/modules/ui/notes-store.js` speichert jede Notiz im Browser und mit Konto über `save_check_note`. Beim Öffnen werden Browser- und Konto-Fassung verglichen, die neuere gewinnt (auch ein geleerter Stand). Ohne Konto bleiben Notizen im Browser.

## Offene Fragen

- Wird `warmup` eine Session-Aktivität (Feed-Kette)? Teil der Grundsatzfrage zur Feed-Architektur, Konzept in `lernformate.md`.
