---
paths:
  - "supabase/**"
  - "assets/js/platform/**"
  - "assets/js/state/**"
---

# Plattform: Supabase, Session, Feed, Quoten

Stand: Die Benutzerverwaltung ist vorläufig abgeschlossen und in Betrieb. Spezifikationen in `docs/plattform/`:

- `feed.md`: Session-Fortschritt, Empfehlung, Tagesziel (normativ)
- `quoten.md`: Quoten und Abschluss-Popup
- `benutzerverwaltung-mvp.md`: Tabellen, RPCs, Sicherheitsmodell (enthält auch Historie)
- Begriffe: `docs/glossary.md`; Betrieb, CLI und Deploy: `supabase/README.md`

## Grundsätze

- Das Repo bleibt Source of Truth für Lernbereiche, Checks, Modulinhalte und Aufgabenpools; die Datenbank speichert nur Identität, persönlichen Lernzustand und nutzerbezogene Ereignisse.
- Fortschritt ist ein Fakt (`session_activity_completions`), der Feed nur eine zustandslose Empfehlung.
- Identität, Event-Log und abgeleitete Read-Models getrennt halten.
- Sicherheit: Row Level Security, Schreibzugriffe über RPCs mit Besitzprüfung, minimale Rechte.
- Änderungen am Datenmodell immer als neue Migration in `supabase/migrations/`; bestehende Migrationen nicht nachträglich ändern (Ablauf vor `db push`: `supabase/README.md`).

## Arbeitsmodus

- Vorschläge an konkreten Use-Cases festmachen; höchstens wenige Varianten mit belastbaren Trade-offs.
- Schreibfälle, Lesefälle, Berechtigungen und Löschpfade klären, bevor Tabellen oder RPCs entstehen.
- Fehlende Annahmen offen benennen statt stillschweigend ergänzen.
