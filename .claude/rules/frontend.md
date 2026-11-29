---
paths:
  - "assets/**"
  - "_includes/**"
  - "_layouts/**"
  - "aufgaben/runtime/**"
---

# Frontend und UX

Ziel: klare, robuste, mobil nutzbare Lernoberfläche, konsistent mit dem bestehenden Design.

## Prioritäten

1. Verständliche und robuste Bedienung
2. Modernes und motivierendes Design
3. Mobile Nutzbarkeit und Lesbarkeit
4. Technisch schlanke Implementierung
5. Konsistenz mit bestehendem Design

## Arbeitsmodus

- Bestehende Komponenten bevorzugen, keine unnötigen Neubausteine.
- Kleine, überprüfbare UI-Änderungen mit klarem Nutzen; keine visuelle Änderung ohne funktionale oder didaktische Begründung.
- Sonderregeln und Ad-hoc-Overrides vermeiden; zuerst zentral über Tokens, gemeinsame Komponenten oder bestehende Abstraktionen lösen.
- Root-Variablen und definierte Systemfarben verwenden; zusätzliche Farbtöne nur aus bestehenden ableiten (`color-mix`, `linear-gradient`).
- Änderungen an Strukturklassen auf Desktop und Mobil prüfen.

## Module

- In der UI heißt es „Warm-Up“, der technische `module_key` ist `warmup`.
- `skript` und `start` sind gleich gestaltet (Seiten direkt aus Markdown).
- `training`, `recall`, `feynman` und `video` erzeugen ihren Inhalt per JavaScript, eine Karte pro Check (`cards.css`); Training-Karten sind breiter.
- `warmup` und `flashcards` zeigen jeweils nur eine aktive Karte.
- `kompetenzliste` zeigt pro Check eine kompakte Karte in einer Liste.
- `warmup`, `kompetenzliste` und `flashcards` nutzen ebenfalls das Card-Design (`check-card`) mit modulspezifischen Anpassungen. Module arbeiten mit Modul-Systemfarben.
- Check-Anker im Skript blenden Tipps, Beispiel und eine Aufgabe ein. Skript-Widgets: `docs/widgets.md`. Taschenrechner: `docs/rechner-architektur.md`.
- Warm-Up-Abspieler und Video-Modul: Technik und Cache-Regeln in `_data/warmup/README.md` bzw. `videos/README.md`.

## Cache

Nach Änderungen an einem JS-Modul den `?v=` des Imports in `assets/js/app.js` und den von `app.js` in `_layouts/module.html` erhöhen; nach CSS-Änderungen an `page_css` die `?v=` der betroffenen Modulseiten.

## Aufräumen

- Vor neuen Styles prüfen, ob bestehende Card- und Header-Klassen (`check-card*`) reichen.
- Ungenutzte Klassen und Legacy-Selektoren gezielt abbauen: erst Markup angleichen, dann alte Selektoren entfernen.
- Bei Vereinheitlichung die didaktische Funktion erhalten (Fokus, Progression, Selbstcheck-Feedback).
