# Probeklausur

Aufgaben und Werkzeug für das Lernformat Probeklausur. Konzept und Entscheidungen: `docs/plattform/lernformate/probeklausur.md`.

## Stand

2027-01-02: 544 Aufgaben der Fassung `waldkante` zu allen 21 Lernbereichen. Die Abnahme durch den Fachautor steht aus. Die Seite ist seit 2026-12-31 online (`/probeklausur/`, Link in der Leiste) und als Testversion gekennzeichnet. Wo sie endgültig hingehört, ist offen. Neue Aufgaben erscheinen nach `python bauen.py` (schreibt `daten.js`), Commit und Push. Lokal ansehen: Vorschau `vorschau` in `.claude/launch.json`.

| Präfix | Lernbereich | Präfix | Lernbereich |
|---|---|---|---|
| `a`, `b` | Ganzrationale ökonomische Funktionen (ohne Präfix davor, z. B. `a1`) | `v` | Binomialverteilung |
| `q` | Quadratische Funktionen | `h` | Hypothesentests |
| `k` | Ertragsgesetzliche Kostenfunktionen | `w` | Bedingte Wahrscheinlichkeiten |
| `l` | Produktlebenszyklus | `z` | Mehrstufige Zufallsexperimente |
| `m` | Mehrstufige Produktionsprozesse | `g` | Marktgleichgewicht, Grundlagen |
| `d` | Differentialrechnung ganzrationaler Funktionen | `r` | Marktgleichgewicht, Vertiefung |
| `t` | Matrizenrechnung | `x` | Zufallsgrößen |
| `s` | Lineare Gleichungssysteme | `n` | Regression |
| `y` | Lineare Funktionen | `e` | Zufallsexperimente und Wahrscheinlichkeiten |
| `f` | Finanzmathematik (Zinseszins-, Renten- und Tilgungsrechnung) | | |

Dateiname: Präfix, Teil, Nummer, Kurzname (`rb3-neoprenanzug.yml` = Vertiefung, Teil B, Aufgabe 3).

Damit ist jeder Lernbereich abgedeckt.

## Varianten für einen Lernbereich schreiben

Stand 2027-01-01: Alle Lernbereiche haben Aufgaben, jetzt geht es um Auswahl, damit sich Klausuren unterscheiden und Aufgaben austauschen lassen. Je Sitzung ein Lernbereich, nacheinander im Hauptordner: Alle Sitzungen ändern `daten.js` und `bauen.py`, und in getrennten Arbeitskopien fehlen die privaten Musterprüfungen.

**Ziel:** je Check mindestens drei Aufgaben in jedem Teil, in den er gehört (`python bedarf.py <lernbereich>`), dazu zwei bis drei feste Aufgaben in Teil B.

- **Teil A:** kurze, eigenständige Aufgaben um 5 Punkte mit ein bis zwei Teilaufgaben, mit oder ohne Firma. Zahlen nach „Kopfrechnen in Teil A“ unten. Größere Aufgaben gibt es genug.
- **Teil B, fest** (`fest: true`): 12 bis 18 Punkte, ein Gedankengang, z. B. aufstellen, auswerten, entscheiden. Der Kern umfasst zwei bis drei Checks, die oft zusammen gewählt werden. Die Teilaufgaben dürfen aufeinander aufbauen, dann mit „[Zur Kontrolle: …]“. Muster: `b6-isolierkanne`, `lb6-faltkajak`, `mb7-kochset`.
- **Teil B, weglassbar:** Jede Teilaufgabe steht für sich. Nötig für Auswahlen, zu denen keine feste Aufgabe passt.
- **Anders fragen, nicht nur andere Zahlen:** Vor dem Schreiben alle vorhandenen Aufgaben des Lernbereichs lesen. Zwei Aufgaben zum selben Check sollen zusammen in einer Klausur stehen können, ohne dass sich etwas wiederholt.
- **Firma:** immer die Waldkante GmbH, jeweils mit anderem Produkt. Nur der Name verbindet die Aufgaben, kein durchgehendes Szenario.
- **Finanzmathematik und Regression:** nur Teil B.

Ablauf:

1. **Lesen:** Checks mit Tipps (`_data/checks.json`), Skript, Beispiele, Arbeitsblätter, Warm-Ups und Training des Lernbereichs, die echten Teilaufgaben (`_themen.json`), eigene Klausuren und die vorhandenen Aufgaben. Zahlen und Kontexte notieren, die zu meiden sind. Vergebene Kurztitel: `grep -h "^kurz" aufgaben/waldkante/*.yml`.
2. **Plan vorlegen:** kurze Liste der geplanten Aufgaben (Teil, Checks, Punkte, Frage in einem Satz) und zwei ausgeschriebene Muster. Erst nach dem Ja des Fachautors weiterschreiben.
3. **Schreiben:** Regeln unter „Aus der Prüfung gelernt“ und im Konzept. Alle Zahlen mit Python nachrechnen, geschützte Leerzeichen mit `schuetze_leerzeichen` setzen.
4. **Eintragen:** Bilder in `diagramme.py`. Kurzfunktion, Titel und Klausuren in `bauen.py` gibt es schon; `PILOT` nur ergänzen, wenn eine Mischung fehlt.
5. **Bauen und prüfen:** siehe unten, danach `python bedarf.py`.
6. **Unabhängig prüfen:** zwei frische Instanzen ohne Kontext, eine für Rechnung und Verständlichkeit (`pruefauftrag.md`), eine für Niveau und Eigenständigkeit (`pruefauftrag-niveau.md`). Befunde selbst bewerten und einarbeiten.
7. **Vorlegen:** dem Fachautor die neuen Aufgaben kurz nennen, PDFs nur auf Wunsch schicken (Fachautor 2027-01-01). Ansehen kann er sie auf der Seite `/probeklausur/`. Commit und Push nur auf sein Ja. Stand hier nachtragen, Neues unter „Aus der Prüfung gelernt“.

| Lernbereich | Varianten |
|---|---|
| Ganzrationale ökonomische Funktionen | geschrieben 2027-01-01 (`a8` bis `a16`, `b7` bis `b10`; `a3`, `a4`, `a7`, `b3`, `b5` überarbeitet), Muster für die übrigen; Abnahme durch den Fachautor offen |
| Differentialrechnung ganzrationaler Funktionen | geschrieben 2027-01-01 (`da14` bis `da31`, `db7` bis `db13`), Anwendungen in Teil B vom Fachautor gewünscht, obwohl das Lernmaterial innermathematisch ist (ein eigener Check zum Anwenden ist denkbar, aber nicht geplant); Abnahme offen |
| Quadratische Funktionen | geschrieben 2027-01-01 (`qa11` bis `qa30`, `qb9` bis `qb14`), Anwendungen in Teil B vom Fachautor gewünscht; Abnahme offen |
| Binomialverteilung | geschrieben 2027-01-01 (`va8` bis `va19`, `vb7` bis `vb12`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Bedingte Wahrscheinlichkeiten | geschrieben 2027-01-01 (`wa8` bis `wa14`, `wb8` bis `wb13`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Ertragsgesetzliche Kostenfunktionen | geschrieben 2027-01-01 (`ka9` bis `ka18`, `kb6` bis `kb11`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Lineare Funktionen | geschrieben 2027-01-01 (`ya10` bis `ya24`, `yb8` bis `yb11`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Mehrstufige Zufallsexperimente | geschrieben 2027-01-01 (`za7` bis `za16`, `zb8` bis `zb14`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Zufallsexperimente und Wahrscheinlichkeiten | geschrieben 2027-01-01 (`ea8` bis `ea16`, `eb7` bis `eb11`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Produktlebenszyklus | geschrieben 2027-01-01 (`la7` bis `la16`, `lb7` bis `lb9`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Mehrstufige Produktionsprozesse | geschrieben 2027-01-01 (`ma7` bis `ma16`, `mb8` bis `mb10`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Marktgleichgewicht, Vertiefung | geschrieben 2027-01-01 (`ra8` bis `ra15`, `rb6` bis `rb9`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Lineare Gleichungssysteme | geschrieben 2027-01-01 (`sa8` bis `sa14`, `sb7` bis `sb9`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Matrizenrechnung | geschrieben 2027-01-01 (`ta9` bis `ta15`, `tb8` bis `tb10`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Tilgungsrechnung | geschrieben 2027-01-01 (`fb17` bis `fb23`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Rentenrechnung | geschrieben 2027-01-01 (`fb24` bis `fb29`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| Zufallsgrößen | geschrieben 2027-01-01 (`xa7` bis `xa10`, `xb8`, `xb9`); unabhängig geprüft, Befunde eingearbeitet; Abnahme offen |
| alle anderen | offen, Reihenfolge nach `bedarf.py` |

### Offene Punkte

Stand 2027-01-01. Nicht ohne Rückfrage umsetzen:

- **Sichtung durch den Fachautor** (2027-01-01): 25 Urteile ausgewertet (8-mal „passt“, 11-mal „eher schwer“, 6-mal „zu schwer“), Regeln unter „Aus der Sichtung“, die 25 Aufgaben sind danach überarbeitet. Der übrige Bestand bleibt (2027-01-02): nichts löschen, schwere Aufgaben nicht umbauen. 34 Teilaufgaben mit zu vielen Fragen sind aufgeteilt oder gekürzt.
- **Leichte Aufgaben** (2027-01-02): 39 kurze Aufgaben mit leichtem Einstieg ergänzt (höchste Nummern je Lernbereich, z. B. `va20`, `kb12`, `fb30` bis `fb35`), Abnahme offen: Seite `_pilot/sichtung/sichtung-2.html` (nur lokal, erzeugt von `pruefen/sichtung.py`), Urteile kommen als Text in den Chat. Ohne leichte Teilaufgabe bleiben zwölf Fälle, deren Check von sich aus mehr verlangt (Spalte im Bedarf): $n$, $p$ oder $k$ bestimmen, Funktionen aus Bedingungen aufstellen, schwierige Fälle bei Wendestellen, zulässiger Bereich.
- **Reihenfolge ändern:** Idee, ganze Aufgaben innerhalb eines Teils mit Pfeilen zu verschieben. Noch nicht entschieden.
- **Breite Auswahl:** Bei sehr vielen gewählten Checks fallen ganze Lernbereiche weg. Idee: jeden gewählten Lernbereich möglichst einmal berücksichtigen.
- **Neuer Haken verwirft Handänderungen** (ausgetauschte, entfernte, hinzugefügte Aufgaben). Der Fachautor lässt das vorerst so.
- **Ältere Aufgaben**, Hinweise ohne Entscheidung: lineare Funktionen im Schnitt etwas leichter als die IQB-Aufgaben; `da2` rechnet mit einem Parameter; bei der Regression fehlt der Vergleich zweier Regressionen.

Nach der letzten unabhängigen Prüfung geändert, bei der nächsten Prüfung mitgeben:

- Ganzrationale ökonomische Funktionen: `a3`, `a4`, `a7`, `b3`, `b5`, dazu die nach der Prüfung geänderten Fassungen von `a9`, `a10`, `b6`, `b8` und `lb6`
- Differentialrechnung: vor allem Gegenbeispiele (`da24`), die Aussagen zur Funktion, Töpfermarkt und Strom im Rathaus
- Binomialverteilung: neue Zahlen in `va11`, `va15`, `va18`, `vb9`, `vb10`
- Bedingte Wahrscheinlichkeiten: `wa10` (Zahlen und Frage b), `wb9` (neuer Kontext und Zahlen), `wb13` c), Baumdiagramme in den Lösungen
- Ertragsgesetzliche Kostenfunktionen: neue Zahlen in `ka10`, `ka13`, `ka14`, `kb10` a); neue Fragen in `ka9` b), `ka11` b), `kb11` c)
- Lineare Funktionen: neue Zahlen in `ya10` b) und `ya17` a), neue Formulierung in `ya12` b)
- Mehrstufige Zufallsexperimente: `za15` (neuer Kontext, Zahlen und Frage b), `za14` (neuer Kontext und Zahlen), neue Zahlen in `za7`, `za8` a), `za16`, `zb14`
- Produktlebenszyklus: neue Zahlen in `lb8`, neue Graphen in `la10`, neue Aussage in `la7` b), Punkte in `lb7` c) und e), vorgegebene Stammfunktion in `la16` a)
- Mehrstufige Produktionsprozesse: neue Zahlen in `ma10` a), `ma15` a), `ma16` b), `mb9` d); neue Fragen in `ma11`, `mb8` e), `mb10` a); neue Punkte in `mb8` bis `mb10`
- Marktgleichgewicht, Vertiefung: neue Zahlen in `rb7` c); neue Fragen in `ra10`, `ra11` b), `rb8` b) und c); neue Punkte in `rb7` b), `rb9` c)
- Lineare Gleichungssysteme: neue Fragen in `sa9` b), `sb7` a) und b), `sb8` a), `sb9` b); ergänzte Lösungswege in `sa9`, `sa11` bis `sa14`, `sb7` bis `sb9`
- Matrizenrechnung: neue Aussage in `ta12` b), neue Fragen in `ta15` b), `tb8` c), `tb10` b); neue Punkte in `tb10` a) und b); ergänzte Lösungswege in `ta9` bis `ta14`, `tb8`, `tb9`
- Tilgungsrechnung: neue Zahlen in `fb21` a), `fb23` a); neue oder gekürzte Fragen in `fb17` b), `fb21` c), `fb23` a); Kontrollergebnis in `fb17` b) entfallen; neue Formulierungen in `fb19` b) und c); neue Punkte in `fb20` b); ergänzte Lösungswege in `fb17`, `fb18`, `fb20` bis `fb23`
- Rentenrechnung: neue Zahlen in `fb26` b) und c); neue Formulierungen in `fb26` d), `fb27` b), `fb28`, `fb29` b); neue Punkte in `fb26` b) und d), `fb27` b), `fb29` c); ergänzte Lösungswege in `fb24`, `fb26` bis `fb29`
- Leichte Aufgaben und entzerrte Teilaufgaben vom 2027-01-02 (unabhängig geprüft, danach noch geändert): neue Zahlen oder Inhalte in `va20` b), `wa15`, `hb6`, `ka19`, `ka20`, `kb12`, `rb11`, `db14`, `db15` c), `fb30`, `qb12` d); Kontrollergebnisse in `fb17`, `rb10`, `nb5`, `eb8`, `vb7`; Reihenfolge in `b2`
- Nach der Sichtung (geänderte Aufgaben unabhängig geprüft, danach noch geändert): Einleitung in `b10`; `lb5` jetzt fest, mit Kontrollergebnis; Formulierungen in `mb8` c), `vb8` d), `hb3` a); Lösungen in `wb7` b), `nb9` b) und c), `lb5` c)
- Zufallsgrößen: neue Lücke in `xb9` a); neue Punkte in `xb8` b) und c); neue Formulierungen in `xa8` b), `xa9`, `xa10` b), `xb8`; ergänzte Lösungswege in `xa7`, `xa8`, `xb8`, `xb9`

## Dateien

| Pfad | Inhalt |
|---|---|
| `aufgaben/<fassung>/*.yml` | je Aufgabe eine Datei, Diagramme als PNG daneben |
| `diagramme.py` | erzeugt die Diagramme (nutzt das Paket `diagramme` aus `klausuren/`) |
| `bauen.py` | prüft alle Kürzungen, wählt Aufgaben aus, schreibt `klausur.md` |
| `teile.yml`, `bedarf.py` | in welche Teile ein Check gehört; was bis zum Ziel fehlt (Ergebnis: `docs/plattform/lernformate/probeklausur-bedarf.md`) |
| `abgleich.py` | vergleicht die Aufgaben mit Musterprüfungen und privaten Klausuren |
| `daten.js` | Aufgaben und Checks für die Oberfläche, erzeugt von `bauen.py`, nicht bearbeiten |
| `zusammenstellen.js` | Auswahl der Aufgaben im Browser (wie `waehle` und `mindestpunkte` in `bauen.py`) |
| `index.html`, `probeklausur.css`, `probeklausur.js` | Seite `/probeklausur/` (Layout `shell`) |
| `pdf.sh` | setzt die PDFs mit `klausuren/export-pdf.ps1` (`_S` Aufgaben, `_L` mit Lösungen) |
| `pruefauftrag.md`, `pruefauftrag-niveau.md` | Aufträge für die beiden unabhängigen Prüfungen |
| `pruefen/` | Prüfskripte: Suche (`auswahl.js`), Oberfläche (`browser.py`), Seitenbilder der PDFs (`seiten.py`); Seite zum Beurteilen von Aufgaben durch den Fachautor (`sichtung.py`) |
| `_pilot/` | Ergebnis, wird erzeugt, nicht bearbeiten |

`diagramme.py` und `pdf.sh` brauchen das private Repo `klausuren/`, `abgleich.py` zusätzlich `muster-pruefungen/`.

## Aufgabendatei

| Feld | Bedeutung |
|---|---|
| `teil` | `A` ohne, `B` mit Hilfsmitteln |
| `firma` | `false` bei Aufgaben ohne die Firma der Fassung (innermathematisch oder eigener Kontext), `kurz` bei Aufgaben mit Firma, aber ohne ME und GE (Stochastik); sonst weglassen |
| `kurz` | Kurztitel für die Übersicht in der Oberfläche |
| `einleitung` | nur, was jede Teilaufgabe braucht |
| `fest` | `true`: Teilaufgaben bauen aufeinander auf. Die Aufgabe erscheint nur, wenn alle Teilaufgaben ohne `optional` möglich sind. Zwischenergebnisse als eigener Absatz „[Zur Kontrolle: …]“ |
| `aehnlich` | Kennungen von Aufgaben mit fast gleichem Gedankengang. Die Auswahl stellt sie möglichst nicht zusammen, von Hand lassen sie sich weiter kombinieren, die Seite schreibt dann „Ähnlich wie Aufgabe …“ dazu. Eintrag in einer der beiden Dateien genügt |
| `teilaufgaben` → `optional` | nur bei `fest`: darf entfallen, nichts Späteres braucht sie |
| `teilaufgaben` → `checks` | Teilaufgabe erscheint nur, wenn alle gewählt sind |
| `teilaufgaben` → `afb` | Anforderungsbereich `I`, `II` oder `III` (siehe unten). Der mit Punkten gewichtete Mittelwert bestimmt die Reihenfolge innerhalb des Teils |
| `teilaufgaben` → `ersatz` | tritt an die Stelle der entfallenen Teilaufgabe, wenn ihr Ergebnis später gebraucht wird |
| `teilaufgaben` → `loesung` | Teilpunkte als `(1 P)` am Schritt, Summe gleich `punkte`. Bilder als eigener Absatz mit `\ ` am Ende, dann ohne Nummer und Unterschrift |

## Anforderungsbereiche

Jede Teilaufgabe hat genau einen Bereich. Lesart des Fachautors: I = leicht, II = mittel, III = schwer. Hauptmaßstab sind die amtlichen Zuordnungen in den Erwartungshorizonten (Abfrage: `AFB` in `muster-pruefungen/abitur/pruefungen-md/`).

- **I: bekanntes Verfahren direkt anwenden.** Alle Werte stehen da, der Weg ist sofort klar, auch bei 4 bis 5 Punkten: Nullstellen, Extrempunkte oder stärkste Zunahme einer gegebenen Funktion, gewinnmaximale Menge, kurzfristige Preisuntergrenze, einfache Binomialwahrscheinlichkeiten, Vier-Felder-Tafel aus gegebenen Werten, ein Matrixprodukt.
- **II: Zusammenhänge herstellen.** Geübte Verfahren auswählen, verbinden oder auf einen Text übertragen: Funktionsgleichung aus Bedingungen, Entscheidungsregel, einfache Umkehraufgaben, Ergebnis berechnen und deuten, zwei berechnete Angebote vergleichen.
- **III: selbst einen Weg finden, verallgemeinern, beurteilen.** Zwischenziel ohne Hinweis finden, Parameterbereich über eine selbst gefundene Bedingung, $n$ oder $p$ zu einer vorgegebenen Wahrscheinlichkeit, allgemein begründen, Gegenbeispiel, eigene Zielfunktion.
- **Auswahl:** `zusammenstellen.js` und `bauen.py` streben nach Punkten etwa 30/50/20 an (`LEICHT`, `SCHWER`, `MISCHUNG`). Pflicht, Zeit und fehlende Checks zählen mehr. Die Seite zeigt die erreichten Anteile als leicht, mittel, schwer.
- **Finanzmathematik:** Orientierung gibt eine Originalprüfung im privaten Repo (`muster-pruefungen/`, Index `_themen.json`). Kennwerte: knapper Ton, eine Frage je Teilaufgabe, 2 bis 6 Punkte, überwiegend II. Zeilen eines Tilgungsplans aufstellen ist I, eine einzelne Renten- oder Barwertaufgabe aus einem Text oft schon II, Gleichwertigkeit herstellen III. Inhalte daraus nie in dieses Repo übernehmen.
- **Nicht entscheidend:** Operator, Punkte und Rechenlänge. Ein Kontrollergebnis senkt den Bereich. Bei mehreren Bereichen zählt der mit den meisten Punkten, bei Gleichstand der höhere.
- **Originale zum Vergleich** (1 403 Teilaufgaben, nach Punkten): Grundkurs 30/49/22, Leistungskurs 25/46/29. Gleichartige Aufgaben sind auch amtlich verschieden eingestuft. In zwei Blindtests mit je 90 Originalen traf der Maßstab 51 und 48 genau, je 89 auf höchstens eine Stufe: Der einzelne Wert ist ein Anhalt, verlässlicher ist die Mischung.

## Bauen

    python diagramme.py
    python bauen.py            # --pruefe: nur prüfen; mit Nummern (31 63): daten.js und nur diese Klausuren, alle dauern mehrere Minuten
    python abgleich.py
    bash pdf.sh 43 44          # ohne Nummern: alle
    python pruefen/seiten.py 43 44
    node pruefen/auswahl.js
    python pruefen/browser.py marktgleichgewicht-vertiefung   # vorher Website bauen: bundle exec jekyll build

Die Seitenbilder ansehen: Diagramme lesbar, kein Umbruch innerhalb einer Aufgabe.

## Eigenständigkeit

Die Aufgaben sind öffentlich. Niemand darf den Eindruck haben, sie seien aus einer Prüfung übernommen.

- **Nie übernehmen:** Firma, Produkt, Szenario, Zahlen, Funktionsterme, auch nicht leicht abgewandelt. Auffällige Kombinationen meiden, z. B. gleiche Produktgruppe mit gleicher Besonderheit oder derselbe Anlass für dieselbe Frage.
- **Unproblematisch:** Standardfragen („Berechnen Sie die gewinnmaximale Menge“), Fachbegriffe, Aufbau und allgemeine Anlässe wie eine Werbekampagne.
- **Nur die Originale zählen** (Fachautor 2027-01-02): Nähe zu den eigenen Klausuren (`klausuren/`) ist unkritisch. Entscheidend ist, dass eine Aufgabe nicht sehr nah an einer Original-Abiturprüfung ist.
- **Ähnliche Aufgaben im Bestand sind erwünscht** (Fachautor 2027-01-02), etwa für Nachschreibklausuren oder zum Üben mit drei verwandten Aufgaben. Nicht umschreiben, sondern in `aehnlich` eintragen.
- **Maßstab** (Fachautor 2027-01-01): Bei so vielen Aufgaben lassen sich einzelne Ähnlichkeiten nicht vermeiden. Konkrete ökonomische Funktionen und Firmennamen dürfen aber nicht 1:1 in einer Abiturprüfung stehen, auch nicht mit anderen Fixkosten. Innermathematisch sind Übereinstimmungen bei glatten Zahlen in Ordnung.
- **Musterprüfungen dienen als Hintergrund** für Formulierung, Umfang und Niveau.
- **Prüfen:** `abgleich.py` findet gleiche Wortfolgen, Terme und Namen. Ähnliche Szenarien findet es nicht; dafür die Prüfungsaufgaben des Lernbereichs (`_themen.json`) lesen und vergleichen.

## Aus der Sichtung

Urteile des Fachautors vom 2027-01-01, gehen bei Widersprüchen den Regeln weiter unten vor.

Schwierigkeit:

- **Standard zuerst:** je Check und Teil mindestens zwei Standardaufgaben, wie sie im Training vorkommen. Vorbilder: `gb1`, `fb24`, `la14`, `qa16`, `za11`, für das erhöhte Niveau `kb6`.
- **Sehr schwere Aufgaben dürfen bleiben**, ohne eigenes Kennzeichen: Wer sie nicht möchte, tauscht sie in der Klausur aus. Es sollen aber wenige sein.
- **Ist nur eine Teilaufgabe zu schwer**, wird sie vereinfacht oder ersetzt.

Aufbau und Punkte:

- **Eine Frage je Teilaufgabe**, höchstens mit einem kurzen Zusatz. Nicht Mengen bestimmen und zusätzlich einen Unterschied berechnen lassen.
- **Ein Punkt je eigenem Schritt:** Ansatz und Lösung einer Gleichung je ein Punkt, auch mit Rechner. Ein zulässiger Bereich aus vier Ungleichungen: 3 Punkte (aufstellen, auflösen, zusammenfassen). Die Punkte zwischen Aufgaben vergleichen: Gerade aufstellen und Nullstelle berechnen gibt mehr als nur eine Parabel aufstellen.
- **Aufbauende Teilaufgaben** brauchen ein Kontrollergebnis und `fest: true`, sonst eigene Angaben. Dass Folgefehler Punkte bekommen, steht einmal über den Lösungen (`bauen.py`, `probeklausur.js`).
- **Wichtige Bedingungen in die Teilaufgabe**, nicht nur in die Einleitung, zum Beispiel, dass das Lager vollständig geräumt wird.
- **Skizze**, wenn man sich eine Lage vorstellen muss (`qb14`).

Lernbereiche:

- **Finanzmathematik:** direkt nach Annuität, Laufzeit, Rate oder Restschuld fragen, nicht nach der Differenz zweier Werte. Behauptungen und Vergleiche bleiben die Ausnahme. Maßstab sind die Checks im Sachkontext.
- **Regression:** nur Teil B (`teile.yml`). Die A-Aufgaben bleiben für Klausuren ganz ohne Hilfsmittel.
- **Hypothesentests:** Normalfall ist, die Entscheidungsregel herzuleiten und anzuwenden. $p$ oder $n$ bestimmen nur ab und zu.
- **Bedingte Wahrscheinlichkeiten, Teil B:** am Anfang meist ein Baumdiagramm oder eine Vier-Felder-Tafel erstellen oder ergänzen lassen.
- **Binomialverteilung, Teil B:** mehrere Intervallwahrscheinlichkeiten in einer Teilaufgabe sind typisch und erwünscht. Umkehraufgaben fragen nach $n$, $p$ oder $k$ wie im Training.
- **Produktlebenszyklus, Teil B:** in der Regel mit e-Funktion.

## Aus der Prüfung gelernt

- Teilpunkte einzeln am Schritt, nicht „(2 P)“ für mehrere Schritte. Naheliegende andere Wege als „Auch richtig“ nennen.
- Teilpunkte nur für das vergeben, was die Aufgabe verlangt.
- Im Monopol gehört zu jeder Menge ein Preis. Mehr Absatz „durch Werbung“ passt nicht zu $G(x_2)-G(x_1)$, eine höhere Kapazität schon.
- Bedingungen in einer Teilaufgabe dürfen den übrigen nicht widersprechen (Mindestgewinn gegen Gewinn beim Verkaufsstart).
- „Lohnt sich“ ist mehrdeutig (Gewinn oder günstiger), „ausgelegt auf“ klingt nach Kapazitätsgrenze.
- Ablesewerte in der Lösung müssen auf dem Gitter liegen.
- Der Operator muss zur Bepunktung passen: „Geben Sie an“ verlangt keinen Rechenweg, „Beschreiben Sie“ sagt nicht, was erwartet wird. Dann „Bestimmen Sie“ oder die verlangten Eigenschaften nennen.
- Bei „Zeigen Sie“ mit gegebener Gleichung ist auch die Probe ein vollständiger Nachweis; als „Auch richtig“ mit Punkten nennen.
- Ein Gegenbeispiel genügt zum Widerlegen. Soll eine Begründung für einen ganzen Bereich verlangt sein, muss die Bedingung erfüllt sein.
- **Keine Kontrollergebnisse** (Fachautor, seit 2027-01-01 nur noch außerhalb fester Aufgaben): Sie verraten die Lösung. Die nächste Teilaufgabe arbeitet mit einer anderen, dort angegebenen Funktion weiter, oder der Teil wird eine eigene Aufgabe. Auch „Zeigen Sie, dass für die Gewinnfunktion … gilt“ ist nur ein verkapptes Kontrollergebnis. Was mehrere Teilaufgaben brauchen, steht in der Einleitung; das Aufstellen bekommt eine eigene Situation (neuer Preis, anderer Markt, zweiter Sprung). „Zeigen Sie, dass …“ nur, wenn die Aussage selbst interessant ist („Zeigen Sie, dass sich das Kapital bei diesem Zinssatz etwa alle 10 Jahre verdoppelt“, „… dass die Gerade die Parabel nicht schneidet“).
- **Kopfrechnen in Teil A** (Fachautor 2027-01-01): Was mühsames Rechnen mit Dezimalzahlen verlangt, ist zu schwer, auch wenn es von Hand geht. Zu viel sind $0{,}6^3$, $3\cdot0{,}4\cdot0{,}36$ oder $127\,050:1{,}05$. In Ordnung sind Quadrate wie $0{,}6^2$, Potenzen von 0,1, 0,5 und 1,1, ein Produkt aus zwei einfachen Zahlen und Divisionen, die man sofort sieht ($231\,000:1{,}1$). Sonst glattere Zahlen nehmen, nur den Term verlangen, Werte in einer Tabelle angeben oder die Aufgabe in Teil B stellen.
- **Rechenweg offen lassen** (Fachautor): Den passenden Weg zu wählen, gehört zur Leistung. Eine Methode nur vorgeben, wenn sie selbst geprüft wird oder sonst das Verständnis umgangen würde (Tabelle fortsetzen ohne Gleichung).
- Mehrere Formeln in einer Zeile mit `\qquad` trennen (bricht im Browser um), lange untereinander setzen.
- Das Gewinnmaximum nicht in jeder Aufgabe gleich berechnen lassen.
- **Hypothesentests:** Den Fehler 1. Art „bei unverändertem Anteil“ berechnen lassen, sonst ist er nicht eindeutig. „Wenn nur geraten wird, höchstens 5 %“ statt „die Wahrscheinlichkeit, dass geraten wird“. Stichprobenergebnis („In der Stichprobe sind …“) und wahren Anteil („Tatsächlich beträgt …“) sprachlich trennen.
- **Kurzer Anlass bei wirtschaftlichen Aufgaben** (Fachautor): Statt nackt „Berechnen Sie das Betriebsminimum“ ein bis zwei kurze Sätze, warum die Waldkante GmbH das wissen möchte. Der Anlass muss zur Größe passen (kurze Aktion: kurzfristige Preisuntergrenze), darf nichts verraten und keine neue Bedingung einführen. Nicht bei jeder Teilaufgabe, innermathematisch gar nicht.
- **Niveau** (Fachautor 2026-12-30): Ton und Stil passen, insgesamt etwas über den Abituraufgaben Wirtschaft und Verwaltung. Deshalb überwiegend Standardaufgaben und höchstens eine knackige Teilaufgabe je Aufgabe. Maßstab für Niveau und Punkte sind die Originalprüfungen: bei wirtschaftlichen Lernbereichen Wirtschaft und Verwaltung NRW, bei allgemeinen (Stochastik) auch andere, z. B. Gymnasium NRW. Vorrang haben immer die Checks: Sie geben Inhalt und Schwierigkeit vor. Lineare und quadratische Funktionen sind Wiederholung für Klasse 11, Maßstab sind dort die Trainingsaufgaben, nicht das Abitur. Wirtschaft und Verwaltung 2021 bis 2025 (Punktanteile der Anforderungsbereiche I/II/III, je nach Thema schwankend): Grundkurs etwa 35/45/20, Leistungskurs etwa 15/50/35, im Schnitt rund 4 Punkte je Teilaufgabe. Vor dem Schreiben die echten Teilaufgaben des Lernbereichs lesen, danach das Niveau von einer frischen Instanz vergleichen lassen.
- **Orientierung an den Originalen** (Fachautor 2026-12-31): Ton, Schwierigkeit und Punkte orientieren sich an den Abiturprüfungen, bei allgemeinen Lernbereichen besonders am IQB-Aufgabenpool der Länder (`muster-pruefungen/abitur/pruefungen-md/iqb/`), weil er bundesweit gilt. Orientierung, keine feste Vorgabe: Vorrang haben die Checks. Zahlen dazu (Stand 2026-12-31):
  - Teil A im Pool: kleine Aufgaben mit 5 Punkten, meist ein bis zwei Teilaufgaben, oft mit Begründung statt Rechnung. Teil B: 25 Punkte (grundlegend) oder 30 (erhöht). Im Schnitt 2,5 bis 3,7 Punkte je Teilaufgabe.
  - Anforderungsbereiche I/II/III, Analysis im Pool, nach dem höchsten Bereich je Teilaufgabe: grundlegend etwa 32/45/23, erhöht etwa 21/48/31.
  - Zeit: Der Pool nennt keine. Prüfungen der Länder liegen zwischen 1,9 und 3,0 Minuten je Punkt (NRW Wirtschaft und Verwaltung 1,9 bis 2,4, Sachsen-Anhalt 2,5, Bayern und Hamburg 3,0, teils mit Auswahlzeit und Darstellungsleistung). Die 2,25 Minuten der Probeklausur liegen dazwischen.
- **Ganzrationale ökonomische Funktionen:** Die Arbeitsblätter decken viele Pointen ab (zwei Schnittpunkte von $E'$ und $K'$, steigende Miete, neue Gewinnzone). Gleiche Schnittstellen fallen beim Vergleich der Terme nicht auf, deshalb auch Nullstellen, Extremstellen und Schnittpunkte vergleichen. Gewinnfunktionen ohne die Fixkosten vergleichen: Nur die Konstante zu ändern, ergibt dieselbe Aufgabe. Verkauft ein Händler im Monopol, sagen, ob der genannte Preis der Ladenpreis ist und wer ihn erhält.
- **Lernplattform ist kein Ausschluss** (Fachautor 2027-01-01): Aufgaben dürfen so oder ähnlich auch im Lernmaterial der Plattform stehen (Training, Beispiele, Arbeitsblätter, Warm-Ups, Behauptungen). Entscheidend ist nur, dass sie nicht aus den Original-Abiturprüfungen stammen. Das gilt vor den Hinweisen zu einzelnen Lernbereichen weiter unten: Ein Vergleich mit dem Lernmaterial dient dort nur der Abwechslung.
- **Eigenständigkeit nicht zu streng** (Fachautor 2027-01-01): Terme, Nullstellen und Bilder von Parabeln wiederholen sich zwangsläufig, auch gegenüber Originalen. Ändern nur, wenn Auftrag und Zahlen zusammen übernommen sind (Zwilling eines Beispiels, Vielfaches derselben Sachaufgabe), nicht wegen eines gleichen, gespiegelten oder verschobenen Terms.
- **Aussagen zum Beurteilen** nicht immer falsch machen, sonst lässt sich das Ergebnis erraten.
- **Mindestwerte aufrunden:** $s\ge7{,}524$ heißt „mindestens etwa 7,53“, mit 7,52 ist die Bedingung nicht erfüllt.
- **Mehrstufige Produktionsprozesse:** `firma: kurz`, ME und GE in jeder Einleitung erklären. Matrizen als $RZ$, $ZE$, $RE$ oder als Tabelle mit Zeilen- und Spaltenköpfen. Bei Lagerräumung den zulässigen Bereich in jeder Lösung nennen, die ihn braucht, sonst ist die Teilaufgabe nicht für sich lösbar.
- **Kostenfunktionen:** Immer angeben, dass der Verlauf ertragsgesetzlich ist, bei Parametern mit Bereich. Eine genannte Menge darf nicht zufällig eine gesuchte Kennzahl sein (Betriebsminimum). Zahlen zweier Aufgaben nicht auf dieselben Kennzahlen führen lassen. Koeffizienten bei $x^3$, $x^2$ und $x$ samt Vielfachen mit Prüfungen, Klausuren und Lernmaterial vergleichen, auch wenn der Term nur hinter einem Diagramm oder einer Tabelle steckt; `abgleich.py` sieht ihn dort nicht.
- **Produktlebenszyklus:** `firma: kurz`, die Einheiten (ME/Monat, GE/Jahr) und die Bedeutung von $t$ stehen in jeder Einleitung. Absatz im Zeitpunkt, Gesamtabsatz und Durchschnitt sprachlich sauber trennen. Zeiträume als „vom Ende des 4. bis zum Ende des 8. Monats“ angeben.
- **Fachwörter fremder Gebiete** beim ersten Auftreten umschreiben (nicht „beringte Vögel“, sondern „bekommen einen kleinen Ring mit einer Nummer ans Bein“).
- **Binomialverteilung:** Tabellenwerte so genau angeben, dass das Ergebnis nicht durch Rundung kippt (drei Stellen). Bei Diagrammen die zulässige Ableseabweichung in der Lösung nennen. Ergebnisse innerhalb einer Aufgabe sollen verschieden sein, sonst fällt eine Verwechslung nicht auf. Grenzwerte beim Umkehren immer mit beiden Nachbarwerten belegen. Zu vorgegebenem $\mu$ und $\sigma$ immer prüfen, ob $n$ ganzzahlig ist, auch wenn nur nach $p$ gefragt ist.
- **Bedingte Wahrscheinlichkeiten:** Dass Ereignisse unabhängig sind, steht dort, wo es gebraucht wird, nicht als Widerspruch zu einer späteren Teilaufgabe. Unabhängigkeitsprüfungen sollen auch einmal „unabhängig“ ergeben. Angaben variieren, auch „keins von beiden“. Bei zwei Prüfungen nacheinander sagen, dass die zweite nicht davon abhängt, wie die erste ausgeht. Anteile als „unter den Personen mit …“ formulieren, nicht „nutzt häufiger“.
- **Mehrstufige Zufallsexperimente:** keine umgekehrten bedingten Wahrscheinlichkeiten und keine Unabhängigkeitsprüfung, das ist ein eigener Lernbereich. „Anteil aller …“ und „von den …“ im Text sauber trennen. Bei Lückenbäumen darf das Diagramm kein Ergebnis mitdrucken (Werte als Text übergeben). Standardzahlen wie 30 Lose oder Fehlerquoten von 2, 3 und 5 % stehen oft schon in Originalen, deshalb auch Zahlenkombinationen vergleichen. „Künftig soll …, bestimmen Sie den nötigen Anteil“ nur in wenigen Aufgaben.
- **Differentialrechnung:** Terme auch auf Vielfache, Spiegelungen und andere Konstanten vergleichen: Funktionen dritten Grades mit glatten Extremstellen stehen fast alle schon im Training oder in einer Prüfung, und `abgleich.py` findet nur gleiche Schreibweisen. Auch Graphen vergleichen (ein Graph von $f'$ stand so auf dem Arbeitsblatt). Die Einheit der Änderungsrate muss zur Zeitachse passen (Minuten: m/min). „Nach sechs Minuten“ statt „ab der sechsten Minute“. Beim Weiterrechnen keine gerundeten Zwischenwerte.
- **Zufallsgrößen:** Eine Empfehlung oder Deutung bekommt eigene Kennzahlen, sonst hängt sie an der Rechnung davor. Die Unbekannte soll auch einmal in mehreren Werten stecken (Preis und B-Ware). Bei zwei fehlenden Wahrscheinlichkeiten die Lücken variieren, sonst entsteht zweimal dasselbe Gleichungssystem. Kugeln, Würfel, Glücksräder, Lose und zwei Etikett- oder Verpackungsfehler kommen in Originalen oft vor.
- **Matrizenrechnung:** Kleine Matrizen mit glatten Inversen stehen schnell schon im Training, deshalb auch Transponierte, Inverse und Vielfache vergleichen, ebenso Bildungsvorschriften. Typische Fehler sind im Skript und in den Behauptungen vergeben, besser Aussagen beurteilen lassen. Neben den Zeilenumformungen auch Formel und Determinante mit Punkten nennen. Transponierte Matrizen gehören zu keinem Check, Übergangs- und Verflechtungsmatrizen zu anderen Lernbereichen.
- **Lineare Gleichungssysteme:** Einzelne Zeilen und linke Seiten mit dem Lernmaterial vergleichen, nicht nur ganze Systeme. „Zusatzangabe, Rangkriterium, keine Lösung“ höchstens einmal, sonst eine Angabe wählen, die aufgeht. „Alle Lösungen“ bei Anzahlen eindeutig machen: entweder in Abhängigkeit von $t$ oder alle ganzzahligen Möglichkeiten. Lagerräumung und Verflechtung gehören zu den mehrstufigen Produktionsprozessen.
- **Regression:** Den Ansatz (quadratisch, exponentiell …) in jeder Teilaufgabe nennen, nicht „die beiden Funktionen“. Auch Mittelwerte, Summen und Steigung mit dem Training vergleichen, nicht nur die Datenreihe. Bei Summe der Quadrate von Hand keine $x$-Werte mit Summe null, sonst zerfällt das Gleichungssystem. Exponentielle Regression: Rechner logarithmieren oder passen direkt an, beide Ergebnisse in der Lösung nennen, wenn sie sich merklich unterscheiden.
- **Lineare Funktionen:** Glatte Terme wie $0{,}5x-3$ kommen im Lernmaterial oft vor, auch Schnittpunkte vergleichen. „Gerade durch zwei Punkte“ überall gleich bewerten (3 Punkte in Teil A, 2 je Gerade in Teil B), eine Gleichung mit dem Rechner lösen: 2 Punkte (Ansatz und Lösung). Sachkontexte mischen: Zunahme und Abnahme. Der Browsertest kann in eine Zeitüberschreitung laufen, wenn gleichzeitig PDFs gesetzt werden, dann einzeln wiederholen.
- **Finanzmathematik** (Fachautor): Ton und Schwierigkeit wie im Training der Plattform, weil Musterprüfungen fehlen. Ein Szenario für alle drei Lernbereiche: Die Waldkante GmbH plant ein neues Werk, legt Geld an, spart und nimmt Darlehen auf. Formeln stehen nicht in den Aufgaben. Jede Teilaufgabe fragt möglichst nur nach einer Größe, zum Beispiel nach der Rate oder nach dem Barwert, nicht nach beiden (Fachautor 2027-01-01). Neue Aufgaben nur für Teil B (Fachautor 2027-01-01): Die Prüfungen dort haben keinen Teil ohne Hilfsmittel. Die fünf vorhandenen A-Aufgaben bleiben für Klausuren ganz ohne Hilfsmittel. Ein Tilgungsplan bis zum Ende braucht Zahlen, bei denen wirklich eine Rundungsdifferenz bleibt.
- **Zufallsexperimente und Wahrscheinlichkeiten:** Arbeitsblätter und Warm-Ups zu Gegenwahrscheinlichkeit, Sylvester und Gesetz der großen Zahlen decken viele Zahlen und Pointen schon ab, vorher gezielt vergleichen. Bei zwei gesuchten Wahrscheinlichkeiten die Ereignisse nummerieren, sonst liest man sie als „und“. Ergänzen sich $P(A)$ und $P(B)$ zu 1, ist „beides“ so groß wie „keines“: solche Werte meiden. Gleichwertige Schreibweisen (de Morgan, Summe oder Vereinigung) in der Lösung nennen. Venn-Diagramme zeichnet `venn` in `diagramme.py`.
- **Marktgleichgewicht:** nur lineare Funktionen, keine Renten, Teilmärkte oder Parameter (Vertiefung). Markt und einzelnes Unternehmen im Text trennen: Funktionen, Gleichgewicht und Umsatz gelten für alle Hersteller zusammen. Bei einem festgelegten Preis klarstellen, ob er genau gilt oder nur eine Grenze ist. Auch mit Arbeitsblättern, Behauptungen und Fehlerlösungen auf gleiche Zahlen vergleichen, nicht nur mit Originalen und Training.
- **Marktgleichgewicht, Vertiefung:** Beim Teilmarkt bietet zunächst nur die Firma an, sonst passt die Nachfrage des gesamten Marktes nicht zu ihr. Bei linearen und quadratischen Funktionen mit glatten Zahlen entstehen schnell Vielfache oder dieselbe Gleichung wie in einem Original, deshalb auch die Gleichung für die Gleichgewichtsmenge vergleichen. Beispiele und Warm-Ups gehören zum Abgleich dazu.
- Schlägt eine Teilaufgabe eine andere Regel oder Zahl vor, muss die nächste sagen, was bei ihr gilt.
- **Teilaufgaben verraten sich gegenseitig:** „Begründen Sie, dass bei $x=2$ keine Grenze liegt“ löst die Frage nach dem Sattelpunkt davor. Auch Kontrollergebnisse nur nennen, wenn sie keinen Punkt derselben Teilaufgabe verschenken.
- **Begründungen vollständig:** aus einem Ausschnitt des Graphen folgt nichts über den Rest, dafür den Grad nennen; beim Steckbrief die Art des Extrempunkts prüfen; bei „jeder Wert wird angenommen“ das Verhalten für $x\to\pm\infty$ nennen.
- **Merksätze und Aussagen** vorher mit `_data/behauptungen/` und den Infokästen der Arbeitsblätter vergleichen, dort stehen viele schon samt Gegenbeispiel.
