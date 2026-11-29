---
paths:
  - "klausuren/**"
---

# Klausuren

`klausuren/` ist ein eigenes privates Repo (im Hauptrepo gitignored). Deshalb stehen die Regeln für Claude hier und nicht im Ordner selbst.

Aus `klausuren/<slug>/config.yml` entsteht eine eigenständige Klausur im Stil und auf dem Niveau der Abitur-Musterprüfungen. Ablauf: Skill `/prompt-klausur-erstellen`.

Vor der Arbeit lesen:

- `.claude/skills/systemprompt-klausur/SKILL.md`: alle Regeln inkl. Gewichtung der Quellen (maßgeblich)
- `klausuren/templates/template.md`: Zielformat
- `klausuren/README.md`: `config.yml`-Schema, Diagramm-Konvention
