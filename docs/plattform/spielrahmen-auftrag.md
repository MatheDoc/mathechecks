# Auftrag: Spielrahmen der Planspiele, erster Inhalt Velotec Spiel 1

Stand 2026-12-23. Vom Autor freigegeben: „Ja, fang mit dem Spielrahmen für Velotec an“. Direkt loslegen; offene Einzelheiten selbst entscheiden und am Ende nennen. Nach dem Umbau die Regeln in die READMEs übernehmen und diese Datei löschen.

## Ziel

Auf der Website gibt es ein neues Planspiel (Velotec, Spiel 1) mit eigener Startseite, Schlössern und Punktestand. Darin laufen Preiskampf und Das Patent, die heute Einzelseiten sind. Der Rahmen ist so gebaut, dass Lehrjahr und Aluminium und später Bude, Außenposten, Deadstock und Velotec Spiel 2 nur noch Kapitel und Texte mitbringen.

Nicht Teil des Auftrags: neue Kapitel, Änderungen an Fragen, Zahlen oder Wertung der beiden Kapitel, Umbau der übrigen Planspiele, neue Avatare und Kulissen.

## Vorher lesen

- `spiele-kapitelmuster.md`: Regeln, vor allem „Hilfen und Weiterkommen“ (Schlösser), „Punkte“, „Umstellung der Planspiele“
- `velotec-kapitelplan.md`: Stufen und Kapitel von Spiel 1, Festlegungen
- `docs/prototypen/kapitel-baustein/README.md`: Baustein und Prüfskripte
- `planspiele/README.md`: „Ein Planspiel aufnehmen“, „Kasse und Aufstieg“
- `spiele.md`: „Speicherung: Browser und Konto“
- Code: `kapitel.js`, `planspiele/kasse.js`, `assets/js/spielstand.js`

## Was heute im Weg steht

- `kapitel.js` hält eine eigene Startseite je Kapitel (`home`, zugleich die Auswahl), ein eigenes Guthaben von 500 je Kapitel und den Stand in `localStorage` (`schluessel`), am Spielstand der Plattform vorbei.
- Aus der Bilanz führt der Knopf nur zurück zur Auswahl desselben Kapitels.
- `kasse.js` kennt Beträge in Spielwährung, „gemeistert“ und „bisher 60 %“. Bude, Deadstock, Außenposten und das alte Velotec brauchen das weiter unverändert.

## Zu bauen

1. **Umzug:** Baustein, `velotec-gemeinsam`, `velotec-preiskampf` und `velotec-patent` nach `planspiele/`, mit `git mv`, nicht kopieren. Die Prototypen Abendshow und Zwei Funksprüche bleiben in `docs/prototypen/` und müssen mit angepassten Pfaden weiterlaufen. Prüfskripte und Verweise in den Dokumenten mitziehen. Prüfdateien nicht veröffentlichen: `exclude` in `_config.yml` prüfen, auch für tiefere Ordner; danach in `_site/` nachsehen.
2. **Startseite des Spiels:** Stufen Werkstatt und Betrieb, Kapitelkarten, Schlösser, Punktestand, „← Planspiele“. Lehrjahr und Aluminium zeigen „folgt“, zählen nicht zur Kette und sperren nichts. Heute heißt die Kette also: Preiskampf, dann Das Patent. Die Produktwahl bleibt der Anfang eines Kapitels.
3. **Punkte:** Startguthaben 500 einmal je Spiel, dazu je Kapitel das beste Ergebnis (über alle Produkte). Auch die Anzeige im Kapitel und der Satz auf der Auswahl müssen dazu passen.
4. **Speichern:** über `Kasse`/`Spielstand`, mit Konto also in `format_runs`. Ein Lauf wird an der Bilanz gemeldet, genau einmal, nicht bei Sprungmarken und nicht bei Abbruch. „Abgeschlossen“ heißt: Bilanz erreicht, egal mit wie vielen Punkten, auch bei negativem Ergebnis. Den letzten Fall je Kapitel weiter im Browser halten. Alte Prototypstände nicht übernehmen.
5. **`kasse.js`:** eine zweite Art Spiel (Punkte, „abgeschlossen“), die bisherige bleibt. Der bisherige `anteil` schneidet bei 0 ab; für das beste Ergebnis zählt hier die Punktzahl. `?frei` gilt auch für das neue Spiel.
6. **Bilanz:** weiter zum nächsten Kapitel, zurück zur Übersicht, noch einmal. Links ins Training zu den Checks des Kapitels, wenn Aufgaben nicht allein gelöst wurden (bisherige Regel: nur in der Bilanz, neuer Tab; im alten Velotec heißt die Funktion `lernLink`).
7. **Seite `/planspiele/`:** Kachel und Beschreibung für das neue Spiel. Das alte „Velotec führen“ bleibt daneben online, bis seine Kapitel ersetzt sind, und ist als alte Fassung erkennbar.

## Vorschläge, von denen abgewichen werden darf

- Technische Kennung und Ordner `velotec-1` (Format `planspiel:velotec-1`), unabhängig vom Anzeigenamen, weil der noch offen ist. Neue Kennung statt `velotec`, damit alte Stände nicht umgedeutet werden. Kapitel-`key`: `preiskampf`, `patent`, später `lehrjahr`, `aluminium`.
- Anzeigename vorläufig „Velotec: Gründerjahre“ (vom Autor nicht bestätigt, am Ende nennen).
- Je Kapitel weiter eine eigene Seite unter dem Spielordner. So bleiben Doppelklick, Sprungmarken und Prüfskripte erhalten, und Kapitel stören sich nicht.
- Ein gesperrtes Kapitel, das direkt über seine Adresse aufgerufen wird, führt zur Übersicht; Sprungmarken und `?frei` umgehen das.

## Prüfen

- Ausgangsstand vor dem Umbau: Logik von Preiskampf, Abendshow und Zwei Funksprüche je 2 160 Partien, Das Patent 900 je Modell, überall 0 Fehler. `pruefe_bild.py` für alle vier Kapitel ohne Befund bei höchstens 768 px. Danach muss dasselbe herauskommen.
- Neu zu prüfen: Startseite (leer, teilweise, alles abgeschlossen, Minusstand), Schloss öffnet nach der Bilanz mit schlechtem Ergebnis, Stand übersteht Neuladen, bestes Ergebnis zählt bei Wiederholung, eine Bilanz ergibt eine Zeile, Sprungmarken melden nichts.
- `bundle exec jekyll build`, dann über einen lokalen Server spielen, auch die Links ins Training. Außerdem per Doppelklick öffnen.
- Die vier alten Planspiele laden ohne Fehler, ihre Schlösser und Stände sind unverändert.
- Abgleich mit einem echten Konto lässt sich ohne Zugang nicht prüfen; das am Ende sagen.
- Edge ohne Fenster: höchstens drei Fenster zugleich, eigene Prozesse danach beenden. Node fehlt, Deno liegt unter `~/.deno/bin/deno`. Keine Bildschirmfotos an den Autor, er klickt selbst.

## Danach

`spiele-kapitelmuster.md` („Umstellung der Planspiele“), `velotec-kapitelplan.md` und `planspiele/README.md` nachziehen. Nächster Schritt ist das Lehrjahr im neuen Rahmen. Nichts committen ohne Auftrag.
