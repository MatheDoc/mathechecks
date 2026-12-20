# Außenposten (Prototyp)

Planspiel zur Linearen Algebra, Lernbereich mehrstufige Produktionsprozesse: Du leitest die Fertigung einer Raumstation. Zwei Stufen (Mondwerft vorwärts, Asteroidengürtel rückwärts), neun Kapitel, 20 Entscheidungen. Idee, Grundsätze und Stand stehen in `docs/plattform/spiele.md` („Prototyp: Außenposten“); hier steht nur, wie der Ordner aufgebaut ist.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel in einer Datei, ohne Jekyll-Kopf: Stylesheet, Spiellogik, Oberfläche. Lädt nur MathJax und `../kasse.js`. |
| `pruefe_logik.py` | Logikprüfung in zwei Teilen: Die Spiellogik läuft in Edge ohne Fenster (beste Wahl, nächstbeste Wahl, Fallen, Texte, Rechenwerk), Python rechnet dieselben Zahlensätze mit Brüchen nach. |

## Aufbau von `index.html`

Ein `<script>` mit zwei Teilen. Bis `module.exports` kommt die Spiellogik ohne Zugriff auf die Seite, danach die Oberfläche als ein Block `if (typeof document !== 'undefined')`. Die Prüfung schneidet den ersten Teil zwischen den Kommentaren „Spiellogik“ und „Oberfläche“ heraus.

### Gliederung der Logik

| Abschnitt | Inhalt |
|---|---|
| Zahlen und Texte | `zahl`, `zk`, `cr`, `me`, `pz`, `parse` (Dezimalkomma, geschützte Leerzeichen), Zufall mit Startwert (`zufall(seed)`: `aus`, `einer`, `ja`, `misch`, `matrix`, `bis`). |
| Matrizen | `mul`, `mv` (Matrix mal Vektor), `vm` (Zeile mal Matrix), `dot`, `det2`, `det3`. |
| Rechenwerk | Exakte Brüche (`Q`, BigInt), `stufenform`, `mInv`, `lgs`, `rechenwerk(text, speicher)` mit eigenem Parser. |
| Darstellung | `matHtml` (Matrix mit Klammern, Zeilen- und Spaltenköpfen, Strich für erweiterte Matrix), `term`. |
| Stufen und Kapitel | `CHECKS`, `KAPITEL` (`key`, `nr`, `title`, `kurz`, `stufe`, `checks: { zug, vor }`), `STUFEN`. |
| Welt | `welt(z)` zieht $RZ$, $ZE$, $RE=RZ\cdot ZE$ (3×3, Einträge 0 bis 3); `raeumung(z)` zieht $RE$ (3×4) mit $\vec m(t)=\vec m_0+t\cdot\vec n$; `linie` die 2×2-Sondenlinie. |
| Kapitel | Je Kapitel eine Funktion `baue…(z)`, die zwei oder drei Runden liefert. `rundeNachbestellung` und `rundePreis` werden in beiden Stufen benutzt. |
| Auswertung | `runden`, `speicher`, `gerechnet`, `beste`, `werte`, `grenzeOk`, `fehlerbild`, `kalkOk`, `kalkFehler`, `gemeistert`. |

### Güter und Währung

Währung Credits (Cr), Mengen in ME. Rohstoffe R1 Erz, R2 Eis, R3 Silikat; Bauteile Z1 Träger, Z2 Zelle, Z3 Paneel; Module E1 Wohnmodul, E2 Labormodul, E3 Solarmodul, im Gürtel dazu E4 Dockmodul. Die alte Linie im Gürtel baut statt des Solarmoduls ein Kombimodul; die Sondenlinie (Kapitel 3 der Werft) hat Gehäuse und Antenne, Späher und Relais.

### Die 20 Entscheidungen

Nummer = Sprungmarke. „scharf“ heißt: Nur genau die beste Eingabe gilt als richtig.

| Nr. | Kapitel | Runde (`key`) | Entscheidung | Check |
|---|---|---|---|---|
| 1 | Werft 1 Das Rezeptbuch | `stueckliste` | Welche von drei Fassungen von $ZE$ zum Diagramm passt | MPP 01 |
| 2 | | `bausatz` | Welches Paket genau eine Spalte von $RZ$ ist | MPP 01 |
| 3 | Werft 2 Die Versorgungskapsel | `ladeliste` | Rohstoffe für das Programm bestellen ($RZ\cdot ZE\cdot\vec m$) | MPP 02 |
| 4 | | `nachbestellung` | Nur bestellen, was dem Lager fehlt | MPP 03 |
| 5 | Werft 3 Das beschädigte Logbuch | `ersatzteile` | $ZE=RZ^{-1}\cdot RE$ rekonstruieren, Bauteile schicken | MPP 02 |
| 6 | | `sonden` | $RZ=RE\cdot ZE^{-1}$ (Inverse auf der richtigen Seite), Rohstoffe bestellen | MPP 02 |
| 7 | Werft 4 Zwei Funksprüche | `paar` | Welche zwei von drei Aufträgen zusammen ins Lager passen | MPP 03 |
| 8 | | `engpass` | Auftrag im festen Verhältnis bis zum Engpass hochfahren (Probelauf) | MPP 03 |
| 9 | Werft 5 Die Frachtrate | `zukauf` | Welches Bauteil sich zuzukaufen lohnt (Eigenkosten $\vec k_R\cdot RZ+\vec k_Z$) | MPP 04 |
| 10 | | `preis` | Preis eines Moduls für einen Zielgewinn | MPP 04 |
| 11 | | `limit` | Bis zu welcher Frachtrate $a$ ein Festpreis trägt | MPP 04 |
| 12 | Gürtel 1 Die Ausbeute | `claims` | Welcher Bestand sich restlos verbauen lässt (negative Menge heißt nein) | MPP 03 |
| 13 | | `kombi` | Dasselbe ohne Inverse: keine, viele zulässige, viele unzulässige Lösungen | MPP 03 |
| 14 | Gürtel 2 Das Abflugfenster | `programm` | Bestes Programm aus $\vec m(t)$, Optimum am Rand (scharf, Probelauf) | MPP 05 |
| 15 | | `gestelle` | Geringste Kosten, Dockmodule nur in Gestellen (scharf) | MPP 05 |
| 16 | Gürtel 3 Die Bestellung der Kolonie | `vorgaben` | Welche von drei Bestellungen (Menge, Gesamtzahl, Kosten) erfüllbar ist | MPP 06 |
| 17 | | `verhaeltnis` | $t$ zu einer Verhältnisvorgabe (scharf) | MPP 06 |
| 18 | Gürtel 4 Der letzte Flug | `nachbestellung` | Letzter Auftrag: Fehlmengen | MPP 03 |
| 19 | | `preis` | Letztes Angebot: Preis des Dockmoduls | MPP 04 |
| 20 | | `abschied` | Räumung mit Mindestmenge (scharf, Probelauf) | MPP 05 |

### Eine Entscheidung (Runde)

Ein Objekt mit `key`, `titel`, `check`, `lage`, `akte`, `diagramm` (Verflechtungsdiagramm), `tafeln` (Matrizen und Vektoren, landen auch im Speicher des Rechenwerks), entweder `optionen` oder `felder` (`label`, `lo`, `hi`, `schritt`), `frage`, `los`, `erg(ein)` (liefert `G`, `zeilen` der Abrechnung und `lauf` für die Animation), `ziel`, `fallen` (typische Irrtümer mit Rückmeldung), `kalk` (Kalkulationswerte mit `soll` und eigenen Fehlertexten), optional `probe` (Probelauf), `werk` (der Rechenwerk-Ausdruck des Lösungswegs, nur für Prüfung und `?demo`), `erklaere()`, `sag(ein)`, `roh` (Rohdaten für die Nachrechnung in Python) und `scharf`.

### Auswertung

`werte(r, ein)` vergleicht das Ergebnis der Eingabe mit dem der besten Wahl. Richtig ist eine Wahl, wenn sie höchstens 2 % (mindestens 2 Cr) unter der besten liegt, bei scharfen Runden nur die beste selbst (`grenzeOk`). Ein Kapitel ist gemeistert, wenn jede Entscheidung richtig ist und mindestens die Hälfte der Kalkulationswerte stimmt (`gemeistert`). Gemeldet wird je Kapitel über `Kasse.melde` mit dem Schlüssel `aussenposten`.

### Rechenwerk

Rechnet exakt mit Brüchen und entscheidet nichts. Eingabe als Text: Namen aus dem Speicher, Zahlen mit Komma, eigene Matrix `[1 2; 3 4]`, `+ - * /`, Inverse `A^-1`, Klammern, `A | b` löst das Gleichungssystem (Stufenform, dann keine, eine oder unendlich viele Lösungen mit Parametern), `x = …` legt ein Ergebnis ab, das letzte Ergebnis heißt `Erg`. Ein nicht definiertes Produkt oder eine nicht invertierbare Matrix meldet es; ein definiertes, aber sachlich falsches Produkt rechnet es ohne Warnung. Geld kostet nur der Probelauf (`GEBUEHR`).

### Oberfläche

Bildschirme `home`, `plan`, `lauf`, `bericht`, `bilanz` (Zustand `S`, `render()`). Kulisse je Stufe auf einem Canvas hinter der Seite (`ORTE`, `KULISSEN`, `body.st-werft` bzw. `st-guertel`): Mondwerft in kühlem Blaugrau mit Erde, Kraterhorizont und Werftgerüst; Asteroidengürtel in dunklem Violett und Rost mit treibenden Brocken, Bohrturm und wartendem Frachter. In beiden zieht oben eine Kapsel durchs Bild. Datenfarben sind in beiden Stufen gleich. Im Lauf leeren sich die Tanks (`tankSvg`), Module zählen hoch; bei einer Räumung landen alle Bestände zugleich auf null, und in Stufe 2 hebt der Frachter ab. Die Runde zur Frachtrate zeigt zehn Wochen (`wochenSvg`).

## Stellschrauben

| Konstante | Bedeutung | Wert |
|---|---|---|
| `START_KASSE` | Kasse zu Beginn eines Kapitels | 500 Cr |
| `PRAEMIE` | je richtigem Kalkulationswert | 20 Cr |
| `GEBUEHR` | je Probelauf | 15 Cr |
| `SAUBER` | Zuschlag in der Runde zur Frachtrate, wenn jede der zehn Wochen richtig entschieden ist | 40 Cr |
| `STRAFE` | Frachter bleibt am Boden (Gürtel) | 200 Cr |
| `TOL` | Toleranz der Kalkulationswerte | 0,0051 |

Wertebereiche der Ziehungen stehen in `welt`, `raeumung` und den `baue…`-Funktionen. Jede Ziehung läuft über `z.bis(…)` und verwirft Zahlensätze, bei denen eine Falle zu nah an der besten Wahl läge; nach Änderungen dort die Prüfung laufen lassen.

## Sprungmarken und Schalter

`#plan=<n>`, `#lauf=<n>`, `#bericht=<n>`, `#bilanz=<n>` mit n von 1 bis 20 (Tabelle oben) springen in die Entscheidung; die Kasse meldet dabei nichts. Schalter: `?fast` (ohne Animation), `?seed=<Zahl>` (feste Zahlen), `?gut` (alle Entscheidungen bis dorthin bestmöglich, sonst mit einem typischen Irrtum), `?demo` (füllt bei `#plan` Eingaben, Kalkulation und Rechenwerk), `?frei` (aus `kasse.js`: alle Kapitel offen). Beispiel: `index.html?fast&seed=3&demo#plan=14`.

## Prüfen

```
python planspiele/aussenposten/pruefe_logik.py            # 300 Startwerte je Kapitel
python planspiele/aussenposten/pruefe_logik.py 60 -v      # schneller, mit Einzelheiten
```

Node gibt es auf dem Rechner nicht; der Browser-Teil läuft in Edge ohne Fenster (`--headless --dump-dom`). Geprüft wird je Runde: Das Ziel ist die beste Wahl (Optionen und einzelne Zahlen über das ganze Raster, Bestellungen gegen Nachbarn und Zufallseingaben), der Abstand zur nächstbesten Wahl und zu jeder Falle liegt über der Meisterungsgrenze, jede Falle und jede falsche Option hat eine Rückmeldung, Texte enthalten kein „undefined“, und das Rechenwerk liefert mit dem Speicher der Runde den Lösungsweg. Python rechnet danach jeden Zahlensatz aus den Rohdaten mit `fractions.Fraction` nach. Stand 2026-12-20: 300 Startwerte, 0 Fehler in beiden Teilen.

Die Oberfläche wurde über die Sprungmarken in Edge ohne Fenster geladen (Startseite, alle 20 Entscheidungen als Planung, Lauf und Abrechnung, jeweils gut und mit Irrtum, dazu Kapitelbilanz): kein Skriptfehler, kein „undefined“ oder „NaN“ im Text. Gesehen hat das Spiel noch niemand; Layout, Animation und Bedienung des Rechenwerks sind nicht am Bildschirm geprüft.

## Bekannte Lücken

- Sichtung durch den Autor steht aus: Texte, Schwierigkeit, Kulissen, Animation.
- Die Animation zeigt Tanks und Modulzähler. Das Verflechtungsdiagramm mit laufenden Summen an den Knoten („Zeile mal Spalte“), wie im Konzept beschrieben, ist nicht gebaut; das Diagramm steht mit Pfeildicken in den Unterlagen.
- Das Rechenwerk nimmt Text entgegen. Auf einem Tablet ohne Tastatur ist das mühsam; die Knöpfe für Namen und Zeichen helfen nur teilweise.
- Schmale Bildschirme sind nicht bedacht (Hinweis auf der Seite).
