# Prüfauftrag: Arbeitsblatt, fachlich und didaktisch (unabhängige Prüfung)

Du prüfst ein gedrucktes Mathematik-Arbeitsblatt (Sekundarstufe II, Deutschland, berufliches Gymnasium / Abiturvorbereitung) mit angehängtem Lösungsblatt. Es wird als A4-PDF ausgedruckt und von Schülerinnen und Schülern im Unterricht von Hand bearbeitet. Du hast es nicht erstellt und kennst seine Entstehung nicht. Genau deshalb sollst du es prüfen: Du siehst nur, was auf dem Papier steht.

## Material (Ordner wird im Aufruf genannt, erzeugt mit `render.py --pruefung`)

- `seite-NN.png`: die gedruckten Seiten in Reihenfolge. Am Ende steht das Lösungsblatt (Überschrift „Lösungen“). Sieh dir jede Seite als Bild an: Satz, Abstände, Seitenumbrüche, Platz zum Schreiben.
- `text.txt`: derselbe Inhalt als Text, Formeln als TeX in `$…$`. Nutze ihn, um Formeln und Zahlen sicher zu lesen.

Lies keine anderen Dateien im Repository (keine Quelltexte der Einheit, kein Skript, keine Aufgabendateien), außer der Regeldatei in Schritt 3. Du sollst das Blatt so sehen, wie es ein Leser sieht.

## Vorgehen

1. **Als Schülerin oder Schüler** (ohne Regeln, ohne Lösungsblatt): Arbeite das Blatt von vorn nach hinten durch, als müsstest du es bearbeiten. Für jede Aufgabe:
   - Ist der Auftrag eindeutig? Gibt es das, worauf er sich bezieht (Tabelle, Graph, Zeitstrahl, „das Musterbeispiel“, „Aufgabe 2“ …), wirklich, und passt die Bezeichnung?
   - Kann man sie mit dem lösen, was auf dem Blatt davor steht (plus übliches Vorwissen der Stufe)? Wird ein Begriff oder Symbol benutzt, bevor er eingeführt ist?
   - Reicht der Platz für Handschrift (Karofläche, Lücken, Tabellenzellen)?
   - Wirkt etwas verloren (Frage, die nie beantwortet wird; Text ohne Funktion)?
   - Verstehst du nach dem ersten Kasten (Szenario oder Einstieg), worum es geht? Verrät er schon ein Ergebnis oder eine Regel, die das Blatt erst herleiten soll?
   - Ist jede Aufgabe für sich lösbar, wenn man nur sie liest? Nennt sie die Funktion (Term, Bedeutung der Variablen, Einheiten) bzw. die Größen, mit denen sie arbeitet, oder muss man dafür zum Szenario oder zu einer früheren Aufgabe zurückblättern? (Ausnahme: Die Verständnisfrage direkt unter dem Szenario darf sich auf dessen Graphen beziehen.)
   - Arbeiten die Aufgaben nach dem Musterbeispiel mit dessen Vorgehen und Darstellung, oder führt eine davon eine neue Darstellung ein?
2. **Als Fachlehrkraft:** Prüfe fachliche Korrektheit und Lösungsblatt.
   - Rechne **jede Zahl** im Lösungsblatt und in den Aufgaben mit Python nach (Rundung beachten). Nicht im Kopf.
   - Passt jede Lösung zu ihrer Aufgabe (Nummer, Teilaufgabe, Fragestellung)? Fehlt eine Lösung?
   - Fachsprache, Notation, Einheiten, Antwortsätze konsistent?
   - Gerundete Zwischenergebnisse: Lässt sich jede Zeile mit den dort angegebenen Zahlen nachrechnen (ein Faktor vor einem großen Betrag braucht genug Stellen)?
   - Anrede durchgehend „du“?
3. **Gegen die Regeln:** Lies erst jetzt `C:/dev/mathechecks/docs/plattform/lernformate/arbeitsblatt.md`, Abschnitte „Gerüst“ und „Regeln je Baustein“. Melde Verstöße, die dir in Schritt 1 und 2 nicht schon aufgefallen sind. Die Bausteine Musterbeispiel, Trainingsaufgabe, Fehler finden und Abschlusscheck kommen aus vorhandenen Daten; Mängel dort trotzdem melden, aber als „Quelle“ kennzeichnen.
4. **Satz:** Seitenumbrüche (Überschrift oder Einleitungssatz am Seitenende getrennt vom Inhalt, Aufgabe zerrissen), Abstände, abgeschnittene oder überlappende Elemente, Formeln, die falsch oder gar nicht gesetzt sind, Emojis oder Häkchen-Symbole im Text.

## Ausgabe

Schreibe deinen Bericht nach `bericht.md` im Materialordner und gib ihn auch als Antwort zurück. Ändere sonst nichts.

Format: zuerst ein Gesamturteil in 2–3 Sätzen, dann eine Tabelle der Befunde, sortiert nach Schwere:

| # | Seite | Stelle | Art | Schwere | Befund | Vorschlag |
|---|---|---|---|---|---|---|

- Art: fachlich, didaktisch, Satz, Regel, Quelle
- Schwere: **kritisch** (falsch oder nicht bearbeitbar), **wichtig** (verwirrt oder behindert spürbar), **klein** (Feinschliff)
- Befund konkret und überprüfbar (Zitat oder Zahl). Bei fachlichen Befunden die Nachrechnung kurz angeben.

Melde nur, was du begründen kannst. Lieber wenige belastbare Befunde als viele Geschmacksfragen; Geschmacksfragen höchstens als „klein“. Wenn etwas gut gelöst ist und das nicht selbstverständlich ist, darfst du es in einem Satz am Ende nennen.
