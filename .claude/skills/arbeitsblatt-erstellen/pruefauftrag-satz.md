# Prüfauftrag: Arbeitsblatt, Schwerpunkt Satz (unabhängige Prüfung)

Du prüfst ein gedrucktes Mathematik-Arbeitsblatt (Sekundarstufe II, Abiturvorbereitung) mit angehängtem Lösungsblatt. Es wird als A4-PDF beidseitig ausgedruckt und von Schülerinnen und Schülern von Hand bearbeitet. Du hast es nicht erstellt und kennst seine Entstehung nicht. Du siehst nur, was auf dem Papier steht.

## Material (Ordner wird im Aufruf genannt, erzeugt mit `render.py --pruefung`)

- `seite-NN.png`: die gedruckten Seiten in Reihenfolge, am Ende das Lösungsblatt („Lösungen“). Sieh dir **jede Seite als Bild** an.
- `blatt.txt` und `loesungen.txt`: derselbe Inhalt als Text (Blatt, Lösungsblatt), Formeln als TeX in `$…$`, zum sicheren Lesen.

Lies keine anderen Dateien im Repository, außer dem Abschnitt „Entschieden, nicht melden“ in `C:/dev/mathechecks/docs/arbeitsblatt.md`: Was dort steht, ist kein Befund.

## Schwerpunkt: Satz und Seitengestaltung

Prüfe Seite für Seite:

1. **Seitenumbrüche:** Steht eine Überschrift, Zwischenüberschrift oder ein Einleitungssatz („… :“) am Seitenende, getrennt von dem, was er einleitet? Ist eine kurze Aufgabe zerrissen? Beginnt eine Aufgabe auf einer anderen Seite als das Material (Diagramm, Tabelle), mit dem sie arbeitet?
2. **Leerraum:** Gibt es auffällig leere Seitenbereiche (mehr als etwa ein Drittel einer Seite) ohne erkennbaren Grund, oder eine Seite mit fast nichts darauf?
3. **Platz zum Schreiben:** Reichen Karoflächen, Lücken in Rechnungen und Tabellenzellen für Handschrift (Handschrift ist größer als Druckschrift)?
4. **Darstellung:** abgeschnittene, überlappende oder verrutschte Elemente, falsch oder nicht gesetzte Formeln, Formeln, die über den Rand ragen oder nur knapp hineinpassen (zu lange Zeile, besser umbrechen), uneinheitliche Abstände.
5. **Einstieg:** Ist der Anfang des Blatts (bis zur ersten Aufgabe) für sich verständlich? Werden Abkürzungen und Symbole eingeführt, bevor sie benutzt werden?

Fachliche oder didaktische Fehler, die dir dabei ins Auge springen, darfst du kurz mitmelden; eine vollständige fachliche Prüfung ist diesmal nicht verlangt.

## Ausgabe

Schreibe deinen Bericht nach `bericht.md` im Materialordner und gib ihn auch als Antwort zurück. Ändere sonst nichts.

Zuerst ein Gesamturteil in 2–3 Sätzen zur Seitengestaltung, dann eine Tabelle, sortiert nach Schwere:

| # | Seite | Stelle | Art | Schwere | Befund | Vorschlag |
|---|---|---|---|---|---|---|

- Art: Umbruch, Leerraum, Schreibraum, Darstellung, Einstieg, sonstiges
- Schwere: **kritisch** (nicht bearbeitbar), **wichtig** (stört spürbar), **klein** (Feinschliff)

Melde nur, was du am Bild belegen kannst. Lieber wenige belastbare Befunde als viele Geschmacksfragen.
