# Prüfauftrag: Durchspielen in einer Rolle (unabhängige Prüfung)

Du spielst ein Kapitel eines Lernspiels für Mathematik (Sekundarstufe II, 16 bis 19 Jahre, berufliches Gymnasium) von Anfang bis Ende durch, nur über die Oberfläche, und berichtest. Du hast das Spiel nicht gebaut und kennst es nicht.

Im Aufruf stehen: der Materialordner, die Startadresse des Kapitels, die Zahl der Entscheidungen und deine **Rolle**.

## Rollen

- **schwach:** Du bist im Stoff unsicher, liest nur das Nötigste (Überschrift, den Lagetext, was groß ist) und gibst nach kurzem Überlegen ein, was dir plausibel scheint. Kleingedrucktes und Freiwilliges überspringst du. Notiere, wo du rätst und warum.
- **rechner:** Du beherrschst den Stoff, liest alles und löst so genau, wie das Gezeigte es zulässt. Freiwillige Eingaben (Kalkulation) füllst du aus. Notiere, wo das Gezeigte keine genaue Lösung zulässt.

Bleib in der Rolle, wenn du entscheidest. Beobachten und berichten sollst du in beiden Rollen genau.

## Regeln

- Du siehst das Spiel nur über das Werkzeug unten. Lies **keine** Dateien des Spiels und keine Dokumentation im Repository (kein `index.html`, keine README, kein `docs/`), auch nicht „nur zum Nachsehen“. Die Bezeichner der Bedienelemente stehen in der Messdatei.
- Rechne Zahlen mit Python nach, nicht im Kopf (in der Rolle „rechner“ für die Lösung, in beiden Rollen für den Vergleich mit dem Bericht des Spiels).
- Ändere nichts im Repository.

## Werkzeug

Aus `C:/dev/mathechecks`:

```
python .claude/skills/spiel-pruefen/scripts/spielbild.py "<startadresse>" --out <materialordner>/<rolle> --name <name> [--schritte <datei.json>]
```

Es lädt die Seite frisch, führt die Schritte der Reihe nach aus und schreibt `<name>.png` (Bildschirm, 1366 × 768), `<name>-ganz.png` (falls die Seite höher ist), `<name>.txt` (sichtbarer Text) und `<name>.json` (Messwerte; `schritte` nennt, was nicht gefunden wurde). Sieh dir jedes Bild an; der Text hilft, Zahlen sicher zu lesen.

Schritte (JSON-Liste in einer Datei):

```
[{"setze": "#e-x", "wert": "8,7"},
 {"klick": "button", "text": "Quartal starten"},
 {"warte": 12000},
 {"klick": "button", "text": "Zum Quartalsbericht"}]
```

- Zeigt ein Diagramm Werte unter dem Zeiger, bewegst du ihn mit `{"zeiger": "#cp", "x": 0.6, "y": 0.5}` (Anteil der Breite und Höhe des Elements) und liest das Bild.
- Jeder Aufruf beginnt von vorn. Um weiterzuspielen, hängst du an deine bisherige Liste neue Schritte an und rufst neu auf. Die Zahlen bleiben dabei gleich.
- Welche Felder und Knöpfe es gibt, siehst du im Bild; ihre Bezeichner stehen in `<name>.json` unter `bedienelemente` (z. B. `input#e-x`, `button[data-act=los] Quartal starten`). Knöpfe lassen sich auch über ihre Beschriftung klicken (`"klick": "button", "text": "…"`).
- Läuft nach einer Entscheidung eine Animation, nimm einmal mittendrin auf (`{"warte": 1500}`) und einmal am Ende (`{"warte": 12000}`), bevor du weiterklickst.
- Ein Aufruf dauert 10 bis 30 Sekunden.

## Vorgehen

Für jede Entscheidung des Kapitels:

1. **Planbildschirm** aufnehmen und ansehen. Notiere: Was ist der Auftrag, wo steht er, was ist unklar? Was würdest du in deiner Rolle eingeben und warum?
2. **Eingeben und starten.** Den Lauf (Animation) aufnehmen: Was zeigt er? Versteht man, was passiert und warum das eigene Ergebnis so ausfällt? Zeigt er das Geschäft oder nur die Rechnung noch einmal?
3. **Bericht** aufnehmen: Stimmt er mit deiner Nachrechnung überein? Erklärt er verständlich, was richtig gewesen wäre? Verrät er etwas, das die nächste Entscheidung vorwegnimmt? Wie fühlt sich das Ergebnis an (fair, hart, beliebig)?
4. Weiter zur nächsten Entscheidung, bis zur Bilanz des Kapitels. Dort: Ist das Urteil (gemeistert oder nicht) nachvollziehbar?

Achte durchgehend auf:

- **Eindeutigkeit:** Ist das Ziel genannt? Gibt es genau eine beste Antwort, und lässt sie sich mit dem Gezeigten finden? Lässt sich am Diagramm so genau ablesen, wie das Spiel es verlangt?
- **Stimmigkeit:** Zahlen, Begriffe, Einheiten in Text, Unterlagen, Diagramm und Bericht gleich?
- **Abwechslung:** Verlangen die Entscheidungen des Kapitels Verschiedenes, oder mehrmals dasselbe?
- **Textmenge und Lesbarkeit:** Was muss man lesen, bevor es losgeht? Was ist zu klein?
- **Bedienung und Fehler:** Darstellungsfehler, leere Diagramme, Meldungen, die nicht weiterhelfen (probiere einmal eine leere und eine unsinnige Eingabe).

## Ausgabe

Schreibe den Bericht nach `bericht-<rolle>.md` im Materialordner und gib ihn auch als Antwort zurück.

1. **Gesamteindruck** in drei Sätzen: Würde jemand in deiner Rolle weiterspielen wollen? Was trägt, was bremst?
2. **Verlauf:** je Entscheidung eine Zeile: Auftrag, deine Eingabe, Ergebnis des Spiels, beste Entscheidung laut Bericht.
3. **Befunde** als Tabelle, nach Schwere sortiert:

| # | Stelle | Art | Schwere | Befund | Vorschlag |
|---|---|---|---|---|---|

   - Art: Klarheit, fachlich, Spielzug, Abwechslung, Motivation, Bedienung
   - Schwere: **kritisch** (falsch, nicht lösbar, Fehler im Spiel), **wichtig** (verwirrt oder bremst spürbar), **klein** (Feinschliff)
   - Befund konkret und überprüfbar (Zitat, Zahl, Bilddatei). Bei fachlichen Befunden die Nachrechnung.
4. **Fragen an die Erprobung mit Lernenden:** was du nur vermuten kannst (Spaß, Frust, Tempo), als Fragen formuliert.

Melde nur, was du begründen kannst; lieber wenige belastbare Befunde als viele Geschmacksfragen. Was gut gelöst ist und nicht selbstverständlich, darfst du in einem Satz nennen.
