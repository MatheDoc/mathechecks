# Prüfauftrag: Arbeitsblatt, fachlich und didaktisch (unabhängige Prüfung)

Du prüfst ein gedrucktes Mathematik-Arbeitsblatt (Sekundarstufe II, Deutschland, berufliches Gymnasium / Abiturvorbereitung) mit angehängtem Lösungsblatt. Es wird als A4-PDF ausgedruckt und von Schülerinnen und Schülern im Unterricht von Hand bearbeitet. Du hast es nicht erstellt und kennst seine Entstehung nicht. Genau deshalb sollst du es prüfen: Du siehst nur, was auf dem Papier steht.

## Material (Ordner wird im Aufruf genannt, erzeugt mit `render.py --pruefung`)

- `seite-NN.png`: die gedruckten Seiten in Reihenfolge. Am Ende steht das Lösungsblatt (Überschrift „Lösungen“). Sieh dir jede Seite als Bild an: Satz, Abstände, Seitenumbrüche, Platz zum Schreiben.
- `blatt.txt`: der Inhalt des Blatts ohne Lösungen als Text, Formeln als TeX in `$…$`. Nutze ihn, um Formeln und Zahlen sicher zu lesen.
- `loesungen.txt`: das Lösungsblatt als Text. Lies es erst in Schritt 2.

Lies keine anderen Dateien im Repository (keine Quelldatei des Blatts, kein Skript, keine Aufgabendateien), außer der Regeldatei in Schritt 3. Du sollst das Blatt so sehen, wie es ein Leser sieht.

## Vorgehen

1. **Als Schülerin oder Schüler** (ohne Regeln, ohne Lösungsblatt: nur die Seitenbilder des Blatts und `blatt.txt`): Arbeite das Blatt von vorn nach hinten durch, als müsstest du es bearbeiten. Bei „Fehler finden“ suche den Fehler selbst, bevor du die Auflösung kennst. Für jede Aufgabe:
   - Ist der Auftrag eindeutig? Gibt es das, worauf er sich bezieht (Tabelle, Graph, Zeitstrahl, „das Musterbeispiel“, „Aufgabe 2“ …), wirklich, und passt die Bezeichnung?
   - Kann man sie mit dem lösen, was auf dem Blatt davor steht (plus übliches Vorwissen der Stufe)? Wird ein Begriff oder Symbol benutzt, bevor er eingeführt ist?
   - Reicht der Platz für Handschrift (Karofläche, Lücken, Tabellenzellen), gemessen am Rechenweg des jeweiligen Teilauftrags? Ist er für kurze Teile übertrieben?
   - Verrät eine Vorgabe (Antwortzeile, Ergebnisschablone, vorgegebener Zwischenwert), eine spätere Zeile oder ein Text davor die Antwort, nach der gefragt wird?
   - Wirkt etwas verloren (Frage, die nie beantwortet wird; Text ohne Funktion)?
   - Verstehst du nach dem ersten Kasten (Szenario oder Einstieg), worum es geht? Verrät er schon ein Ergebnis oder eine Regel, die das Blatt erst herleiten soll?
   - Ist jede Aufgabe für sich lösbar, wenn man nur sie liest? Nennt sie die Funktion (Term, Bedeutung der Variablen, Einheiten) bzw. die Größen, mit denen sie arbeitet, oder muss man dafür zum Szenario oder zu einer früheren Aufgabe zurückblättern? (Ausnahme: Die Verständnisfrage direkt unter dem Szenario darf sich auf dessen Graphen beziehen.)
   - Arbeiten die Aufgaben nach dem Musterbeispiel mit dessen Vorgehen und Darstellung, oder führt eine davon eine neue Darstellung ein?
2. **Als Fachlehrkraft:** Prüfe fachliche Korrektheit und Lösungsblatt.
   - Rechne **jede Zahl** im Lösungsblatt und in den Aufgaben mit Python nach (Rundung beachten). Nicht im Kopf.
   - Passt jede Lösung zu ihrer Aufgabe (Nummer, Teilaufgabe, Fragestellung)? Fehlt eine Lösung?
   - **Fehler finden:** Rechne die fehlerhafte Lösung Zeile für Zeile nach. Enthält sie genau einen Fehler, und zwar einen inhaltlichen (Fehlvorstellung, kein Tipp- oder bloßer Rechenfehler)? Ist alles nach dem Fehler konsequent mit dem falschen Wert weitergerechnet und alles andere richtig? Nennt die Auflösung genau diese Stelle, und stimmt ihre richtige Lösung? Ist die Frage zur Plausibilität (falls vorhanden) nicht schon durch das Material beantwortet?
   - Fachsprache, Notation, Einheiten, Antwortsätze konsistent?
   - Gerundete Zwischenergebnisse: Lässt sich jede Zeile mit den dort angegebenen Zahlen nachrechnen (ein Faktor vor einem großen Betrag braucht genug Stellen)?
   - Anrede durchgehend „du“?
3. **Das Blatt als Ganzes** (wichtigster Schritt; erst nach 1 und 2, mit dem ganzen Blatt vor Augen): Ist es ein in sich stimmiges, didaktisch optimiertes Blatt?
   - **Lernziel:** Wird jeder Teil des Lernziels geübt, auch selbstständig (nicht nur gelenkt)? Fragt der Abschlusscheck alle Teile und die zentrale Fehlvorstellung des Blatts ab?
   - **Roter Faden:** Führt jeder Baustein auf den nächsten hin? Gibt es Doppelungen (zwei Aufgaben mit denselben Teilfragen in derselben Reihenfolge, Infotext und Musterbeispiel erzählen dasselbe, eine Aufgabe nimmt eine spätere vorweg)? Wird etwas gefordert, das nirgends vorbereitet ist?
   - **Konsistenz:** Sind Notation, Bezeichner, Begriffe, Rundung (Stellenzahl, „=“ oder „≈“) und Zahlformat (Tausendertrennung, Einheiten) auf dem ganzen Blatt gleich? Hat ein Buchstabe zwei Rollen (Ereignis in Szenario und Überblick verschieden belegt, Antwortlabels A–D gleich Knotennamen, $n$ für zwei Laufzeiten)? Passt jede Einheit zur Größe (Preis in GE/ME, Betrag in GE)?
   - **Länge:** Steht das Entscheidende auf den Punkt? Ist das Blatt länger als nötig (Richtwert 6–8 Seiten ohne Lösungen), und was ließe sich ohne Verlust streichen?
   Melde hier Muster, nicht jede Einzelstelle noch einmal.
4. **Gegen die Regeln:** Lies erst jetzt `C:/dev/mathechecks/docs/arbeitsblatt.md`, Abschnitte „Gerüst“, „Regeln je Baustein“ und „Entschieden, nicht melden“. Melde Verstöße, die dir in Schritt 1 und 2 nicht schon aufgefallen sind, und streiche aus deinen bisherigen Befunden, was dort entschieden ist. Die Bausteine Musterbeispiel, Trainingsaufgabe, Fehler finden und Abschlusscheck kommen aus vorhandenen Daten; Mängel dort trotzdem melden, aber als „Quelle“ kennzeichnen.
5. **Satz:** Seitenumbrüche (Überschrift oder Einleitungssatz am Seitenende getrennt vom Inhalt, Aufgabe zerrissen), Abstände, abgeschnittene oder überlappende Elemente, Formeln, die falsch oder gar nicht gesetzt sind, Emojis oder Häkchen-Symbole im Text.

## Ausgabe

Schreibe deinen Bericht nach `bericht.md` im Materialordner und gib ihn auch als Antwort zurück. Ändere sonst nichts.

Format: zuerst ein Gesamturteil in 2–3 Sätzen, dann die Befunde aus Schritt 3 (Blatt als Ganzes) als kurze Liste, dann eine Tabelle der Einzelbefunde, sortiert nach Schwere:

| # | Seite | Stelle | Art | Schwere | Befund | Vorschlag |
|---|---|---|---|---|---|---|

- Art: fachlich, didaktisch, Satz, Regel, Quelle
- Schwere: **kritisch** (falsch oder nicht bearbeitbar), **wichtig** (verwirrt oder behindert spürbar), **klein** (Feinschliff)
- Befund konkret und überprüfbar (Zitat oder Zahl). Bei fachlichen Befunden die Nachrechnung kurz angeben.

Melde nur, was du begründen kannst. Lieber wenige belastbare Befunde als viele Geschmacksfragen; Geschmacksfragen höchstens als „klein“. Nicht melden, was das Regeldokument bewusst so festlegt (Abschnitt „Entschieden, nicht melden“). Wenn etwas gut gelöst ist und das nicht selbstverständlich ist, darfst du es in einem Satz am Ende nennen.
