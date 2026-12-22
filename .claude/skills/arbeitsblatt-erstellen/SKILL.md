---
name: arbeitsblatt-erstellen
description: Druckfertiges Arbeitsblatt (A4, mit Lösungsblatt) zu einem Check erstellen oder überarbeiten (Modul Arbeitsblatt) – Quelldatei und Fehlerlösung schreiben, rendern, Seitenbilder prüfen, unabhängig prüfen lassen und Befunde selbst einarbeiten. Verwenden, wenn unter lernbereiche/*/arbeitsblatt/ oder fehlerloesungen/ etwas entsteht oder geändert wird, oder am Layout, CSS oder JS des Arbeitsblatts.
---
# Arbeitsblatt erstellen oder überarbeiten

Eingabe: Check (Lernbereich und Nummer) und Auftrag.

- **Neu:** Abschnitte 1–6, ohne Zwischenstopp bis zur Übergabe.
- **Gezielt** (eine Stelle, ein Befund, Feinschliff): Abschnitt „Gezielte Änderung“.

Rollen: Die **Kontext-KI** führt diesen Skill aus, erstellt das Blatt und entscheidet über die Befunde. Die **Prüfungs-KI** ist eine frische Instanz ohne Erstellungskontext, die nur das gedruckte Blatt sieht und berichtet. Bei neuen Blättern läuft alles ohne Rückfrage durch: kein Plan zur Freigabe, Prüfung ohne Zustimmung, Änderungen nach der Prüfung ohne Rücksprache. Der Nutzer sichtet und kuratiert erst das fertige Blatt.

Verbindlich: `docs/arbeitsblatt.md` (Gerüst, Regeln je Baustein, Schreibraum, Lücken, Lösungsblatt, Umsetzung), `docs/inhalte.md` (u. a. Rundung von Zwischenergebnissen), LaTeX- und Typografie-Konventionen aus `CLAUDE.md`. Anrede „du“.

Vorbilder, jeweils mit ihrer Datei in `fehlerloesungen/`: vier nach den Regeln vom 2026-12-14 erstellte Blätter. Sie zeigen Format und Ton, vor allem aber gute didaktische Entscheidungen: Progression, Auswahl und Anzahl der Trainingsaufgaben, eigene Aufgaben, wo der Pool nicht reicht.

- **Ertragsgesetzliche Kostenfunktionen 05:** Der schwierigste Schritt (Information → Bedingung → Gleichung) wird zuerst isoliert in einer Ausfülltabelle geübt, dann im Szenario mit vorgegebenem Gerüst, dann frei. Zwei Trainingsaufgaben mit verschiedenen Kennzahlen (variable Stückkosten bzw. Betriebsoptimum).
- **Binomialverteilung 04:** Nur eine Trainingsaufgabe, weil der Pool gleichförmig ist und eine zweite nichts Neues übt. Dafür eine eigene Aufgabe, in der die Lernenden selbst ein Histogramm berechnen und zeichnen.
- **Tilgungsrechnung 07:** Die zwei Trainingsaufgaben decken die beiden Varianten des Checks ab (Sondertilgung, Tilgungspause); die hinführende Lückenrechnung bleibt im Szenario.
- **Bedingte Wahrscheinlichkeiten 02:** Vor dem Rechnen eine Strukturfrage ohne Zahlen (welche zwei Angaben legen den Baum fest?), danach ein teilweise gelöster Baum, eine Trainingsaufgabe.

Übertragen wird die Überlegung, nicht die Gestalt: Aufgabentypen, Anzahl, Reihenfolge und Formulierungen ergeben sich aus Check, Skript, Pool und Test des jeweiligen Blatts. Gleicht ein neues Blatt im Aufbau einem Vorbild, ist das zu begründen. Ältere Blätter wählen Training oder Abschlusscheck zum Teil noch mit `auto` und ohne eigene Trainingslösung; Marktgleichgewicht 03 ist bewusst noch auf altem Stand und kein Vorbild. Wo ein Blatt vom Regeldokument abweicht, gilt das Regeldokument.

## 1. Quellen lesen

- `_data/checks.json`: `Ich kann`, `Tipps` (Grundlage des Überblicks), `Sammlung`.
- Skript: Einführung (Leitszenario, Begriffe), Check-Abschnitt (Formulierungen, Denkanstöße, Prüfaussagen, Widgets).
- Musterbeispiel `beispiele/<NN>-<sammlung>.md` (wird eingebunden; Zahlen nachrechnen, Rundung nach `docs/inhalte.md`).
- Aufgaben-Export `aufgaben/exports/json/<gebiet>/<lb>/<sammlung>.json`: der ganze Pool mit Index (0-basiert). Welche Varianten des Checks kommen vor, welche Aufgaben sind leichter oder schwieriger, welche haben einen plausiblen Kontext, welche Teilaufgaben und ob ein Diagramm dabei ist (Auswahl nach Baustein 9).
- Test `test/<gebiet>/<lb>/<check_id>.json`: alle 10 Fragen (Auswahl für den Abschlusscheck), Feld `fehler` (Fehlvorstellungen für „Fehler finden“).
- Was der Check aus früheren Checks voraussetzt (Kontrollwerte für das Szenario, Anknüpfung für den Einstieg).

## 2. Plan festlegen (nicht vorlegen)

Vor dem Schreiben für sich festlegen, ohne Rückfrage:

- Szenario oder Einstieg (welcher, warum), Verständnisfrage mit Lösung
- Infotext: Kernpunkte, eingeführte Begriffe und Symbole, ggf. Graph
- Überblick: die Stichpunkte (allgemeingültig, nichts doppelt zum Infotext)
- Erarbeitungsaufgabe bzw. Druckvariante eines Widgets (Pflicht, wenn der Check-Abschnitt ein Widget hat)
- hinführende Aufgaben mit Typ (teilweise gelöst im Schema des Musterbeispiels, Zuordnung, Darstellungswechsel, ggf. Selbstzeichnen)
- gewählte Trainingsaufgaben (Index, Anzahl nach Länge, verschiedene Varianten und Reihenfolgen, plausibler Kontext), Fehlvorstellung für „Fehler finden“, Sternchenaufgabe
- Abschlusscheck: 5 Testfragen, die die Teile des Lernziels und die zentrale Fehlvorstellung abdecken
- Konventionen des Blatts, am Musterbeispiel ausgerichtet: Bezeichner (jeder Buchstabe eine Rolle), Begriffe, Rundung, Zahlformat
- Blatt als Ganzes: Wird jeder Teil des Lernziels geübt und geprüft? Verrät nichts eine Antwort? Doppelt sich nichts? Bleibt es bei 6–8 Seiten?

## 3. Schreiben

- **Quelldatei** `lernbereiche/<gebiet>/<lb>/arbeitsblatt/<NN>-<sammlung>.md` (Front Matter wie die Vorbilder: `layout: arbeitsblatt`, `module_key: arbeitsblatt`, `page_context: Lernbereich`, `title`, `check_id`, `gebiet`, `lernbereich`, `permalink`, `sitemap: false`, `noindex: true`). Nur die KI-Stellen und die Platzhalter (`data-ab-beispiel`, `data-ab-training="i"` mit dem Index im Pool, je Trainingsaufgabe ein Platzhalter, `data-ab-fehler`, `data-ab-test="i,j,…"`, Fragen je Blatt gewählt, beide Indizes 0-basiert); Überblick als `<section class="ab-ueberblick" markdown="1">` mit `<h3>Überblick</h3>` direkt vor dem Musterbeispiel; Lösungen als `<div class="ab-loesung" data-titel="…">` direkt bei der Aufgabe. Keine Überschrift über Infotext oder Erarbeitung, keine Emojis aus dem Skript. Verlinkung entsteht automatisch über `arbeitsblaetter.json`.
- **Fehlerlösung** `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md` mit `## Aufgabe`, `## Fehlerhafte Lösung`, `## Auflösung` und `fehlvorstellung:` im Front Matter.
- **Lösungen der Trainingsaufgaben** mit Rechenweg und Einheit als `.ab-training-loesung` im Platzhalter (siehe Regeldokument, Baustein 9).
- **Trainingsaufgaben ohne Einleitungssatz:** Platzhalter direkt nach der Überschrift, keine Floskel wie „Löse die Aufgabe mit vollständigem Rechenweg.“ und keine Vorbemerkung zum Werkzeug („… löst du mit dem Rechner.“), überhaupt kein Hinweis; Hinweise gehören in hinführende Aufgaben oder den Überblick (Baustein 9).
- **Alle Zahlen per Python**, auch die der Lösungen. Zwischenergebnisse gerundet, aber jede Zeile mit den angegebenen Zahlen nachrechenbar.
- **Schreibraum** nach der Tabelle im Regeldokument; Lücken mit `\luecke[Breite]` (5 mm je Zeichen, mindestens 15 mm); Ausfülltabellen mit `{: .ab-ausfuelltabelle}`; `data-raum` für lange Rechnungen.
- Geschützte Leerzeichen (Zahl–Einheit, `z. B.`); im Zweifel mit `schuetze_leerzeichen` aus `aufgaben/core/typografie.py` nachziehen.
- Quellen nicht verbiegen, nur damit das Blatt passt. Kleine Mängel in Test, Beispiel und Generator aber selbst beheben, ohne Rückfrage (Abschnitt „Mängel in Quellen selbst beheben“).

## 4. Rendern und selbst prüfen

```
bundle exec jekyll build
python .claude/skills/arbeitsblatt-erstellen/scripts/render.py <filter> --out <scratchpad>/render
```

- Die Ausgabe muss für jedes Blatt „Fehlerhinweise: keine | Konsole: ok“ melden.
- **Prüfhinweise** (mechanische Prüfung, je eine Zeile unter dem Blatt): Formel oder Tabelle über der Satzbreite, Aufgabe ohne Lösung, fehlender Baustein, Auswahl mit `auto`, Trainingsaufgabe ohne eigene Lösung, Emojis, Satzregeln und geschützte Leerzeichen in Quelldatei und Fehlerlösung, mehr als 8 Seiten ohne Lösungen. Jeden beheben. Stehen bleiben darf nur, was begründet ist: der Hinweis auf ein Widget im Check-Abschnitt, wenn die Druckvariante da ist, und ein Fehlalarm der Leerzeichen-Prüfung. Die Hinweise ersetzen keinen der Prüfpunkte unten.
- Die Seitenzahl steht in der Ausgabe als „Blatt + Lösungen“ (z. B. „8 + 3 Seiten“).
- `<name>-uebersicht.png` ansehen (alle Seiten). Prüfen:
  - Steht eine Überschrift oder ein Einleitungssatz allein am Seitenende?
  - Ist eine Aufgabe von ihrem Material getrennt?
  - Gibt es Leerraum über etwa ein Drittel einer Seite ohne Grund (eine Aufgabe, die geschlossen auf die nächste Seite rückt, ist ein Grund)?
  - Hat das Blatt ohne Lösungen mehr als 8 Seiten? Dann am Inhalt kürzen, nie am Schreibraum (siehe „Das Blatt als Ganzes“ im Regeldokument); bei einem umfangreichen Check sind 9 oder 10 Seiten in Ordnung.
- Vor der unabhängigen Prüfung selbst nachsehen, was diese bisher am häufigsten fand:
  - Schreibraum je Teilauftrag am eigenen Rechenweg der Lösung nachzählen (Umformungsschritte plus Antwortsatz), auch `data-raum` bei Training und Fehler finden.
  - Infotext und Überblick nebeneinander lesen: Kein Punkt des Überblicks wiederholt einen Satz des Infotexts.
  - Zahlen des Musterbeispiels kommen in keiner Aufgabe, nicht in der Sternchenaufgabe und in keiner gewählten Testfrage noch einmal vor.
  - Fehler finden: Die fehlerhafte Lösung enthält genau einen inhaltlichen Fehler, alles danach ist konsequent weitergerechnet (per Python), und die Plausibilitätsfrage ist nicht schon im Material beantwortet.
- Bei Auffälligkeiten einzelne Seiten aus dem PDF in höherer Auflösung ansehen (oder `--pruefung` für `seite-NN.png`).
- Nach Änderungen an `arbeitsblatt.js` oder `arbeitsblatt.css` die Asset-Version (`?v=…`) in `_layouts/arbeitsblatt.html` hochzählen. Dann alle Blätter rendern, weil sich die Umbrüche überall verschieben können.
- Umbrüche werden in `mitFolgendemZusammenhalten` (`assets/js/arbeitsblatt.js`) gesteuert, nicht mit `break-after` (das beachtet Chromium nicht). Mechanismus und Grenzen stehen im Regeldokument unter „Umsetzung“.

## 5. Unabhängige Prüfung (bei neuen Blättern immer, ohne Rückfrage)

Die Prüfungs-KI sieht nur das Papier (Seitenbilder, `blatt.txt`, `loesungen.txt`) und findet so Fehler, die beim Schreiben nicht auffallen: Auftrag passt nicht zum Material, Begriff vor seiner Einführung, Rundung nicht nachrechenbar, zu wenig Platz. Sie kostet je Blatt etwa 70 000–90 000 Tokens und 2–3 Minuten. Bei gezielten Änderungen nur, wenn der Auftrag es verlangt.

1. Material erzeugen: `render.py <filter> --pruefung --out <scratchpad>/pruefung`.
2. Je Blatt einen Agenten starten, Typ `general-purpose`, **nicht** `fork` (ein Fork erbt den Erstellungskontext). Prompt: „Lies `<repo>/.claude/skills/arbeitsblatt-erstellen/pruefauftrag-fachlich.md` und führe den Prüfauftrag aus. Materialordner: `<scratchpad>/pruefung/<name>/`.“ Mehrere Blätter parallel.
   - `pruefauftrag-fachlich.md`: vollständig (Schülersicht, Fachlehrkraft mit Nachrechnen, Regeln, Satz). Standard für neue Blätter.
   - `pruefauftrag-satz.md`: nur Satz und Seitengestaltung, z. B. nach Änderungen an Layout, CSS oder JS.
3. Die Kontext-KI bewertet jeden Befund selbst, nicht blind übernehmen, und setzt ihre Entscheidungen ohne Rücksprache um:
   - berechtigte Befunde abarbeiten (Zahlen per Python, neu bauen und rendern);
   - Befunde aus „Das Blatt als Ganzes“ zuerst: Sie wiegen schwerer als Einzelstellen;
   - Geschmacksfragen und Befunde gegen eine entschiedene Regel verwerfen, mit kurzem Grund; nicht im Kleinklein verlieren. Was der Nutzer bei der Sichtung grundsätzlich verwirft, kommt in den Abschnitt „Entschieden, nicht melden“ des Regeldokuments, damit die nächste Prüfung es nicht wieder meldet;
   - Befunde zu Quelldaten (Export, Test, Beispiel, Generator): selbst beheben nach „Mängel in Quellen selbst beheben“; Größeres (Skript, Zuschnitt eines Checks) in der Übergabe nennen;
   - nach dem Einarbeiten neu bauen, rendern und die Übersichtsbilder selbst prüfen wie in Abschnitt 4;
   - nach größeren Änderungen eine zweite Runde mit dem passenden Auftrag; danach keine weitere, offene Befunde gehen in die Übergabe.
4. Befunde, die offen bleiben, nach `docs/arbeitsblatt/pruefberichte/<name>.md` (Kopf mit Datum und Stand wie bei den vorhandenen Berichten). Nur offene Befunde, keine Liste des Eingearbeiteten oder Verworfenen; bleibt nichts offen, entsteht keine Datei.

## 6. Übergabe

Kurz, als Grundlage für die Sichtung durch den Nutzer: was entstanden oder geändert ist, selbst behobene Mängel in Quellen (Beispiel, Test, Generator, je ein Satz), betroffene Dateien, Seitenzahl je Blatt, Pfad zum PDF, wie geprüft (Build, Render ohne Fehlerhinweise, Übersichtsbilder, Prüfrunden). Keine Planentscheidungen und keine Befundlisten; Zwischenüberlegungen der beiden KIs nur, wenn etwas Ungewöhnliches auffällt (z. B. Fehler in Quelldaten, ein Befund gegen eine Regel des Regeldokuments, der die Regel selbst in Frage stellt).

Unter „Offen“ nur, was über die Befugnis aus „Mängel in Quellen selbst beheben“ hinausgeht (Skript, Zuschnitt eines Checks, eine Testfrage inhaltlich ersetzen, Umbau eines Generators): je Punkt Datei bzw. Generator und Problem in einem Satz.

## Mängel in Quellen selbst beheben

Was beim Erstellen oder in der Prüfung an kleinen Mängeln in den beteiligten Quellen auffällt, behebt die Kontext-KI selbst, ohne Rückfrage, und nennt es in der Übergabe (Rückmeldung 2026-12-21). Es gilt auch für Mängel, die frühere Blätter schon gemeldet haben. Dazu gehört:

- **Test:** Formelsatz (Formel statt Text, $\overline{A}\,\overline{B}$), Typografie, schwache oder unsinnige Distraktoren samt `fehler`, Grundfassung mit den Zahlen des Musterbeispiels (andere Zahlen bzw. andere Wertezeile zuerst; die Grundfassung entspricht der ersten Wertezeile). Danach `python test/test_coverage.py`.
- **Beispiel:** Typografie, Satzzeichen, Formelsatz, Rechenfehler.
- **Generator:** unplausible Szenarien oder Werte (Szenario ersetzen oder Wertebereich begrenzen, z. B. `bereiche` in `aufgaben/generators/stochastik/methoden/textbausteine.py`), holprige oder falsche Formulierungen, uneinheitliche Begriffe (mal „Steigung“, mal „Änderungsrate“). Danach den Generator laufen lassen (`python aufgaben/run.py <filter>`), die Exporte vorher und nachher vergleichen und jedes Arbeitsblatt prüfen, das eine geänderte Aufgabe per `data-ab-training` verwendet (Lösung nachziehen oder Index wechseln). Gemeinsame Textbausteine wirken auf mehrere Lernbereiche.
- Nicht ohne Rückfrage: `check_id` und Zuschnitt der Checks, Skripttext über Typografie hinaus, Fragen streichen oder inhaltlich ersetzen, Generatoren umbauen (neue Aufgabentypen, andere Teilfragen).

Was der Nutzer als in Ordnung bestätigt hat, steht im Regeldokument unter „Entschieden, nicht melden“ und wird nicht geändert.

Neue Regeln oder Entscheidungen ins Regeldokument, nicht in diesen Skill.

## Gezielte Änderung

1. Die Stelle in Quelldatei, Fehlerlösung oder Layout ändern; betroffene Zahlen per Python nachrechnen.
2. Bauen, das betroffene Blatt rendern, Übersichtsbild ansehen. Nach Änderungen an Layout, CSS oder JS alle Blätter rendern.
3. Liegt für das Blatt ein Prüfbericht vor, abgearbeitete Befunde dort streichen.
4. Kurze Übergabe.
