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
- `skript` ist eine Seite direkt aus Markdown.
- Die Übersicht eines Lernbereichs (`module_key: uebersicht`, Ordner-URL) ist eine Navigationsseite, kein Modul: statisch per Liquid (`_includes/module/uebersicht-content.html`, `uebersicht.css`), Checks als Zeilen, Module in festen Spalten mit Icons, Quoten für Angemeldete per JS in reservierter Zeile. Der Modul-Umschalter der Kopfleiste steht auch hier (aktueller Eintrag „Übersicht“); die Modulseiten führen über „Übersicht“ im Umschalter zurück.
- `training`, `test`, `recall`, `feynman`, `video` und `warmup` erzeugen ihren Inhalt per JavaScript, eine Karte pro Check (`cards.css`). Sie zeigen einen Check zur Zeit in fester Bühne, gewechselt wird über die Reiterleiste (`ui/check-stage.js`, auch `#check-N`); kein Scrollen durch alle Checks. Navigation innerhalb einer Karte (Warm-Up) ist Fußzeile der Karte.
- Kartenmaß systemweit einheitlich (Bibliothek und Lernformate): Seitenbreite `w-work`, eine Kartenhöhe, Scrollen nur in der Karte. Unterschiede im Inhalt regelt das Modul innerhalb der Karte (z. B. größere Schrift im Test, Video mittig). Ausnahme: Skript (Lesetext in natürlicher Länge).
- `warmup` nutzt ebenfalls das Card-Design (`check-card`) mit modulspezifischen Anpassungen. Die Lernmodule (Training, Warm-Up, Test, Recall, Feynman) haben keine Modulfarbe mehr: flache Karte, neutraler Akzent; Knöpfe über den Baustein `.knopf` (`knopf.css`: normal, `--haupt`, `--still`), Aktionen im Kartenfuß `.check-card__fuss`.
- Check-Anker im Skript blenden das Beispiel des Checks ein (keine Tipps, keine Aufgabe).
- Karten haben kein ⋮-Menü. Werkzeuge (Tipps, Beispiel, KI-Hilfe, Notizen, Rechner, Blatt, Stift, Vollbild) stehen in der Werkzeugleiste rechts (`ui/tool-panel.js`, Freigabe je Modul, siehe `docs/rechner-architektur.md`); die Aufgabenwahl ist das Abzeichen „#n“ im Kartenkopf (`createCardTaskChooser`). Nichts in einer Karte verlässt die Seite, außer der Empfehlung im Modulabschluss (`ui/modul-abschluss.js`). Stift = flüchtig auf dem Inhalt und in Beispiel/Tipps/Blatt der Spalte, Blatt = flüchtig ohne Check-Bezug, Notizen = gespeichert je Check (Abgrenzung: `docs/rechner-architektur.md`). Skript-Widgets: `docs/widgets.md`. Taschenrechner: `docs/rechner-architektur.md`.
- Warm-Up-Abspieler und Video-Modul: Technik und Cache-Regeln in `_data/warmup/README.md` bzw. `videos/README.md`.

## Cache

Nach Änderungen an einem JS-Modul den `?v=` des Imports in `assets/js/app.js` und den von `app.js` in `_layouts/module.html` erhöhen; nach CSS-Änderungen an `page_css` die `?v=` der betroffenen Modulseiten.

## Aufräumen

- Vor neuen Styles prüfen, ob bestehende Card- und Header-Klassen (`check-card*`) reichen.
- Ungenutzte Klassen und Legacy-Selektoren gezielt abbauen: erst Markup angleichen, dann alte Selektoren entfernen.
- Bei Vereinheitlichung die didaktische Funktion erhalten (Fokus, Progression, Selbstcheck-Feedback).
