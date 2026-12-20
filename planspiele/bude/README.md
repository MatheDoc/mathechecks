# Prototyp „Die Bude“

Planspiel zu Zufallsgrößen, Binomialverteilung und Hypothesentests: eine Glücksrad-Bude entwerfen, kalkulieren und über mehrere Tage betreiben, in Stufen vom Schulfest (Zufallsgrößen) übers Oktoberfest (Binomialverteilung) nach Las Vegas (Hypothesentests). Im Mittelpunkt steht das Spiel allein; Team und Duell an einem Rechner sind aufbewahrt und nur mit dem Schalter `?zuzweit` in der Auswahl. Ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Die Bude“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Stufen, Phasen, Stellschrauben, Schauplätze, Sprungmarken, Kapitel und Checks.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Erreichbar über die Startseite `/planspiele/` (`planspiele/README.md`), mit „← Planspiele“ im Startbild. Per Doppelklick lauffähig (Links ins Training und zurück dann ohne Ziel, `PLATTFORM` ist leer), lädt MathJax vom CDN und `../kasse.js` (Kassenanzeige, Stand je Kapitel, Schlösser; `planspiele/README.md`, „Kasse und Aufstieg“). Gespeichert wird nur das Ergebnis je abgeschlossenem Kapitel. |
| `pruefe_logik.py` | Rechnet das Balancing nach: schneidet die Spiellogik aus `index.html` und führt sie in einem Headless-Browser aus (bestes Angebot je Tag, Pleiterisiko gegen Simulation, Startentwurf; am Sponsorentag und beim Doppeldreh die nächstbesten Angebote, beim Doppeldreh zusätzlich das Angebot dessen, der „genau ein Stern“ mit nur einem Pfad rechnet; je Oktoberfest- und Las-Vegas-Kapitel Ziel gegen beste Wahl, nächstbeste Wahlen, Simulation, in Las Vegas $\alpha$, $\beta$ und Ertrag der Nachbarregeln; Checks ohne Kurztext). Läuft unter einer Minute. |

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in drei Teile geteilt. Die Trennung ist Absicht: Regeln und Zahlen stehen nur im ersten Teil, Farben und Kulisse nur im zweiten.

**1. Spiellogik (ohne DOM, am Anfang, per Node prüfbar).**

- `GROUPS`, `TEIL`: Besuchergruppen mit zwei Stufen je Gruppe (`stufen`: ab der unteren kommen 60 % der Gruppe, ab der oberen alle).
- `STUFEN`: die Stufen des Aufstiegs, je Stufe `key`, `name`, Schauplatz (`ort`), Name für den Lauf am Stück (`alle`, im Endstand; `alleText` derzeit ungenutzt), `thema` und `kapitel`. Schulfest (`SOLO`), Oktoberfest (`WIESN`) und Las Vegas (`VEGAS`). Jedes Kapitel bekommt daraus das Feld `stufe` (wie bei Velotec). Die Gliederung Spiel, Stufe, Kapitel, Checks gilt für alle Planspiele (`spiele.md`, „Zuschnitt der Planspiele“).
- `SOLO`, `WIESN`, `VEGAS`, `DUEL`: die Tage der Budenwoche, der Festwoche, der Casino-Nächte und des Duells. Jeder Tag einer Stufe ist ein Kapitel (`nr`, `title`, `kurz` für die Karte in der Auswahl) und nennt unter `checks` seine Spielzug-Checks (`zug`) und Voraussetzungen (`vor`) als `check_id`s; `CHECKS` hält die Kurztexte, `trainingUrl(id)` den Link ins Training (`PLATTFORM`). Schulfest-Tage haben `type: 'bude'` (Besuchermix, Auflage, Konkurrenzbude; dazu `fest` am Sponsorentag und `doppel` beim Doppeldreh), Oktoberfest-Tage einen der Binomial-Typen, Las-Vegas-Nächte einen der Test-Typen (siehe unten).
- Varianten: Ein Kapitel kann unter `varianten` Sätze von Feldern nennen, die seine Zahlen überschreiben (der erste ist leer, also das Kapitel selbst); `text` ist dann eine Funktion des fertigen Kapitels. `varianteOf(k, i)` baut das Kapitel einer Variante, `zieheVariante(k)` (Oberfläche) zieht je Start eine, nie dieselbe wie beim letzten Mal. Varianten haben alle zwölf Kapitel (siehe „Varianten“).
- `fieldsOf(design)`: verteilt die Preisfelder auf die 12 Felder des Rads. Ein Entwurf ist `{ e, cats: [{ n, a }, { n, a }, { n, a }] }` (Einsatz, drei Preisstufen mit Anzahl und Auszahlung), beim Doppeldreh `{ e, t, a1, a2 }` (Einsatz, Sternfelder, Auszahlung bei einem und bei zwei Sternen). `startDesign(d)` ist der Entwurf, mit dem ein Tag beginnt.
- `ausOf(design, fields)`: die Ausgänge eines Spiels mit Wahrscheinlichkeit (12 Felder bzw. 0, 1, 2 Sterne). Alles Weitere rechnet darauf, nicht auf den Feldern.
- `statsOf(design)`: alle Kennzahlen eines Entwurfs ($E(A)$, $E(X)$, Varianz, $\sigma$, Quote, Hauptgewinn-Faktor, `chance` = Wahrscheinlichkeit, mindestens den Einsatz zurückzubekommen) und `zug`, der Anteil je Gruppe, der überhaupt kommt (0, 0,6 oder 1).
- Sponsorentag: `festDesign(fest, x, y)` baut das Rad aus den vorgegebenen Preisen, `sponsorOk(fest, stats)` prüft das Plakat (Zahl der Preisfelder und Quote genau). Nur dann fließt der Zuschuss.
- `share`, `alloc`, `expectDay`: Anteil der Spielenden je Gruppe, Aufteilung zwischen zwei Buden, erwartete Spielzahl und erwarteter Tagesgewinn.
- `riskOf(stats, n, kasse)`: Pleiterisiko und mittlerer Tagesgewinn einschließlich Pleite, gerechnet über die Verteilung der Kasse (keine Simulation).
- `bestDesign(mix, opt)`: bestes Angebot des Tages per Durchprobieren, bewertet mit `riskOf` für die Kasse des Spielers (rund 0,5 s je Aufruf). `tagOpt(d, extra)` liefert die Optionen eines Tages (`minQuote`, `fest`, `doppel`); mit `fest` werden nur die Felderzahlen durchprobiert und der Zuschuss mitgerechnet, mit `doppel` Einsatz, Sternfelder und beide Auszahlungen; `alle: true` gibt alle Angebote nach Wert zurück (fürs Nachrechnen).
- `fehlerbild(design, ex, sd)`: erkennt typische Fehler der Kalkulation ($E(A)$ statt $E(X)$, Vorzeichen, Nieten vergessen, Varianz statt $\sigma$, $E(A)^2$ nicht abgezogen).
- `simulateDay(mix, booths)`: ein Tag, Besucher für Besucher, mit Kassenstand und Schließung bei leerer Kasse.
- `binomPmf` (mit Zwischenspeicher), `binomCdf`, `minOrder`, `intervallP`: Binomialverteilung.
- Oktoberfest: Jedes Kapitel dreht ein Rad mit `hit` Trefferfeldern von 12. Der Typ legt fest, was gewählt wird (`w`): `show` die Bestellung `b` (Abbruch, wenn ein Bär fehlt), `zelt` $\mu$, $\sigma$ und den Spielraum `c` des Intervalls $[\mu-c;\,\mu+c]$, `live` die Zahl der Drehs `n`, `histo` die Bestellung `b` (ohne Abbruch) und die Wette (`wette`). `zielOf(d)` ist die eine richtige Wahl (dafür gibt es die Prämie), `wertOf(d, w)` der erwartete Ertrag einer Wahl, `rangliste(d)` alle Wahlen nach Wert, `simulateShow(d, w)` die Drehs, `abrechnungOf(d, w, res)` der tatsächliche Ertrag aufgeschlüsselt. Hilfen: `kennzahlen`, `minDrehs`, `minSpielraum`, `zeltGrenzen`, `kalkOk`, `wetteP`.
- Las Vegas: `raeder` Glücksräder, davon `faul` manipuliert (Hauptgewinn mit `hit1`/12 statt `hit`/12). Jedes Rad wird $n$-mal zur Probe gedreht; liegt die Zahl der Hauptgewinne im Ablehnungsbereich, wird es stillgelegt. Ein ehrliches Rad, das läuft, bringt `ertrag`, ein manipuliertes, das läuft, kostet `schaden`. Der Typ legt die Wahl fest: `regel` die Grenze `k` (dazu die eingetragenen Fehlerwahrscheinlichkeiten `al`, `be`), `niveau` Seite und `k` (`seite`: `'r'` oder `'l'`), `umfang` den Stichprobenumfang `n` (die Grenze setzt das Spiel zum Signifikanzniveau). `regelOf(d, w)` ist die Regel `{ n, k, seite }`, `fehlerOf(d, r)` liefert $\alpha$ und $\beta$, `testGrund(d, w)` den erwarteten Ertrag ohne Prämien, `testZiel(d)` die richtige Wahl (regel: größter erwarteter Ertrag; niveau: größter Ablehnungsbereich mit $\alpha \le$ `level`; umfang: kleinstes $n$ mit $\beta \le$ `betaMax`), `simulateNacht` und `testAbrechnung` die Nacht. `zielOf`, `wertOf`, `rangliste`, `simulateShow`, `abrechnungOf` gelten für Oktoberfest und Las Vegas gleichermaßen.
- Nachrechnen: `python planspiele/bude/pruefe_logik.py`. Das `module.exports` am Ende des Teils erlaubt dasselbe mit Node (Logikteil herausschneiden).

**2. Schauplätze (nur Aussehen).** `SCHAUPLAETZE` hält je Schauplatz Name, Farben (`farben`, werden als CSS-Variablen `--<name>` gesetzt und von den Canvas-Zeichnungen gelesen), die Farben der Lichterketten (`birnen`) und den Namen der Kulisse. `KULISSEN` (im dritten Teil) enthält je Kulisse eine Zeichenfunktion für die Silhouette am Horizont. Siehe „Schauplatz austauschen“.

**3. Oberfläche.** `S` hält den Spielstand (`mode`, `stufe`, `einzeln`, `days`, `day`, `cur`, `phase`, `players` mit `kasse`, `design`, `calc`, `total`, `best`; an Oktoberfest- und Las-Vegas-Tagen die Eingaben `w`; während eines Tages `result`; `wdh`, solange ein Tag wiederholt wird). `start(mode, names, stufe, nur)` setzt auch den Schauplatz der Stufe (`wechsleOrt`). `render()` schreibt je Phase den ganzen Bildschirm neu.

| `S.phase` | Bildschirm | Weiter durch |
|---|---|---|
| (kein `S`) | `home`: Kennzeile „Planspiel · Stochastik“, Schild, Einleitung, Zahl der gemeisterten Kapitel, je Stufe die Kopfzeile „Stufe N · Name“ mit Thema und die Kapitelkarten samt Checks (Name und Kurztext, `checkText`); kein „alle am Stück“ (nur noch für das Team und über Sprungmarken); mit `?zuzweit` zusätzlich Team und Duell | `start(mode, names, stufe, nur)`; `nur` ist der Index des einzeln gespielten Kapitels |
| `handover` | nur Duell: Übergabe an die andere Bude | „Ich bin …“ |
| `design` | Lage des Tages, Marktforschung, Rad mit Reglern, Probedrehen, Kalkulation; am Sponsorentag das Plakat und nur zwei Regler (Felderzahlen), beim Doppeldreh Regler für Sternfelder und zwei Auszahlungen, in der Kalkulation die Verteilung (drei Wahrscheinlichkeiten) statt $\sigma$ | „Bude öffnen“ |
| `sim` | Festplatz mit Besucherstrom, Rad, Kasse, Kassenverlauf mit Prognose | „Zur Abrechnung“ → `settle()` |
| `report` | Abrechnung je Bude: Gruppen, Rechnung als Formel, Hinweis zur Kalkulation mit Link ins Training (`lernHinweis`), Pleiterisiko, Prämie, bestes Angebot | „Nächster Tag“ → `beginDay()`; nach falscher Kalkulation einmal „Tag wiederholen“ → zurück zu `design` |
| `showplan` | Oktoberfest-Tag: Bedingungen und Regel, Bühnenrad mit Eingabe (Bestellung, $\mu$/$\sigma$/Spielraum, Drehs, Wette), Werkzeug (Binomial-Rechner, im Zelt mit $P(a \le X \le b)$, beim Stromausfall nur zwei Histogramme) | „Bestellen …“, „Zusagen und öffnen“, „Sendung starten“; gesperrt, bis die Wette gewählt bzw. $\mu$ eingetragen ist (`planFertig`) |
| `showsim` | Bühnenrad, Bärenvorrat oder Zähler, Treffer gegen $n \cdot p$ und $\pm 2\sigma$ mit Marken (Bestellung, Intervallgrenzen, ein Hauptgewinn); im Zelt Erwartung nur bei richtigem $\mu$, Band nur bei richtigem $\sigma$ | „Zur Abrechnung“ → `settleShow()` |
| `showreport` | Rechnung als Formel, Tabelle rund um Wahl und Ziel (`nahTabelle`), bei falscher Wahl Hinweis und Links ins Training, Posten, beste Wahl im Mittel | „Nächster Tag“ |
| `testplan` | Las-Vegas-Nacht: Lage und Regel, Diagramm beider Verteilungen mit der Grenze (`maleTest`), Eingabe (Grenze und $\alpha$, $\beta$; Seite und Grenze; Stichprobenumfang), Binomial-Rechner mit $P(X \le k)$ und $P(X \ge k)$ | „Probelauf starten“; gesperrt, bis in „Die Aufsicht“ die Seite gewählt ist (`testFertig`) |
| `testsim` | Probelauf Rad für Rad: Die Trefferzahl läuft in die Verteilung unter $H_0$, jedes Rad bleibt als Marke über seiner Trefferzahl stehen; danach deckt die Nacht auf, welche Räder manipuliert waren (ihre Marken wandern ins untere Diagramm), Kacheln je Rad | „Zur Abrechnung“ → `settleShow()` |
| `testreport` | Hypothesen, Regel, $\alpha$, $\beta$ und erwarteter Ertrag als Formel, Tabelle der Nachbarregeln, Hinweis mit Link ins Training, Posten je Ausgang (richtig, Fehler 1. Art, Fehler 2. Art) | „Nächster Tag“ |
| `final` | Endstand, Urteil bzw. Sieger. Davor hält `meldeKapitel()` ein einzeln gespieltes Kapitel fest (`Kasse.melde`) | „Zur Auswahl“ |

Bausteine der Oberfläche:

- `wheelSvg(fields, size, id, label, cls)`: das Rad als SVG (Felder, Lichterkranz, Zeiger). `spinTo(id, field, turn, dauer)` dreht es auf ein Feld, `markiere(id, field)` lässt das Feld aufleuchten.
- `topbar()`: Marke, Schauplatz, Tagesleiste, Kassenanzeige. Ändert sich eine Kasse zwischen zwei Bildschirmen, zählt die Anzeige hoch oder herunter (`zaehle`).
- `runSim()`: Zeitschleife des Budentags. Ablauf und Zeitpunkte (wann ein Besucher zahlt, wann die Kasse springt) stehen hier, gezeichnet wird mit `maleBude()` und `drawChart()`.
- `drawChart(canvas, o)`: Kassenverlauf als Treppenlinie, Erwartungsgerade, Band $\mu \pm 2\sigma$; auch für die Abendshow.
- `maleKulisse()`: Hintergrund der ganzen Seite (Himmel, Sterne, Silhouette, Lichterketten) auf dem festen Canvas `#kulisse`.
- `konfetti()`: nur im Endstand bei gutem Ergebnis.

## Anschluss an die Hauptinhalte

War $E(X)$ falsch oder fehlt, zeigt die Abrechnung drei Dinge (`lernHinweis`): das erkannte Fehlerbild in einem Satz (Texte in `FEHLER`), einen Link ins Training des ersten Spielzug-Checks des Tages (neuer Tab, `…/training.html#check-<N>`), und in der Budenwoche den Knopf „Tag wiederholen“. Die Wiederholung gibt es einmal je Tag; sie setzt Kasse und Wertung auf den Stand vor dem Tag zurück und verlangt ein Rad mit anderem Erwartungswert, weil die Abrechnung die Rechnung für das alte Rad schon gezeigt hat. Eine verfehlte Auflage verlinkt zusätzlich den zweiten Spielzug-Check. Der Link zu $E(X)$ und $\sigma(X)$ führt immer zu Zufallsgrößen 2; ein verfehltes Plakat verlinkt Zufallsgrößen 5, eine falsche Verteilung beim Doppeldreh Zufallsgrößen 1 (mit eigenem Fehlerbild, wenn bei „genau ein Stern“ nur ein Pfad gezählt wurde). Am Sponsorentag gibt es keine Wiederholung, weil die Abrechnung die Lösung zeigt. In Las Vegas nennt die Abrechnung, in welche Richtung die Regel danebenlag (zu streng, zu vorsichtig, Signifikanzniveau überschritten, falsche Seite, vertauschte Fehler), und verlinkt den Spielzug-Check.

## Varianten

Jeder Start eines Kapitels bringt andere Zahlen (Grundsatz in `spiele.md`); die richtige Wahl und die Abrechnung werden aus den Zahlen berechnet. Alle Varianten sind mit `pruefe_logik.py` nachgerechnet.

| Kapitel | Was variiert | Varianten: richtige Wahl |
|---|---|---|
| Kindertag | das übernommene Rad (`start`) und der Besuchermix | übernommen wird 4 × 1 € und 2 × 2 € · 5 × 1 € und 1 × 2,50 € · bei 1,50 € Einsatz 4 × 1,50 € und 1 × 3 € · 3 × 1 € und 2 × 2 € (bringt 75 %, 84 %, 60 %, 51 % des besten Angebots) |
| Die Auflage | verlangte Quote, Strafe, Besuchermix | 60 % · 65 % · 55 % · 60 % mit 50 € Strafe; kein festes Ziel |
| Doppeldreh | der Vorschlag zu Tagesbeginn (`start`) und der Besuchermix | 3 Sternfelder, 1 € und 4 € · 4 Sternfelder, 1 € und 3 € · bei 1,50 € Einsatz 3 Sternfelder, 1,50 € und 5 € · 3 Sternfelder, 1,50 € und 3 €; kein festes Ziel |
| Das Finale | Krauses Rad und der Besuchermix | Krause: 3 €, 1 × 24 € · 2,50 €, 1 × 20 € · 3 €, 2 × 15 € · 2 €, 1 × 16 €; kein festes Ziel |
| Sponsor | die zwei Preise und die Zahl der Preisfelder (Einsatz 2 €, Quote 75 %) | 2 € und 5 €, 6 Felder: 4 und 2 · 1 € und 4 €, 6 Felder: 2 und 4 · 2 € und 6 €, 5 Felder: 3 und 2 · 3 € und 5 €, 4 Felder: 1 und 3 |
| Abendshow | Drehs, Bärenfelder, verlangte Wahrscheinlichkeit | 60, 2, 95 %: 15 Bären · 48, 2, 95 %: 12 · 72, 2, 95 %: 17 · 54, 3, 90 %: 18 · 66, 3, 95 %: 22 |
| Großes Zelt | Drehs | 600: $[37;63]$ · 480: $[28;52]$ · 540: $[32;58]$ · 660: $[41;69]$ |
| Hauptgewinn live | verlangte Wahrscheinlichkeit (und Kosten je Dreh) | 90 %: 27 Drehs · 85 %: 22 · 80 %: 19 · 95 % (1 € je Dreh): 35 |
| Stromausfall | Drehs, verlangte Wahrscheinlichkeit, Wette | 36, 90 %: 9 Bären, Wette 4 bis 8 (+20/−40) annehmen · 30, 90 %: 8, Wette 3 bis 7 (+15/−40) annehmen · 42, 90 %: 10, Wette 6 bis 9 (+20/−40) ablehnen · 36, 95 %: 10, Wette 5 bis 8 (+30/−30) annehmen · 42, 95 %: 11, Wette 5 bis 9 (+10/−40) ablehnen |
| Der Tipp | Probedrehs, Schaden | 120, 200 €: ab 15 · 96, 250 €: ab 12 · 108, 200 €: ab 14 · 132, 300 €: ab 16 · 144, 250 €: ab 18 (die beste Regel liegt immer unter der 5-%-Regel: bei 96 Probedrehs um zwei, sonst um eins) |
| Die Aufsicht | Probedrehs | 240: ab 28 · 180: ab 22 · 204: ab 25 · 276: ab 32 · 300: ab 34 |
| Die Versicherung | Signifikanzniveau, zulässiges $\beta$ | 5 %, 10 %: $n=132$ · 10 %, 10 %: 120 · 5 %, 5 %: 180 · 10 %, 5 %: 144 |

Eine neue Variante muss bestehen: Das Ziel ist die beste Wahl (`pruefe_logik.py` meldet sonst „WEICHT AB“ bzw. „FEHLER“), keine Wahrscheinlichkeit liegt knapp an ihrer Schwelle (beim Stromausfall so weit weg, dass man sie aus dem Histogramm ablesen kann; dort außerdem $n\ge 30$ und Erwartungswert höchstens 8, sonst passt die Verteilung nicht in den Ausschnitt), im Zelt ist $\mu$ ganzzahlig, am Sponsorentag trifft der Vorschlag zu Tagesbeginn das Plakat nicht. Kindertag, Auflage, Doppeldreh und Finale haben kein festes Ziel: Das beste Angebot rechnet das Spiel je Variante aus, dort genügt ein Blick, dass es nicht entartet (beim Doppeldreh kippt es ab etwa 60 Zockern in ein reines Zocker-Rad). `start` gilt nur, wenn das Kapitel einzeln gespielt wird oder der erste Tag ist; in der Budenwoche am Stück behält man sonst sein Rad vom Vortag. Wer sich ein eigenes Rad samt $E(X)$ merkt, kann es an diesen vier Tagen weiterhin jedes Mal bauen.

## Gemeistert

`meldeKapitel()` legt fest, wann ein Kapitel als gemeistert gilt (daran hängt das Schloss des nächsten): Die Rechnung des Kapitels stimmt im ersten Versuch. Schulfest: $E(X)$ richtig und der Tag nicht wiederholt, dazu Auflage eingehalten, Plakat getroffen bzw. Verteilung richtig. Oktoberfest und Las Vegas: genau die richtige Wahl (die mit der Prämie). Das Geld entscheidet nicht, weil eine Pleite auch bei richtiger Rechnung vorkommt.

## Animationen und was sie zeigen sollen

| Animation | Didaktischer Sinn |
|---|---|
| Rad dreht je Spiel auf das gezogene Feld; Probedrehen im Entwurf mit Auszahlung und Gewinn der Bude | $X = e - A$ ist eine Zufallsgröße: ein Dreh, ein Wert |
| Kassenanzeige springt je Spiel, darunter Spielzahl und Mittelwert je Spiel | Der Mittelwert pendelt sich mit wachsender Spielzahl ein |
| Kassenverlauf als leuchtende Treppenlinie neben der Erwartungsgeraden | Gesetz der großen Zahlen: Die Kasse folgt über viele Spiele der Geraden |
| Band $\mu \pm 2\sigma$ als Trichter | Die absolute Streuung wächst mit $\sqrt{n}$, also langsamer als der Gewinn |
| Kleines Rad in der Bude auf dem Festplatz mit den echten Feldern, Münzen zur Bude und zurück | Wer spielt und was es kostet, bleibt im Strom sichtbar; Gruppen an Farbe und Kopfform erkennbar |
| Bärenvorrat leert sich, Linie nähert sich der Bestellmenge | Die Bestellung ist ein Quantil der Binomialverteilung |
| Großes Zelt: 600 Drehs, Trefferlinie im Band $\mu \pm 2\sigma$ zwischen den zugesagten Grenzen | Die $2\sigma$-Umgebung enthält rund 95 % der Fälle |
| Doppeldreh: Das Rad dreht je Spiel zweimal nacheinander, im Probedrehen mit Ansage nach dem ersten Dreh | Ein Spiel ist ein zweistufiges Zufallsexperiment; der Wert von $X$ hängt an beiden Stufen |
| Las Vegas, Planung: zwei Histogramme übereinander (Rad ehrlich, Rad manipuliert), die Grenze der Regel läuft durch beide; gefärbt sind oben der Ablehnungsbereich, unten der Annahmebereich | Fehler 1. Art und Fehler 2. Art sind Flächen in zwei verschiedenen Verteilungen; wer die Grenze verschiebt, tauscht den einen gegen den anderen |
| Las Vegas, Probelauf: Die Trefferzahl des laufenden Rads wandert als Marke nach rechts in die Verteilung unter $H_0$ und bleibt über ihrem Wert stehen | Entschieden wird nach dem Bereich, in dem das Stichprobenergebnis landet, nicht nach der Wahrheit |
| Las Vegas, Aufdecken: Die Marken der manipulierten Räder fallen ins untere Diagramm, richtige Entscheidungen werden grün, Fehler rot | Ein ehrliches Rad im Ablehnungsbereich ist der Fehler 1. Art, ein manipuliertes im Annahmebereich der Fehler 2. Art; beide kommen auch bei der besten Regel vor |

Erwartungsgerade und Band erscheinen weiterhin nur, wenn $E(X)$ richtig kalkuliert wurde.

Rein schmückend (kein Inhalt): Lichterketten, Sterne, Silhouette, Lichterkranz am Rad, Konfetti. `prefers-reduced-motion` schaltet die schmückenden Animationen ab.

## Schauplatz austauschen

Der Aufstieg führt vom Schulfest übers Oktoberfest nach Las Vegas. Angelegt ist dafür:

- **Ein Schauplatz ist ein Eintrag in `SCHAUPLAETZE`**: `name`, `farben` (Himmel `nacht1` bis `nacht3`, `schatten`, Glasflächen, Text, die drei Leuchtfarben `licht`, `akzent`, `kuehl`, Radfarben `rad0` bis `rad3` mit Schriftfarben `radt0` bis `radt3`, Markise `mark1`, `mark2`), `birnen`, `kulisse`.
- `setzeSchauplatz(key)` setzt die CSS-Variablen und die Objekte `ORT` und `F`, aus denen alle Canvas-Zeichnungen ihre Farben nehmen. Im CSS und in den Zeichenfunktionen stehen deshalb keine festen Schauplatzfarben; nur Gewinn-Grün und Verlust-Rot sind überall gleich (`--gain`, `--loss`, in `setzeSchauplatz` als `F.gain`, `F.loss`).
- Gruppen und Buden nehmen ihre Farben aus den Leuchtfarben: Familien `licht`, Rechner `kuehl`, Zocker `akzent`; im Duell Bude A `licht`, Bude B `kuehl`.
- Ausgearbeitet ist `schulfest`. `oktoberfest` ist der Schauplatz der zweiten Stufe (Farben und Kulisse noch grob: Zelte, Riesenrad), `vegas` der der dritten (Farben und Kulisse der früheren Farbprobe: Hochhäuser, Suchscheinwerfer). Mit `?ort=oktoberfest` oder `?ort=vegas` lässt sich jeder Schauplatz über alle Stufen legen.
- Der Schauplatz hängt an der Stufe (`STUFEN[i].ort`); `start` setzt ihn, „Zur Auswahl“ setzt das Schulfest zurück. Die Texte der Tage stehen je Stufe in `SOLO`, `WIESN` bzw. `VEGAS`.

## Stellschrauben

Regeln und Zahlen (Spiellogik):

| Wo | Was |
|---|---|
| `FELDER` | Anzahl der Felder (12); steckt auch in Texten und in der Geometrie des Rads (30° je Feld) |
| `GROUPS`, `TEIL` | je Gruppe `max` (Anteil der Spielenden $1 - e/\text{max}$), `stufen` (Familien 4 und 6 Felder, Rechner Quote 60 % und 75 %, Zocker 5- und 8-facher Einsatz) und Regeltext; `TEIL` = 0,6 ist der Anteil auf der unteren Stufe. Die Zusatzregel der Familien (ein Feld mit dem doppelten Einsatz) steht in `statsOf`. Regeltexte von Hand anpassen, wenn sich Stufen ändern |
| `START_KASSE`, `BONUS_EX`, `BONUS_SD`, `BONUS_VERT` | Startkasse 30 €, Prämien je 10 € ($E(X)$, $\sigma(X)$, Verteilung beim Doppeldreh; in Las Vegas $\alpha$ und $\beta$) |
| `SOLO`, `DUEL` | Tage am Schulfest: Besuchermix, `minQuote`/`fine`, `rival`, `checks`; Sponsor: `fest` (`e`, `a` = die zwei Preise, `felder`, `quote`, `zuschuss`, `name`; der Plakattext steht in `design()`); Doppeldreh: `doppel` |
| `startDesign()` | das übernommene Rad (1 € Einsatz, 4 × 1 €, 2 × 2 €; eine Variante kann es mit `start` ersetzen), der Vorschlag am Sponsorentag (3 × 2 €, 1 × 5 €) und beim Doppeldreh (1 €, 3 Sternfelder, 1 € und 4 €) |
| `VEGAS` | Nächte in Las Vegas: `n` (Probedrehs), `hit`/`hit1` (Hauptgewinnfelder ehrlich/manipuliert), `raeder`, `faul`, `ertrag`, `schaden`, `bonus`; Aufsicht: `level`, `fine`; Versicherung: `level`, `betaMax`, `cost` (je Schritt), `nMin`, `nMax`, `nStep` |
| `varianten` (in `SOLO`, `WIESN`, `VEGAS`) | Zahlensätze je Kapitel, siehe „Varianten“ |
| `WIESN` | Tage am Oktoberfest: `n` (Drehs), `hit` (Trefferfelder), `level` (verlangte Wahrscheinlichkeit), `gage`, `cost` (je Bär, je Herz Spielraum, je Dreh), `bonus` (Prämie für genau das Ziel), `fine` (Zelt), `nMax` (Live), `wette` (`a`, `b`, `win`, `loss`; Stromausfall), `checks` |
| `riskOf()`: `cap` | Grenze, ab der die Kasse als sicher gilt (Kasse plus sechs Hauptgewinne) |
| `alloc()` | Aufteilung 70/30 zwischen zwei Buden |
| `bestDesign()` | Suchraum des besten Angebots (Einsatz bis 5,50 €, zwei Preisstufen; Doppeldreh: 1 bis 6 Sternfelder, ein Stern bis zum 3-Fachen, zwei Sterne bis zum 12-Fachen des Einsatzes) |

Aussehen und Tempo (Oberfläche):

| Wo | Was |
|---|---|
| `SCHAUPLAETZE` | Farben, Lichterketten, Kulisse je Schauplatz |
| `runSim()`: `gap`, `v`, Startwert von `anim.speed` | Abstand der Besucher (ein Tag dauert bei 1× rund 40 s), Gehtempo, Starttempo 4× |
| `showsim()`: `dt` | Sekunden je Dreh bei 1×: 0,4, ab 100 Drehs 0,04 (Zelt rund 24 s) |
| `testsim()`: `jeRad`, `pause`, `auf` | Sekunden je Rad im Probelauf bei 1× (1,5), Pause vor dem Aufdecken, Dauer des Aufdeckens |
| `maleTest()` | Ausschnitt der Histogramme ($n p_0 - 4\sigma$ bis $n p_1 + 4\sigma$), Farben der Fehler, Größe der Marken |
| `calcOk()`, `testKalk()` | Toleranz der Wahrscheinlichkeiten (vier Nachkommastellen; Verteilung auch als Bruch) |
| `histogramm()` | Ausschnitt $k = 0$ bis 16 und Gitterlinien der Ausdrucke (Einzel: 0,01, kumuliert: 0,05) |
| `probedrehen()` | Dauer des Probedrehens (3,2 s, vier Umdrehungen) |
| `maleBude()`, `BUDE_GROSS` | Aussehen und Größe der Bude auf dem Festplatz |
| `maleKulisse()`, `KULISSEN` | Sterne, Lichterketten, Silhouetten |
| `calcOk()` | Toleranz der Kalkulation (auf Cent) |

## Prüfen

Sprungmarken (jede startet einen Spielstand mit festem Entwurf):

| Adresse | Zeigt |
|---|---|
| `index.html` | Startbildschirm |
| `#kapitel=1` bis `#kapitel=5` | ein Schulfest-Kapitel einzeln, von Anfang an (Startkasse 30 €, Startentwurf); bei Sponsor (3) und Doppeldreh (4) mit `/sim` oder `/report` dahinter gleich mit dem besten Angebot und richtiger Kalkulation, mit `?falsch` knapp daneben (5 und 1 Feld; Verteilung mit nur einem Pfad) |
| `#oktoberfest/kapitel=1` bis `=4` | ein Oktoberfest-Kapitel einzeln; mit `/sim` oder `/report` dahinter gleich mit der richtigen Wahl, mit `?falsch` knapp daneben (eins weniger, Wette verkehrt, Varianz statt $\sigma$) |
| `#vegas/kapitel=1` bis `=3` | ein Las-Vegas-Kapitel einzeln; mit `/sim` oder `/report` gleich mit der richtigen Wahl, mit `?falsch` knapp daneben (Grenze eins zu hoch und $\alpha$, $\beta$ vertauscht; Signifikanzniveau überschritten; eine Stufe zu wenig Probedrehs) |
| `#vegas` | Casino-Nächte am Stück, Planung der ersten Nacht |
| `#design` | Entwurf, Tag 1 |
| `#sim` | Budentag läuft (Entwurf: Einsatz 1,50 €, 5 Felder mit 1,50 €, 1 Feld mit 3 €; Kalkulation richtig, also mit Prognose) |
| `#report` | Abrechnung dieses Tages; mit `?falsch#report` nach falscher Kalkulation (Hinweis, Link, „Tag wiederholen“) |
| `#show` | Festwoche, Abendshow, Planung |
| `#showsim` | Abendshow läuft (14 Bären bestellt) |
| `#showreport` | Abrechnung der Abendshow |
| `#duel` | Duell, Tag 1 läuft; mit `?r#duel` die Abrechnung beider Buden |
| `#final` | Endstand der Budenwoche (Konfetti) |

Schalter in der Adresse, vor der Sprungmarke und mit `&` kombinierbar: `?fast` lässt die Simulation sofort durchlaufen und überspringt Zählanimationen; `?ort=oktoberfest` oder `?ort=vegas` legt einen Schauplatz über alle Stufen; `?falsch` siehe oben; `?zuzweit` zeigt Team und Duell in der Auswahl; `?frei` öffnet alle Kapitel und bleibt gemerkt (`?frei=0` nimmt es zurück); `?var=<n>` legt die Variante fest (0 = die Zahlen des Kapitels selbst). Sprungmarken nehmen ohne `?var` die Variante 0.

Bisher geprüft (Headless-Browser, 1400 × 850, ohne Fehler in der Konsole): alle Sprungmarken mit Bildschirmfotos, je ein Klick-Durchlauf durch Budenwoche und Duell mit `?fast`, Probedrehen, ein Tag mit leerer Kasse, die beiden Farbproben am Startbildschirm, Entwurf und Budentag. Nach dem inhaltlichen Umbau vom 2026-12-19 (Stufen je Gruppe, Pleiterisiko, Anschluss ans Training) geprüft: `pruefe_logik.py` (Rechnung und Simulation stimmen überein), alle Sprungmarken ohne Fehler in der Konsole, ein Klick-Durchlauf durch die Budenwoche mit falscher Kalkulation, Wiederholung und Sperre bei gleichem Erwartungswert. Die Kapitelauswahl ist am Startbildschirm (Bildschirmfoto) und über `#kapitel=3`, `#kapitel=4` geprüft. Stufe Oktoberfest (2026-12-20): `pruefe_logik.py` (in allen vier Kapiteln ist das Ziel die beste Wahl, Rechnung und Simulation stimmen überein), Bildschirmfotos von Startbildschirm, allen vier Planungen, Zelttag, allen vier Abrechnungen richtig und knapp daneben, ohne Fehler in der Konsole; ein automatischer Klick-Durchlauf durch die ganze Festwoche bis zum Endstand und zurück zur Auswahl. Ausbau vom 2026-12-20 (Sponsor, Doppeldreh, Stufe Las Vegas): `pruefe_logik.py` (in allen sieben Oktoberfest- und Las-Vegas-Kapiteln ist das Ziel die beste Wahl, am Sponsorentag trifft genau eine Aufteilung das Plakat, Rechnung und Simulation stimmen überein); Bildschirmfotos von Startbildschirm, Entwurf und Abrechnung von Sponsor und Doppeldreh (richtig und mit falscher Verteilung), Budentag des Doppeldrehs, allen drei Las-Vegas-Planungen, Probelauf (laufend und aufgedeckt) und drei Abrechnungen (richtig und knapp daneben), ohne Fehler in der Konsole; ein automatischer Klick-Durchlauf mit `?fast` durch alle zwölf Kapitel einzeln (mit Wiederholung der Schulfest-Tage), durch die Budenwoche als Team und durch Festwoche und Casino-Nächte am Stück bis zurück zur Auswahl, ohne Skriptfehler. Nicht geprüft: Bildschirmfotos der übrigen Schulfest-Bildschirme nach dem Umbau vom 2026-12-19, von Hand durchgespielt, Tablet, Spiel mit Lernenden, ob die Trainingslinks online beim richtigen Check landen.

## Bekannte Lücken

- Keine Anbindung an die Plattform; der Stand liegt nur im Browser. Der Weg ins Training ist ein einfacher Link in einem neuen Tab; ob dort geübt wurde, erfährt das Spiel nicht.
- Braucht Breite (mindestens rund 1000 px); auf dem Handy nicht spielbar.
- Jeder Klick im Entwurf schreibt den Bildschirm neu und lässt MathJax neu setzen (kurzes Flackern der Formeln).
- Ohne Ton.
- Inhaltlich zurückgestellt (siehe `spiele.md`): Das Finale hat noch keine Prüfungsrolle.
- Doppeldreh: Mehrere Angebote liegen dicht hinter dem besten. Der Abstand zwischen Rechnen und Probieren entsteht dort über die Schwellen der Gruppen und die Prämien, nicht über einen einzelnen richtigen Entwurf.
- Las Vegas: Der Probelauf zeigt je Rad nur die Trefferzahl, nicht die einzelnen Drehs (120 bis 240 je Rad). Die Kasse spielt wie am Oktoberfest kaum eine Rolle; die Beträge sind größer als in den ersten Stufen, die Endstände der Stufen sind nicht vergleichbar. Kulisse und Farben sind die frühere Farbprobe.
- Die Regler für Grenze und Stichprobenumfang gehen in Einerschritten bzw. 12er-Schritten; wer weit vom Startwert weg will, klickt oft.
- Oktoberfest: Kulisse und Farben sind noch die grobe Farbprobe. Die Kasse spielt dort kaum eine Rolle (kein Pleiterisiko); die Wertung läuft über die Prämien.
- Die Eingaben im Zelt verlieren beim Klick auf den Spielraum-Regler den Fokus (der Bildschirm wird neu geschrieben).
- Team und Duell laufen mit den neuen Regeln, sind aber seit dem inhaltlichen Umbau nicht ganz durchgeklickt.
