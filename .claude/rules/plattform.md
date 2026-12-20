---
paths:
  - "supabase/**"
  - "assets/js/platform/**"
  - "assets/js/state/**"
---

# Plattform: Supabase, Auswahl, Quoten

Stand: Die Benutzerverwaltung ist vorläufig abgeschlossen und in Betrieb. Spezifikationen in `docs/plattform/`:

- `quoten.md`: Quoten und Modulabschluss
- `datenbank.md`: Tabellen, RPCs, Sicherheitsmodell, Schreibflüsse
- Begriffe: `docs/glossary.md`; Betrieb, CLI und Deploy: `supabase/README.md`

## Grundsätze

- Das Repo bleibt Source of Truth für Lernbereiche, Checks, Modulinhalte und Aufgabenpools; die Datenbank speichert nur Identität, persönlichen Lernzustand und nutzerbezogene Ereignisse.
- Die Lern-Session ist nur die Check-Auswahl von Meine Checks (Name, Zieltermin, Lernbereiche, Ausschlüsse); Feed, Session-Fortschritt und Dashboard sind abgebaut (2026-12-21).
- Identität, Event-Log und abgeleitete Read-Models getrennt halten.
- Sicherheit: Row Level Security, Schreibzugriffe über RPCs mit Besitzprüfung, minimale Rechte.
- Änderungen am Datenmodell immer als neue Migration in `supabase/migrations/`; bestehende Migrationen nicht nachträglich ändern (Ablauf vor `db push`: `supabase/README.md`).

## Arbeitsmodus

- Vorschläge an konkreten Use-Cases festmachen; höchstens wenige Varianten mit belastbaren Trade-offs.
- Schreibfälle, Lesefälle, Berechtigungen und Löschpfade klären, bevor Tabellen oder RPCs entstehen.
- Fehlende Annahmen offen benennen statt stillschweigend ergänzen.
