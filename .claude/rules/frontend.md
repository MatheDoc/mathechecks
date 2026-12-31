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

## Rahmen

Alles zum Rahmen steht in `assets/css/rahmen.css` (Kopfkommentar: Breiten), `assets/js/rahmen.js` und `_includes/leiste.html`, `module/kopf.html`, `tool-rail.html`.

- **Feste Ordnung auf allen Seiten:** links, wohin es geht (Wege und Gebiete, auf jeder Seite dieselben), Check und Module oben, Hilfen zur Aufgabe rechts, oben rechts das Menü „⋮“ mit allem zu Person und Einstellungen (in jeder Breite fest in der Fensterecke, nicht am Inhalt ausgerichtet). Genau zwei Umbrüche, 1000 und 500 px. Unter 1000 px (Klasse `leiste-oben`) klappt die Navigation hinter den Knopf oben links ein und kommt aufgeklappt über den Inhalt, sieht dabei aber genauso aus wie breit (gleiche Breite, volle Höhe, auch hinter Knopf und Name); die Hilfen stehen als Leiste unten, ein offenes Werkzeug kommt von unten. Unter 500 px und in Fenstern unter 520 px Höhe (Klasse `kompakt`, Handy) stehen die Hilfen als Raster oben im Menü „⋮“, ohne Blatt und Stift (Handy quer mit beiden, das offene Werkzeug dort neben dem Inhalt). Inhalte (Aufgaben, Widgets) richten sich nach der Breite ihrer Karte, nicht nach dem Fenster. Keine weiteren Umbrüche, an denen etwas den Platz wechselt.
- **Leiste:** auf allen Seiten dieselben Wege und die Gebiete zum Aufklappen (ausgeschrieben ab 1200 px, auf Modulseiten ab 1600 px, damit die Aufgabe Platz hat; darunter nur Symbole, der Name erscheint beim Überfahren; unter 1000 px eingeklappt, sie kommt von links). Die Checks stehen nicht in der Leiste, sondern im Modulkopf. Überall einklappbar, eingeklappt überall gleich breit; Knopf und Symbole bleiben beim Umschalten an derselben Stelle; gemerkt wird die Wahl getrennt für Modulseiten und übrige Seiten. Das `<html>` trägt `leiste-breit`, `leiste-schmal` oder `leiste-oben`; Breitenregeln, die an der Leiste hängen, an diese Klassen knüpfen.
- **Genau eine Kopfzeile, auf allen Seiten und in jeder Breite:** links der Knopf zum Ein- und Ausklappen, in jedem Zustand auf den Pixel genau an derselben Stelle (bei aufgeklappter Leiste daneben „MatheChecks“ als Schrift, Link zur Startseite, kein Logo); rechts nur das Menü „⋮“, für Gäste davor „Anmelden“ (auf Modulseiten erst ab 1000 px, es steht auch im Menü).
- **Modulkopf, in derselben Zeile:** Weg zurück zum Lernbereich, Check und Modul als Aufklapplisten, alle drei ohne Kasten direkt auf dem grauen Grund, durch feine Striche getrennt. Ab 1000 px „Check 5“ mit Namen, darunter nur „Check 5“, kompakt nur die Nummer und vom Modul nur das Symbol; lange Lernbereichsnamen stehen unter 1000 px in zwei Zeilen. Liste der Module: sechs Lernmodule, dann, je durch einen Strich getrennt, Arbeitsblatt und Skript. Eine Modulleiste gibt es nicht.
- **Logo:** das Würfel-M ist einmal in `leiste.html` gezeichnet (`#mc-logo`, Farben `--logo-*`) und wird mit `<svg class="logo"><use href="#mc-logo"/></svg>` verwendet: auf der Startseite über der Begrüßung, im Modulabschluss. Keine weiteren Stellen ohne Rückfrage.
- **Titel und Namen** (Seitentitel, Begrüßung, Checks, Lernbereiche) stehen überall in `--schrift-titel`: klar durch Größe und dunkle Farbe, nicht durch zusätzliche Fettung.
- **Überfahren und Gewähltes, zwei Blautöne:** Überfahrenes bekommt den leichten (`--menu-hover` = `--accent-soft`), Gewähltes den kräftigeren (`--wahl`) mit blauer Schrift: in allen Aufklapplisten (Check, Modul, „⋮“, Rechner, Auswahlfelder der Aufgaben), an deren Knöpfen und in der Werkzeugleiste. Symbole in Listen sind immer blau; die Knöpfe für Check und Modul haben wie die Aufgabenwahl dunkle Schrift und einen blauen Pfeil. Nur auf grauem Grund (Leiste, Modulkopf, Knopf „⋮“) tönt Überfahren grau (`--grund-hover` = `--leiste-hoch`), Gewähltes steht dort auf Weiß. Keine Bewegung, keine weiteren Mischungen aus `--accent` für helle Flächen. Nur mit Maus: Regeln in `:where(html.maus) { … }` (Klasse aus `leiste.html`, sobald eine Maus bewegt wird), nicht in `@media (hover: hover)`, denn Geräte mit Touchscreen können dort trotz Maus „nein“ melden.
- **Menü „⋮“:** Vollbild (Modulseiten, nicht kompakt), Hell/Dunkel, Konto, Stufe mit XP (aufklappbar die Regeln); außerhalb der Module dazu Taschenrechner und Blatt, denn eine Werkzeugleiste gibt es nur auf Modulseiten. Neue XP erscheinen kurz unter dem Menüknopf.
- **Startseite** (`home.html`, `start.css`, `start.js`, `start-suche.js`): Begrüßung, Suchfeld, dann vier Antworten zur eigenen Lage; wer nach einem Arbeitsblatt sucht, bekommt es als fünfte darüber. Begrüßungen (`GRUSS` in `start.js`) nie als Frage und so, dass sie auch ohne Namen stimmen. Neue Schülerwörter für die Suche in `WOERTER` (`start-suche.js`) ergänzen, auch bei neuen Lernbereichen und Checks.
- **Typische Nutzung:** iPad mit MatheChecks auf der einen und einer Notiz-App auf der anderen Bildschirmhälfte. Breiten um 500 bis 680 px sind deshalb eine Hauptgröße, kein Randfall. Bedienflächen mindestens 40 px hoch, nichts nur per Hover erreichbar.
- Geprüft wird bei 390, 590, 820, 1080 und 1680 px, hell und dunkel.

## Module

- In der UI heißt es „Warm-Up“, der technische `module_key` ist `warmup`.
- `skript` ist eine Seite direkt aus Markdown.
- Die Übersicht eines Lernbereichs (`module_key: uebersicht`, Ordner-URL) ist eine Navigationsseite, kein Modul: statisch per Liquid (`_includes/module/uebersicht-content.html`, `uebersicht.css`; Breite und Seitenkopf wie alle Seiten außerhalb der Module aus `seite.css`), Checks als Zeilen, Module in festen Spalten mit Icons, Quoten für Angemeldete per JS in reservierter Zeile. Die Modulseiten führen über den Namen des Lernbereichs im Modulkopf hierher zurück.
- `training`, `test`, `recall`, `feynman`, `video` und `warmup` erzeugen ihren Inhalt per JavaScript, eine Karte pro Check (`cards.css`). Sie zeigen einen Check zur Zeit in fester Bühne, gewechselt wird über „Check 5“ im Modulkopf (`ui/check-stage.js`, `ui/check-liste.js`, auch `#check-N`); kein Scrollen durch alle Checks. Navigation innerhalb einer Karte (Warm-Up) ist Fußzeile der Karte.
- Kartenmaß systemweit einheitlich (Bibliothek und Lernformate): Seitenbreite `w-work`, eine Kartenhöhe, Scrollen nur in der Karte. Unterschiede im Inhalt regelt das Modul innerhalb der Karte (z. B. größere Schrift im Test, Video mittig). Ausnahme: Skript (Lesetext in natürlicher Länge).
- **Kartenkopf in jedem Modul:** links, woran man gerade ist (Aufgabenwahl, Frage, Titel, Umschalter), rechts Phasen und ganz rechts die Quote. **Kartenfuß nur, wo es etwas zu tun gibt** (Prüfen, Antworten, Weiter): beim Video und vor dem Start von Test und Recall keiner. Am Ende des Videos liegt „Weiter zum Warm-Up“ (sonst Training) über dem Bild. Der empfohlene nächste Schritt ist überall der blaue Hauptknopf (`.knopf--haupt`), auch dort und am Modulende; kein Gelb für Knöpfe.
- `warmup` nutzt ebenfalls das Card-Design (`check-card`) mit modulspezifischen Anpassungen. Die Lernmodule (Video, Training, Warm-Up, Test, Recall, Feynman) haben keine Modulfarbe mehr: flache Karte, neutraler Akzent; Knöpfe über den Baustein `.knopf` (`knopf.css`: normal, `--haupt`, `--still`), Aktionen im Kartenfuß `.check-card__fuss`.
- Aufgaben (Training, Feynman): Aufbau in `aufgaben/runtime/aufgabe.css` (ab 700 px Kartenbreite zweispaltig, die Breite der Karte entscheidet), Eingabefeld und Auswahl in `feld.css`. Auswahl aus vorgegebenen Antworten baut `auswahl.js`: genau zwei kurze Möglichkeiten offen, sonst Klappfeld; das `<select>` bleibt als unsichtbarer Träger des Werts.
- Skript: ein Blatt mit Text in Lesebreite (`skript.css`), Widgets füllen das Blatt in der Breite (`--widgetbreite`, `widgets.css`). Check-Anker blenden das Beispiel des Checks ein, darunter „Zum Training“ (keine Tipps, keine Aufgabe).
- Karten haben kein ⋮-Menü. Werkzeuge (Tipps, Beispiel, KI-Partner, Notizen, Rechner, Blatt, Stift) stehen auf Modulseiten in der Werkzeugleiste, rechts, unter 1000 px unten, kompakt im Menü „⋮“ oben rechts. Jeder Knopf dort blendet etwas zur Aufgabe ein oder aus, keiner verlässt die Seite (`ui/tool-panel.js`; nichts ist gesperrt oder ausgegraut, auch nicht in Test und Recall, siehe `docs/rechner-architektur.md`); die Aufgabenwahl steht links im Kartenkopf („Aufgabe 4 von 20“, `ui/aufgabenwahl.js`). Nichts in einer Karte verlässt die Seite, außer der Empfehlung im Modulabschluss (`ui/modul-abschluss.js`) und „Auf YouTube“ im Kopf des Videos. Stift = flüchtig auf dem Inhalt und in Beispiel/Tipps/Blatt der Spalte, Blatt = flüchtig ohne Check-Bezug, Notizen = gespeichert je Check (Abgrenzung: `docs/rechner-architektur.md`). Skript-Widgets: `docs/widgets.md`. Taschenrechner: `docs/rechner-architektur.md`.
- Warm-Up-Abspieler und Video-Modul: Technik und Cache-Regeln in `_data/warmup/README.md` bzw. `videos/README.md`.

## Cache

Nach Änderungen an einem JS-Modul den `?v=` des Imports in `assets/js/app.js` und den von `app.js` in `_layouts/module.html` erhöhen; nach CSS-Änderungen an `page_css` die `?v=` der betroffenen Modulseiten.

## Aufräumen

- Vor neuen Styles prüfen, ob bestehende Card- und Header-Klassen (`check-card*`) reichen.
- Ungenutzte Klassen und Legacy-Selektoren gezielt abbauen: erst Markup angleichen, dann alte Selektoren entfernen.
- Bei Vereinheitlichung die didaktische Funktion erhalten (Fokus, Progression, Selbstcheck-Feedback).
