---
name: arbeitsblatt-erstellen
description: Druckfertiges Arbeitsblatt (A4, mit Lösungsblatt) zu einem Check erstellen oder überarbeiten – Einheit und Fehlerlösung schreiben, rendern, Seitenbilder prüfen, unabhängig prüfen lassen und Befunde selbst einarbeiten. Verwenden, wenn unter lernbereiche/*/einheiten/ oder fehlerloesungen/ etwas entsteht oder geändert wird, oder am Layout, CSS oder JS des Arbeitsblatts.
---
# Arbeitsblatt erstellen oder überarbeiten

Eingabe: Check (Lernbereich und Nummer) und Auftrag.

- **Neu:** Abschnitte 1–6, ohne Zwischenstopp bis zur Übergabe.
- **Gezielt** (eine Stelle, ein Befund, Feinschliff): Abschnitt „Gezielte Änderung“.

Rollen: Die **Kontext-KI** führt diesen Skill aus, erstellt das Blatt und entscheidet über die Befunde. Die **Prüfungs-KI** ist eine frische Instanz ohne Erstellungskontext, die nur das gedruckte Blatt sieht und berichtet. Bei neuen Blättern läuft alles ohne Rückfrage durch: kein Plan zur Freigabe, Prüfung ohne Zustimmung, Änderungen nach der Prüfung ohne Rücksprache. Der Nutzer sichtet und kuratiert erst das fertige Blatt.

Verbindlich: `docs/plattform/lernformate/arbeitsblatt.md` (Gerüst, Regeln je Baustein, Schreibraum, Lücken, Lösungsblatt, Umsetzung), `docs/inhalte.md` (u. a. Rundung von Zwischenergebnissen), LaTeX- und Typografie-Konventionen aus `CLAUDE.md`. Anrede „du“.

Vorbilder: die sechs Prototypen in `lernbereiche/*/*/einheiten/` mit ihren `fehlerloesungen/` (mit Szenario: Marktgleichgewicht 01/03, ganzrationale ökonomische Funktionen 04; mit Einstieg: LGS 02, Zinseszins 01; Hypothesentests 02). Sie entstanden vor der Rückmeldung vom 2026-12-10 (`docs/plattform/lernformate/arbeitsblatt-feedback.md`); wo sie vom Format-Dokument abweichen, gilt das Format-Dokument.

## 1. Quellen lesen

- `_data/checks.json`: `Ich kann`, `Tipps` (Grundlage des Überblicks), `Sammlung`.
- Skript: Einführung (Leitszenario, Begriffe), Check-Abschnitt (Formulierungen, Denkanstöße, Prüfaussagen, Widgets).
- Musterbeispiel `beispiele/<NN>-<sammlung>.md` (wird eingebunden; Zahlen nachrechnen, Rundung nach `docs/inhalte.md`).
- Aufgaben-Export `aufgaben/exports/json/<gebiet>/<lb>/<sammlung>.json`: welche Aufgabe die Auswahlregel trifft (glatteste Ergebnisse, sonst die erste), ihre Teilaufgaben und ob ein Diagramm dabei ist.
- Test `test/<gebiet>/<lb>/<check_id>.json`: Fragen 1, 3, 5, 7, 9 (Abschlusscheck), Feld `fehler` (Fehlvorstellungen für „Fehler finden“).
- Was der Check aus früheren Checks voraussetzt (Kontrollwerte für das Szenario, Anknüpfung für den Einstieg).

## 2. Plan festlegen (nicht vorlegen)

Vor dem Schreiben für sich festlegen, ohne Rückfrage:

- Szenario oder Einstieg (welcher, warum), Verständnisfrage mit Lösung
- Infotext: Kernpunkte, eingeführte Begriffe und Symbole, ggf. Graph
- Überblick: die Stichpunkte (allgemeingültig, nichts doppelt zum Infotext)
- Erarbeitungsaufgabe bzw. Druckvariante eines Widgets (Pflicht, wenn der Check-Abschnitt ein Widget hat)
- hinführende Aufgaben mit Typ (teilweise gelöst im Schema des Musterbeispiels, Zuordnung, Darstellungswechsel, ggf. Selbstzeichnen)
- gewählte Trainingsaufgaben (Index, Progression, bei zwei Varianten je eine), Fehlvorstellung für „Fehler finden“, Sternchenaufgabe

## 3. Schreiben

- **Einheit** `lernbereiche/<gebiet>/<lb>/einheiten/<NN>-<sammlung>.md` (Front Matter wie die Vorbilder: `layout: arbeitsblatt`, `title`, `check_id`, `gebiet`, `lernbereich`, `permalink`, `sitemap: false`, `noindex: true`). Nur die KI-Stellen und die Platzhalter (`data-ab-beispiel`, `data-ab-training="auto"`, `data-ab-fehler`, `data-ab-test="auto"`); Überblick als `<section class="ab-ueberblick" markdown="1">` mit `<h3>Überblick</h3>` direkt vor dem Musterbeispiel; Lösungen als `<div class="ab-loesung" data-titel="…">` direkt bei der Aufgabe. Keine Überschrift über Infotext oder Erarbeitung, keine Emojis aus dem Skript. Verlinkung entsteht automatisch über `arbeitsblaetter.json`.
- **Fehlerlösung** `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md` mit `## Aufgabe`, `## Fehlerhafte Lösung`, `## Auflösung` und `fehlvorstellung:` im Front Matter.
- **Alle Zahlen per Python**, auch die der Lösungen. Zwischenergebnisse gerundet, aber jede Zeile mit den angegebenen Zahlen nachrechenbar.
- **Schreibraum** nach der Tabelle im Format-Dokument; Lücken mit `\luecke[Breite]` (5 mm je Zeichen, mindestens 15 mm); Ausfülltabellen mit `{: .ab-ausfuelltabelle}`; `data-raum` für lange Rechnungen.
- Geschützte Leerzeichen (Zahl–Einheit, `z. B.`); im Zweifel mit `schuetze_leerzeichen` aus `aufgaben/core/typografie.py` nachziehen.
- Vorhandene Skripte, Beispiele, Exporte und Tests nicht ändern, nur um das Blatt passend zu machen. Ein klarer Fehler dort wird korrigiert und in der Übergabe genannt; alles andere erst nach Rückfrage.

## 4. Rendern und selbst prüfen

```
bundle exec jekyll build
python .claude/skills/arbeitsblatt-erstellen/scripts/render.py <filter> --out <scratchpad>/render
```

- Die Ausgabe muss für jedes Blatt „Fehlerhinweise: keine | Konsole: ok“ melden.
- `<name>-uebersicht.png` ansehen (alle Seiten). Prüfen:
  - Steht eine Überschrift oder ein Einleitungssatz allein am Seitenende?
  - Ist eine Aufgabe von ihrem Material getrennt?
  - Gibt es Leerraum über etwa ein Drittel einer Seite ohne Grund (eine Aufgabe, die geschlossen auf die nächste Seite rückt, ist ein Grund)?
- Bei Auffälligkeiten einzelne Seiten aus dem PDF in höherer Auflösung ansehen (oder `--pruefung` für `seite-NN.png`).
- Nach Änderungen an `arbeitsblatt.js` oder `arbeitsblatt.css` die Asset-Version (`?v=…`) in `_layouts/arbeitsblatt.html` hochzählen. Dann alle Blätter rendern, weil sich die Umbrüche überall verschieben können.
- Umbrüche werden in `mitFolgendemZusammenhalten` (`assets/js/arbeitsblatt.js`) gesteuert, nicht mit `break-after` (das beachtet Chromium nicht). Mechanismus und Grenzen stehen im Format-Dokument unter „Umsetzung“.

## 5. Unabhängige Prüfung (bei neuen Blättern immer, ohne Rückfrage)

Die Prüfungs-KI sieht nur das Papier und findet so Fehler, die beim Schreiben nicht auffallen: Auftrag passt nicht zum Material, Begriff vor seiner Einführung, Rundung nicht nachrechenbar, zu wenig Platz. Sie kostet je Blatt etwa 70 000–90 000 Tokens und 2–3 Minuten. Bei gezielten Änderungen nur, wenn der Auftrag es verlangt.

1. Material erzeugen: `render.py <filter> --pruefung --out <scratchpad>/pruefung`.
2. Je Blatt einen Agenten starten, Typ `general-purpose`, **nicht** `fork` (ein Fork erbt den Erstellungskontext). Prompt: „Lies `<repo>/.claude/skills/arbeitsblatt-erstellen/pruefauftrag-fachlich.md` und führe den Prüfauftrag aus. Materialordner: `<scratchpad>/pruefung/<name>/`.“ Mehrere Blätter parallel.
   - `pruefauftrag-fachlich.md`: vollständig (Schülersicht, Fachlehrkraft mit Nachrechnen, Regeln, Satz). Standard für neue Blätter.
   - `pruefauftrag-satz.md`: nur Satz und Seitengestaltung, z. B. nach Änderungen an Layout, CSS oder JS.
3. Die Kontext-KI bewertet jeden Befund selbst, nicht blind übernehmen, und setzt ihre Entscheidungen ohne Rücksprache um:
   - berechtigte Befunde abarbeiten (Zahlen per Python, neu bauen und rendern);
   - Geschmacksfragen und Befunde gegen eine entschiedene Regel verwerfen, mit kurzem Grund;
   - Befunde zu Quelldaten (Export, Test, Beispiel, Skript): klare Fehler korrigieren, alles andere nicht ändern, sondern in der Übergabe nennen (Quellen wirken über das Blatt hinaus);
   - nach dem Einarbeiten neu bauen, rendern und die Übersichtsbilder selbst prüfen wie in Abschnitt 4;
   - nach größeren Änderungen eine zweite Runde mit dem passenden Auftrag; danach keine weitere, offene Befunde gehen in die Übergabe.
4. Befunde, die offen bleiben, nach `docs/plattform/lernformate/arbeitsblatt-pruefberichte/<name>.md` (Kopf mit Datum und Stand wie bei den vorhandenen Berichten).

## 6. Übergabe

Kurz, als Grundlage für die Sichtung durch den Nutzer: was entstanden oder geändert ist, betroffene Dateien, Seitenzahl je Blatt, Pfad zum PDF, wie geprüft (Build, Render ohne Fehlerhinweise, Übersichtsbilder, Prüfrunden). Keine Planentscheidungen und keine Befundlisten; Zwischenüberlegungen der beiden KIs nur, wenn etwas Ungewöhnliches auffällt (z. B. Fehler in Quelldaten, ein Befund gegen eine Regel des Format-Dokuments, der die Regel selbst in Frage stellt).

Neue Regeln oder Entscheidungen ins Format-Dokument, nicht in diesen Skill.

## Gezielte Änderung

1. Die Stelle in Einheit, Fehlerlösung oder Layout ändern; betroffene Zahlen per Python nachrechnen.
2. Bauen, das betroffene Blatt rendern, Übersichtsbild ansehen. Nach Änderungen an Layout, CSS oder JS alle Blätter rendern.
3. Liegt für das Blatt ein Prüfbericht vor, abgearbeitete Befunde dort streichen.
4. Kurze Übergabe.
