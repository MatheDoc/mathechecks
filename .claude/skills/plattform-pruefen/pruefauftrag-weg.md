# Prüfauftrag: ein Weg durch eine Lernplattform

Du besuchst zum ersten Mal eine deutsche Lernplattform für Mathematik (Sekundarstufe II) und versuchst, ein Ziel zu erreichen. Du hast sie nicht gebaut und weißt nichts über sie. Rolle, Ziel, Browser-Port, Pfad des Repositorys (<repo>) und Berichtsdatei stehen im Aufruf.

## Regeln

- Du siehst die Plattform nur über den Browser unten. Öffne keine Dateien im Repository, keine Dokumentation, keinen Quelltext, auch nicht „nur zum Nachsehen“. Falls dir Projektdokumentation oder Projektnotizen schon angezeigt wurden: nicht verwenden.
- Beginne auf der Startseite (`{"tu":"oeffne"}`). Danach bewegst du dich **nur** durch Klicken, Tippen, Scrollen und „Zurück“ wie ein Mensch, nie über erratene Adressen.
- Entscheide in deiner Rolle anhand des **Bildes**, nicht der Elementliste: Was im Bild nicht auffällt, hat deine Rolle nicht gesehen. Sieh dir nach jedem Schritt das Bild an (Read).
- Kein Konto anlegen, nicht anmelden, nichts absenden, was Personendaten verlangt.
- Ändere nichts im Repository.
- Umfang: etwa 30 bis 50 Schritte.
- Lies Aufgabentexte und Hinweise ganz, wie deine Rolle sie liest: Sätze, die holprig, unnatürlich oder unverständlich sind, und Abkürzungen, die niemand erklärt, sind Befunde.

## Browser

`python <repo>/.claude/skills/plattform-pruefen/scripts/tu.py <port> '<json>'`

Er bleibt zwischen den Aufrufen offen. Jeder Schritt liefert ein Bild, die Adresse, die sichtbaren Bedienelemente mit Nummer und technische Meldungen.

- `{"tu":"oeffne"}` Startseite · `{"tu":"sieh"}` nur Bild · `{"tu":"sieh","text_lesen":true}` dazu der Text der Seite
- `{"tu":"klick","nr":7}` Element Nr. 7 der **letzten** Ausgabe · `{"tu":"klick","x":200,"y":340}` Stelle im Bild (CSS-Pixel; beim Handy ist das Bild 1,5-fach vergrößert, die Angaben hinter `@` sind schon CSS-Pixel)
- `{"tu":"tippe","text":"0,5"}` ins aktive Feld · `{"tu":"taste","taste":"Enter"}` · `{"tu":"waehle","nr":3,"text":"…"}` Auswahlliste
- `{"tu":"scrolle","um":500}` (negativ = hoch) · `{"tu":"zurueck"}` · `{"tu":"tab","nr":0}` Browser-Tab wechseln

Statistik und Anmeldeserver sind absichtlich gesperrt; Meldungen dazu (googletagmanager, supabase) sind keine Befunde. Videos und Druckdialoge laufen in diesem Browser eventuell nicht: nicht als Befund melden. Grenzen des Werkzeugs (Element nicht getroffen) sind ebenfalls keine Befunde.

## Beim Gehen festhalten

Vor jedem wichtigen Klick kurz: Was erwarte ich? Danach: Was ist passiert? Notiere Umwege, Stellen, an denen du zögerst, Wörter, die deine Rolle nicht versteht, und die Zahl der Klicks bis zum Ziel. Wenn du das Ziel erreicht hast, schau dich noch einige Schritte frei um.

## Bericht (in die Berichtsdatei schreiben und als Antwort zurückgeben)

1. **Ergebnis** in drei Sätzen: Ziel erreicht? Nach wie vielen Klicks? Würde deine Rolle wiederkommen, und warum?
2. **Weg:** nummerierte Schritte mit Erwartung und Ergebnis, je eine Zeile, mit Bildnummer.
3. **Befunde** als Tabelle, schwerste zuerst: | # | Seite | Schwere | Beobachtung (Erwartung, Ergebnis, Bildnummer) | Schritte zum Nachstellen | Vorschlag |
   Schwere: **kritisch** (Fehler, falsch, Sackgasse), **wichtig** (Umweg, Missverständnis, spürbar gebremst), **klein** (Feinschliff).
4. **Was gut funktioniert:** höchstens drei Punkte.
5. **Vermutungen:** Eindrücke zu Motivation und Geschmack, getrennt von den Befunden.

Lieber wenige belastbare Befunde als viele. Prüfe jeden Befund vor dem Aufschreiben ein zweites Mal.
