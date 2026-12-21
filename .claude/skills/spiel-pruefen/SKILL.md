---
name: spiel-pruefen
description: Ein Kapitel eines Planspiels oder ein Arcade-Spiel der Spielhalle systematisch prüfen – Bildschirme aufnehmen und ausmessen, unabhängige Prüfer ohne Kontext (Blicktest, Durchspielen in Rollen), Balancing nachrechnen, Befunde bewerten und berichten. Verwenden, wenn ein Spiel unter planspiele/ oder spielhalle/ geprüft, gesichtet oder nach einem Umbau gegengeprüft werden soll.
---
# Spiel prüfen

Eingabe: Spiel und Einheit (Planspiel: ein Kapitel; Arcade: das Spiel mit einer Stoffauswahl) und, falls vorhanden, Beobachtungen des Autors.

Verbindlich: `docs/plattform/spiele-pruefen.md` (Kriterien, Schwere, „Entschieden, nicht melden“, Berichte), `docs/plattform/spiele.md` (Grundsätze, Stand und offene Punkte des Spiels), README des Spiels (Phasen, Sprungmarken, Schalter, Stellschrauben).

Rollen: Die **Kontext-KI** führt diesen Skill aus, kennt Code und Konzept und entscheidet über die Befunde. Die **Prüfer** sind frische Instanzen ohne Kontext, die nur die Oberfläche sehen. Geprüft wird je Lauf eine Einheit, nicht das ganze Spiel: Ein Kapitel kostet drei Prüfer und etwa 15 Minuten.

Was die Prüfung nicht leistet: Ob das Spiel Spaß macht, zeigt nur die Erprobung mit Lernenden. Vermutungen dazu gehen als „Fragen an die Erprobung“ in den Bericht.

## 1. Vorbereiten

- README des Spiels und den Abschnitt des Spiels in `spiele.md` lesen: Entscheidungen der Einheit, Sprungmarken, Schalter für feste Zahlen (`?satz=`), offene Punkte.
- Beobachtungen des Autors als Liste festhalten. Sie sind der Maßstab für die Prüfer: Was der Autor gesehen hat und kein Prüfer findet, ist ein Mangel der Prüfung (Auftrag oder Kriterien nachschärfen).
- Materialordner im Scratchpad anlegen (`<scratchpad>/pruefung-<spiel>-<einheit>/`, Unterordner `mess`).

## 2. Aufnehmen und messen

```
python .claude/skills/spiel-pruefen/scripts/spielbild.py "<pfad>?<schalter>#<sprungmarke>" --out <ordner>/mess --name <name> [--schritte <json>]
```

- Jeden Planbildschirm der Einheit mit festen Zahlen aufnehmen (Planspiele: `?fast&satz=0#plan=n`). Die Fotos als `blick-01.png`, `blick-02.png`, … in den Materialordner kopieren (nur die Fotos; Text und Messwerte bleiben in `mess`).
- Die Ausgabezeilen und `<name>.json` lesen und gegen die Richtwerte aus dem Regeldokument halten: Wörter, Anteil der Schrift unter 14 px mit Beispielen, Bedienelemente unter dem Fensterrand, Überläufe, leere Diagramme, ungesetzte Formeln, Skriptfehler.
- Jedes Foto selbst ansehen.
- Einen Lauf und einen Bericht mit Bedienschritten aufnehmen (prüft zugleich, ob die Startadresse und der erste Klick für die Prüfer stimmen). Das Werkzeug treibt Animationen über die Uhr an; `{"warte": 1500}` zeigt einen Lauf mittendrin.
- Was nur bei einer Größenänderung des Fensters oder bei echter Bedienung auftritt, findet das Werkzeug nicht (jede Aufnahme lädt die Seite frisch in fester Größe).
- Stichprobe über die Varianten: mindestens zwei weitere Zahlensätze, vor allem solche, die laut `spiele.md` noch niemand angesehen hat.

## 3. Unabhängige Prüfer (ohne Rückfrage)

Je Prüfer ein Agent, Typ `general-purpose`, **nicht** `fork` (ein Fork erbt den Kontext), mit `model: opus` (Entscheid des Autors, 2026-12-21: Die Prüfer arbeiten mit Opus, auch wenn die Sitzung in einem anderen Modell läuft). Alle parallel starten.

1. **Blicktest:** „Lies `<repo>/.claude/skills/spiel-pruefen/pruefauftrag-blick.md` und führe den Prüfauftrag aus. Materialordner: `<ordner>/` (die Bilder `blick-NN.png`; den Unterordner `mess` und alles andere nicht öffnen).“
2. **Durchspielen, Rolle schwach** und 3. **Rolle rechner:** „Lies `<repo>/.claude/skills/spiel-pruefen/pruefauftrag-spielen.md` und führe den Prüfauftrag aus.“ Dazu Rolle, Materialordner (eigener Unterordner je Rolle), Startadresse, erster Klick, Zahl der Entscheidungen und wo die Einheit endet. Die beiden Rollen bekommen verschiedene Zahlensätze.

Den Prüfern nichts über das Spiel, seine Lösung oder die Beobachtungen des Autors sagen.

## 4. Balancing nachrechnen

Während die Prüfer laufen. Die Spiellogik steht ohne DOM am Anfang jedes Spiels und exportiert sich; Vorlage: `scripts/beispiel_balance_velotec.js` (Deno, `~/.deno/bin/deno run --allow-read …`). Über **alle** Varianten der Einheit, je Entscheidung:

- **Meisterungsfenster:** Bereich der Eingaben, die als gut gelten, in Einheiten der Eingabe; gegen Gitter und Schrittweite halten. Ebenso die Toleranzen der Kalkulation.
- **Rechnen gegen Raten:** Ergebnis naheliegender Strategien ohne Rechnung (ganze Zahl, Mitte, Rand, nichts tun, die Falle der Entscheidung). Meistert eine davon in vielen Varianten, trägt der Spielzug nicht.
- **Einsatz:** Abstand zwischen bester und naheliegend schlechter Entscheidung in Spielgeld.
- **Vielfalt:** Spannweite der besten Antwort über die Varianten und Abstand der besten Antworten aufeinanderfolgender Entscheidungen; ob dieselbe Variante direkt wieder gezogen werden kann.
- **Arcade gegen eine Gegenseite:** über den Selbsttest des Spiels die Runde, ab der der spätere Sieger in 90 % der Partien feststeht, und die Siegquote je Trefferquote.

Die Logikprüfung des Spiels (`pruefe_logik`) einmal laufen lassen, wenn sie in dieser Sitzung noch nicht lief.

## 5. Befunde bewerten

- Berichte der Prüfer (`bericht-blick.md`, `bericht-schwach.md`, `bericht-rechner.md`) lesen und jeden Befund selbst prüfen (am Foto, im Code, per Nachrechnung); nicht blind übernehmen.
- Mit den eigenen Messwerten, dem Balancing und den Beobachtungen des Autors zusammenführen. Was mehrere Quellen unabhängig nennen, wiegt am schwersten.
- Streichen, was unter „Entschieden, nicht melden“ fällt, und Geschmacksfragen.
- Abgleich: Welche Beobachtungen des Autors haben die Prüfer gefunden, welche nicht? Wenn nicht: warum (Auftrag, Rolle, Material), und den Prüfauftrag oder das Regeldokument nachschärfen.

## 6. Umsetzen oder berichten

- **Ohne Rückfrage beheben:** klare Fehler (Skriptfehler, falsche Zahl, widersprüchliche Angabe, Tippfehler, unlesbar kleine Pflichttexte), jeweils mit erneuter Aufnahme und, wenn die Logik berührt ist, `pruefe_logik`.
- **Vorschlagen, nicht bauen:** alles, was das Spiel verändert (Auftrag umstellen, Toleranzen, Wertung, neue Fragearten, Animation, Regeln). Im Bericht je Punkt ein konkreter Vorschlag mit Aufwand.
- Offene Befunde nach `docs/plattform/spielberichte/<spiel>-<einheit>.md`: Kopf mit Datum, Stand und geprüften Zahlensätzen; Befunde nach Schwere mit Quelle (Blick, schwach, rechner, Messung, Balancing, Autor); Kennzahlen des Balancings als kleine Tabelle; „Fragen an die Erprobung“. Bei einer Wiederholung Erledigtes streichen.
- „Offen an …“ in `spiele.md` nur ändern, wenn sich dort etwas erledigt hat oder als falsch erweist.

## 7. Übergabe

Kurz: die wichtigsten Befunde (höchstens fünf, das Schwerste zuerst), was behoben wurde, Pfad des Berichts, Abgleich mit den Beobachtungen des Autors in einem Satz, was nur Menschen klären können.

Neue Kriterien oder Entscheidungen ins Regeldokument, nicht in diesen Skill.
