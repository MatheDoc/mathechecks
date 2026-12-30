---
name: plattform-pruefen
description: Die Website mit unabhängigen Prüfern ohne Kontext prüfen, die sie im Browser wie Lernende oder Lehrkräfte benutzen – ein Weg über mehrere Seiten, ein Modul oder ein Lernbereich samt allen Aufgabentexten. Befunde nachstellen, bewerten und berichten. Verwenden, wenn Navigation, Module oder ein Lernbereich getestet, gegengeprüft oder aus Nutzersicht beurteilt werden sollen. Für Planspiele und Arcade-Spiele stattdessen spiel-pruefen.
---
# Plattform prüfen

Aufrufe, je Lauf genau eine Einheit:

- **`weg <rolle>`**: ein Ziel von der Startseite aus erreichen (Rollen im Regeldokument). Zwei Rollen, wenn nichts anderes gesagt ist.
- **`modul <typ>`** (`training`, `test`, `warmup`, `recall`, `feynman`, `video`, `skript`, `uebersicht`): Bedienung und Rückmeldungen an einem Check, gilt dann für alle.
- **`lernbereich <name>`**: Inhalte eines Lernbereichs, darin immer alle Aufgabentexte.

Verbindlich: `docs/plattform/plattform-pruefen.md` (Kriterien, Rollen, „Entschieden, nicht melden“, Berichte).

Rollen: Die **Kontext-KI** führt den Skill aus, kennt Code und Entscheidungen und bewertet. Die **Prüfer** sind frische Instanzen ohne Kontext und sehen nur die Oberfläche bzw. die Texte.

## 1. Vorbereiten

- Schnappschuss bauen, damit parallele Arbeit die Prüfung nicht stört (etwa zwei Minuten, im Hintergrund): `bundle exec jekyll build -d <scratchpad>/pruefung/site`. Nie in `_site` bauen, während eine Vorschau läuft.
- Server im Hintergrund: `python .claude/skills/plattform-pruefen/scripts/web.py <scratchpad>/pruefung/site 4190`
- Je Prüfer ein eigener Browser im Hintergrund: `python .claude/skills/plattform-pruefen/scripts/browser_dienst.py <port> <handy|desktop> <scratchpad>/pruefung/<rolle> http://127.0.0.1:4190` (Ports ab 4180). Er sperrt Anmeldeserver und Statistik; so entstehen keine Testdaten. Mit `tu.py` einen Schritt ausführen und das Bild ansehen, bevor die Prüfer starten.
- Lernbereich: Texte ausgeben mit `python .claude/skills/plattform-pruefen/scripts/texte.py <gebiet>/<lernbereich> <scratchpad>/pruefung/texte`.
- Beobachtungen des Autors notieren, den Prüfern aber nicht verraten: Sie zeigen später, ob die Prüfung taugt.

## 2. Prüfer starten (ohne Rückfrage, parallel)

Typ `general-purpose`, **nicht** `fork`, `model: opus`. Der Aufruf nennt den Prüfauftrag, Rolle und Ziel in der Sprache der Rolle, Port, `<repo>` und Berichtsdatei, sonst nichts über Aufbau, bekannte Mängel oder Lösungen.

| Aufruf | Prüfer | Auftrag |
|---|---|---|
| `weg` | je Rolle einer | `pruefauftrag-weg.md` |
| `modul` | einer am Handy, einer am Laptop | `pruefauftrag-modul.md` |
| `lernbereich` | einer liest alle Aufgabentexte (ab etwa acht Sammlungen zwei), einer arbeitet zwei bis drei Checks im Browser durch | `pruefauftrag-texte.md`, `pruefauftrag-modul.md` |

## 3. Bewerten

- Jeden Befund selbst nachstellen (Bild, Browser, Code, Nachrechnung). Nicht Nachgestelltes kommt nicht in den Bericht.
- Gegen „Entschieden, nicht melden“ halten. Alles andere, was die Prüfer nannten, auch dann aufführen, wenn es verworfen wird, mit Grund. In der Zusammenfassung nichts weglassen, was einen Mangel zeigt, den der Autor kennen sollte.
- Vermutungen zu Motivation und Geschmack werden „Fragen an die Erprobung“.
- Fehlt etwas, das der Autor gesehen hat: Auftrag oder Kriterien nachschärfen.

## 4. Umsetzen oder berichten

- **Ohne Rückfrage beheben:** falsche Zahlen, Tippfehler, holprige Aufgabentexte, kaputte Verweise. Aufgabentexte im Generator ändern, neu exportieren, alle Lösungen unabhängig aus dem Text nachrechnen.
- **Achtung bei neuen Zahlen:** Arbeitsblätter binden Trainingsaufgaben per Nummer ein und bringen eine eigene Lösung mit (`grep -rn "data-ab-training" lernbereiche/<gebiet>/<lb>/arbeitsblatt`). Diese Lösungen neu rechnen und die Blätter rendern.
- **Vorschlagen:** alles, was Bedienung, Wertung oder Aufbau ändert, mit Aufwand.
- Bericht nach `docs/plattform/pruefberichte/<art>-<gegenstand>.md`, nur Offenes; Erledigtes streichen.

## 5. Aufräumen und Übergabe

Eigene Server und Browser über ihre Aufgabe beenden, fremde (Vorschau auf 4001) nie. Übergabe: höchstens fünf Befunde, das Schwerste zuerst, was behoben wurde, Pfad des Berichts, was nur Menschen klären können.

Neue Kriterien und Entscheidungen ins Regeldokument, nicht in diesen Skill.
