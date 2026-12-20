# Prototyp „Die Bude“

Planspiel zu Zufallsgrößen und Binomialverteilung: eine Glücksrad-Bude entwerfen, kalkulieren und über mehrere Tage betreiben, in Stufen vom Schulfest (Zufallsgrößen) aufs Oktoberfest (Binomialverteilung). Im Mittelpunkt steht das Spiel allein; Team und Duell an einem Rechner sind aufbewahrt und nur mit dem Schalter `?zuzweit` in der Auswahl. Ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Die Bude“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Stufen, Phasen, Stellschrauben, Schauplätze, Sprungmarken, Kapitel und Checks.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Erreichbar über die Startseite `/planspiele/` (`planspiele/README.md`), mit „← Planspiele“ im Startbild. Per Doppelklick lauffähig (Links ins Training und zurück dann ohne Ziel, `PLATTFORM` ist leer), lädt nur MathJax vom CDN. Nichts wird gespeichert. |
| `pruefe_logik.py` | Rechnet das Balancing nach: schneidet die Spiellogik aus `index.html` und führt sie in einem Headless-Browser aus (bestes Angebot je Tag, Pleiterisiko gegen Simulation, Startrad; je Oktoberfest-Kapitel Ziel gegen beste Wahl, nächstbeste Wahlen, Simulation; Checks ohne Kurztext). Läuft rund zwei Minuten. |

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in drei Teile geteilt. Die Trennung ist Absicht: Regeln und Zahlen stehen nur im ersten Teil, Farben und Kulisse nur im zweiten.

**1. Spiellogik (ohne DOM, am Anfang, per Node prüfbar).**

- `GROUPS`, `TEIL`: Besuchergruppen mit zwei Stufen je Gruppe (`stufen`: ab der unteren kommen 60 % der Gruppe, ab der oberen alle).
- `STUFEN`: die Stufen des Aufstiegs, je Stufe `key`, `name`, Schauplatz (`ort`), Name für den Lauf am Stück (`alle`, im Endstand; `alleText` derzeit ungenutzt), `thema` und `kapitel`. Bisher Schulfest (`SOLO`) und Oktoberfest (`WIESN`). Jedes Kapitel bekommt daraus das Feld `stufe` (wie bei Velotec). Die Gliederung Spiel, Stufe, Kapitel, Checks gilt für alle Planspiele (`spiele.md`, „Zuschnitt der Planspiele“).
- `SOLO`, `WIESN`, `DUEL`: die Tage der Budenwoche, der Festwoche und des Duells. Jeder Tag einer Stufe ist ein Kapitel (`nr`, `title`, `kurz` für die Karte in der Auswahl) und nennt unter `checks` seine Spielzug-Checks (`zug`) und Voraussetzungen (`vor`) als `check_id`s; `CHECKS` hält die Kurztexte, `trainingUrl(id)` den Link ins Training (`PLATTFORM`). Schulfest-Tage haben `type: 'bude'` (Besuchermix, Auflage, Konkurrenzbude), Oktoberfest-Tage einen der Binomial-Typen (siehe unten).
- `fieldsOf(design)`: verteilt die Preisfelder auf die 12 Felder des Rads. Ein Entwurf ist `{ e, cats: [{ n, a }, { n, a }, { n, a }] }` (Einsatz, drei Preisstufen mit Anzahl und Auszahlung).
- `statsOf(design)`: alle Kennzahlen eines Entwurfs ($E(A)$, $E(X)$, Varianz, $\sigma$, Quote, Hauptgewinn-Faktor) und `zug`, der Anteil je Gruppe, der überhaupt kommt (0, 0,6 oder 1).
- `share`, `alloc`, `expectDay`: Anteil der Spielenden je Gruppe, Aufteilung zwischen zwei Buden, erwartete Spielzahl und erwarteter Tagesgewinn.
- `riskOf(stats, n, kasse)`: Pleiterisiko und mittlerer Tagesgewinn einschließlich Pleite, gerechnet über die Verteilung der Kasse (keine Simulation).
- `bestDesign(mix, opt)`: bestes Angebot des Tages per Durchprobieren, bewertet mit `riskOf` für die Kasse des Spielers (rund 0,5 s je Aufruf).
- `fehlerbild(design, ex, sd)`: erkennt typische Fehler der Kalkulation ($E(A)$ statt $E(X)$, Vorzeichen, Nieten vergessen, Varianz statt $\sigma$, $E(A)^2$ nicht abgezogen).
- `simulateDay(mix, booths)`: ein Tag, Besucher für Besucher, mit Kassenstand und Schließung bei leerer Kasse.
- `binomPmf`, `binomCdf`, `minOrder`, `intervallP`: Binomialverteilung.
- Oktoberfest: Jedes Kapitel dreht ein Rad mit `hit` Trefferfeldern von 12. Der Typ legt fest, was gewählt wird (`w`): `show` die Bestellung `b` (Abbruch, wenn ein Bär fehlt), `zelt` $\mu$, $\sigma$ und den Spielraum `c` des Intervalls $[\mu-c;\,\mu+c]$, `live` die Zahl der Drehs `n`, `histo` die Bestellung `b` (ohne Abbruch) und die Wette (`wette`). `zielOf(d)` ist die eine richtige Wahl (dafür gibt es die Prämie), `wertOf(d, w)` der erwartete Ertrag einer Wahl, `rangliste(d)` alle Wahlen nach Wert, `simulateShow(d, w)` die Drehs, `abrechnungOf(d, w, res)` der tatsächliche Ertrag aufgeschlüsselt. Hilfen: `kennzahlen`, `minDrehs`, `minSpielraum`, `zeltGrenzen`, `kalkOk`, `wetteP`.
- Nachrechnen: `python planspiele/bude/pruefe_logik.py`. Das `module.exports` am Ende des Teils erlaubt dasselbe mit Node (Logikteil herausschneiden).

**2. Schauplätze (nur Aussehen).** `SCHAUPLAETZE` hält je Schauplatz Name, Farben (`farben`, werden als CSS-Variablen `--<name>` gesetzt und von den Canvas-Zeichnungen gelesen), die Farben der Lichterketten (`birnen`) und den Namen der Kulisse. `KULISSEN` (im dritten Teil) enthält je Kulisse eine Zeichenfunktion für die Silhouette am Horizont. Siehe „Schauplatz austauschen“.

**3. Oberfläche.** `S` hält den Spielstand (`mode`, `stufe`, `einzeln`, `days`, `day`, `cur`, `phase`, `players` mit `kasse`, `design`, `calc`, `total`, `best`; an Oktoberfest-Tagen die Eingaben `w`; während eines Tages `result`; `wdh`, solange ein Tag wiederholt wird). `start(mode, names, stufe, nur)` setzt auch den Schauplatz der Stufe (`wechsleOrt`). `render()` schreibt je Phase den ganzen Bildschirm neu.

| `S.phase` | Bildschirm | Weiter durch |
|---|---|---|
| (kein `S`) | `home`: Kennzeile „Planspiel · Stochastik“, Schild, Einleitung, je Stufe die Kopfzeile „Stufe N · Name“ mit Thema und die Kapitelkarten samt Checks (Name und Kurztext, `checkText`); kein „alle am Stück“ (nur noch für das Team und über Sprungmarken); mit `?zuzweit` zusätzlich Team und Duell | `start(mode, names, stufe, nur)`; `nur` ist der Index des einzeln gespielten Kapitels |
| `handover` | nur Duell: Übergabe an die andere Bude | „Ich bin …“ |
| `design` | Lage des Tages, Marktforschung, Rad mit Reglern, Probedrehen, Kalkulation | „Bude öffnen“ |
| `sim` | Festplatz mit Besucherstrom, Rad, Kasse, Kassenverlauf mit Prognose | „Zur Abrechnung“ → `settle()` |
| `report` | Abrechnung je Bude: Gruppen, Rechnung als Formel, Hinweis zur Kalkulation mit Link ins Training (`lernHinweis`), Pleiterisiko, Prämie, bestes Angebot | „Nächster Tag“ → `beginDay()`; nach falscher Kalkulation einmal „Tag wiederholen“ → zurück zu `design` |
| `showplan` | Oktoberfest-Tag: Bedingungen und Regel, Bühnenrad mit Eingabe (Bestellung, $\mu$/$\sigma$/Spielraum, Drehs, Wette), Werkzeug (Binomial-Rechner, im Zelt mit $P(a \le X \le b)$, beim Stromausfall nur zwei Histogramme) | „Bestellen …“, „Zusagen und öffnen“, „Sendung starten“; gesperrt, bis die Wette gewählt bzw. $\mu$ eingetragen ist (`planFertig`) |
| `showsim` | Bühnenrad, Bärenvorrat oder Zähler, Treffer gegen $n \cdot p$ und $\pm 2\sigma$ mit Marken (Bestellung, Intervallgrenzen, ein Hauptgewinn); im Zelt Erwartung nur bei richtigem $\mu$, Band nur bei richtigem $\sigma$ | „Zur Abrechnung“ → `settleShow()` |
| `showreport` | Rechnung als Formel, Tabelle rund um Wahl und Ziel (`nahTabelle`), bei falscher Wahl Hinweis und Links ins Training, Posten, beste Wahl im Mittel | „Nächster Tag“ |
| `final` | Endstand, Urteil bzw. Sieger | „Zur Auswahl“ |

Bausteine der Oberfläche:

- `wheelSvg(fields, size, id, label, cls)`: das Rad als SVG (Felder, Lichterkranz, Zeiger). `spinTo(id, field, turn, dauer)` dreht es auf ein Feld, `markiere(id, field)` lässt das Feld aufleuchten.
- `topbar()`: Marke, Schauplatz, Tagesleiste, Kassenanzeige. Ändert sich eine Kasse zwischen zwei Bildschirmen, zählt die Anzeige hoch oder herunter (`zaehle`).
- `runSim()`: Zeitschleife des Budentags. Ablauf und Zeitpunkte (wann ein Besucher zahlt, wann die Kasse springt) stehen hier, gezeichnet wird mit `maleBude()` und `drawChart()`.
- `drawChart(canvas, o)`: Kassenverlauf als Treppenlinie, Erwartungsgerade, Band $\mu \pm 2\sigma$; auch für die Abendshow.
- `maleKulisse()`: Hintergrund der ganzen Seite (Himmel, Sterne, Silhouette, Lichterketten) auf dem festen Canvas `#kulisse`.
- `konfetti()`: nur im Endstand bei gutem Ergebnis.

## Anschluss an die Hauptinhalte

War $E(X)$ falsch oder fehlt, zeigt die Abrechnung drei Dinge (`lernHinweis`): das erkannte Fehlerbild in einem Satz (Texte in `FEHLER`), einen Link ins Training des ersten Spielzug-Checks des Tages (neuer Tab, `…/training.html#check-<N>`), und in der Budenwoche den Knopf „Tag wiederholen“. Die Wiederholung gibt es einmal je Tag; sie setzt Kasse und Wertung auf den Stand vor dem Tag zurück und verlangt ein Rad mit anderem Erwartungswert, weil die Abrechnung die Rechnung für das alte Rad schon gezeigt hat. Eine verfehlte Auflage verlinkt zusätzlich den zweiten Spielzug-Check.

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

Erwartungsgerade und Band erscheinen weiterhin nur, wenn $E(X)$ richtig kalkuliert wurde.

Rein schmückend (kein Inhalt): Lichterketten, Sterne, Silhouette, Lichterkranz am Rad, Konfetti. `prefers-reduced-motion` schaltet die schmückenden Animationen ab.

## Schauplatz austauschen

Geplant ist ein Aufstieg vom Schulfest übers Oktoberfest nach Las Vegas. Angelegt ist dafür:

- **Ein Schauplatz ist ein Eintrag in `SCHAUPLAETZE`**: `name`, `farben` (Himmel `nacht1` bis `nacht3`, `schatten`, Glasflächen, Text, die drei Leuchtfarben `licht`, `akzent`, `kuehl`, Radfarben `rad0` bis `rad3` mit Schriftfarben `radt0` bis `radt3`, Markise `mark1`, `mark2`), `birnen`, `kulisse`.
- `setzeSchauplatz(key)` setzt die CSS-Variablen und die Objekte `ORT` und `F`, aus denen alle Canvas-Zeichnungen ihre Farben nehmen. Im CSS und in den Zeichenfunktionen stehen deshalb keine festen Schauplatzfarben; nur Gewinn-Grün und Verlust-Rot sind überall gleich (`--gain`, `--loss`, in `setzeSchauplatz` als `F.gain`, `F.loss`).
- Gruppen und Buden nehmen ihre Farben aus den Leuchtfarben: Familien `licht`, Rechner `kuehl`, Zocker `akzent`; im Duell Bude A `licht`, Bude B `kuehl`.
- Ausgearbeitet ist `schulfest`. `oktoberfest` ist der Schauplatz der zweiten Stufe (Farben und Kulisse noch grob: Zelte, Riesenrad), `vegas` nur eine Farbprobe. Mit `?ort=oktoberfest` oder `?ort=vegas` lässt sich jeder Schauplatz über alle Stufen legen.
- Der Schauplatz hängt an der Stufe (`STUFEN[i].ort`); `start` setzt ihn, „Zur Auswahl“ setzt das Schulfest zurück. Die Texte der Tage stehen je Stufe in `SOLO` bzw. `WIESN`.

## Stellschrauben

Regeln und Zahlen (Spiellogik):

| Wo | Was |
|---|---|
| `FELDER` | Anzahl der Felder (12); steckt auch in Texten und in der Geometrie des Rads (30° je Feld) |
| `GROUPS`, `TEIL` | je Gruppe `max` (Anteil der Spielenden $1 - e/\text{max}$), `stufen` (Familien 4 und 6 Felder, Rechner Quote 60 % und 75 %, Zocker 5- und 8-facher Einsatz) und Regeltext; `TEIL` = 0,6 ist der Anteil auf der unteren Stufe. Die Zusatzregel der Familien (ein Feld mit dem doppelten Einsatz) steht in `statsOf`. Regeltexte von Hand anpassen, wenn sich Stufen ändern |
| `START_KASSE`, `BONUS_EX`, `BONUS_SD` | Startkasse 30 €, Prämien je 10 € |
| `SOLO`, `DUEL` | Tage am Schulfest: Besuchermix, `minQuote`/`fine`, `rival`, `checks` |
| `WIESN` | Tage am Oktoberfest: `n` (Drehs), `hit` (Trefferfelder), `level` (verlangte Wahrscheinlichkeit), `gage`, `cost` (je Bär, je Herz Spielraum, je Dreh), `bonus` (Prämie für genau das Ziel), `fine` (Zelt), `nMax` (Live), `wette` (`a`, `b`, `win`, `loss`; Stromausfall), `checks` |
| `newDesign()` (Oberfläche) | das übernommene Rad am ersten Tag: 1 € Einsatz, 4 × 1 €, 2 × 2 € |
| `riskOf()`: `cap` | Grenze, ab der die Kasse als sicher gilt (Kasse plus sechs Hauptgewinne) |
| `alloc()` | Aufteilung 70/30 zwischen zwei Buden |
| `bestDesign()` | Suchraum des besten Angebots (Einsatz bis 5,50 €, zwei Preisstufen) |

Aussehen und Tempo (Oberfläche):

| Wo | Was |
|---|---|
| `SCHAUPLAETZE` | Farben, Lichterketten, Kulisse je Schauplatz |
| `runSim()`: `gap`, `v`, Startwert von `anim.speed` | Abstand der Besucher (ein Tag dauert bei 1× rund 40 s), Gehtempo, Starttempo 4× |
| `showsim()`: `dt` | Sekunden je Dreh bei 1×: 0,4, ab 100 Drehs 0,04 (Zelt rund 24 s) |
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
| `#kapitel=1` bis `#kapitel=3` | ein Schulfest-Kapitel einzeln, von Anfang an (Startkasse 30 €, übernommenes Rad) |
| `#oktoberfest/kapitel=1` bis `=4` | ein Oktoberfest-Kapitel einzeln; mit `/sim` oder `/report` dahinter gleich mit der richtigen Wahl, mit `?falsch` knapp daneben (eins weniger, Wette verkehrt, Varianz statt $\sigma$) |
| `#design` | Entwurf, Tag 1 |
| `#sim` | Budentag läuft (Entwurf: Einsatz 1,50 €, 5 Felder mit 1,50 €, 1 Feld mit 3 €; Kalkulation richtig, also mit Prognose) |
| `#report` | Abrechnung dieses Tages; mit `?falsch#report` nach falscher Kalkulation (Hinweis, Link, „Tag wiederholen“) |
| `#show` | Festwoche, Abendshow, Planung |
| `#showsim` | Abendshow läuft (14 Bären bestellt) |
| `#showreport` | Abrechnung der Abendshow |
| `#duel` | Duell, Tag 1 läuft; mit `?r#duel` die Abrechnung beider Buden |
| `#final` | Endstand der Budenwoche (Konfetti) |

Schalter in der Adresse, vor der Sprungmarke und mit `&` kombinierbar: `?fast` lässt die Simulation sofort durchlaufen und überspringt Zählanimationen; `?ort=oktoberfest` oder `?ort=vegas` legt einen Schauplatz über alle Stufen; `?falsch` siehe oben; `?zuzweit` zeigt Team und Duell in der Auswahl.

Bisher geprüft (Headless-Browser, 1400 × 850, ohne Fehler in der Konsole): alle Sprungmarken mit Bildschirmfotos, je ein Klick-Durchlauf durch Budenwoche und Duell mit `?fast`, Probedrehen, ein Tag mit leerer Kasse, die beiden Farbproben am Startbildschirm, Entwurf und Budentag. Nach dem inhaltlichen Umbau vom 2026-12-19 (Stufen je Gruppe, Pleiterisiko, Anschluss ans Training) geprüft: `pruefe_logik.py` (Rechnung und Simulation stimmen überein), alle Sprungmarken ohne Fehler in der Konsole, ein Klick-Durchlauf durch die Budenwoche mit falscher Kalkulation, Wiederholung und Sperre bei gleichem Erwartungswert. Die Kapitelauswahl ist am Startbildschirm (Bildschirmfoto) und über `#kapitel=3`, `#kapitel=4` geprüft. Stufe Oktoberfest (2026-12-20): `pruefe_logik.py` (in allen vier Kapiteln ist das Ziel die beste Wahl, Rechnung und Simulation stimmen überein), Bildschirmfotos von Startbildschirm, allen vier Planungen, Zelttag, allen vier Abrechnungen richtig und knapp daneben, ohne Fehler in der Konsole; ein automatischer Klick-Durchlauf durch die ganze Festwoche bis zum Endstand und zurück zur Auswahl. Nicht geprüft: Bildschirmfotos der übrigen Schulfest-Bildschirme nach dem Umbau vom 2026-12-19, von Hand durchgespielt, Tablet, Spiel mit Lernenden, ob die Trainingslinks online beim richtigen Check landen.

## Bekannte Lücken

- Keine Anbindung an die Plattform, kein Speichern. Der Weg ins Training ist ein einfacher Link in einem neuen Tab; ob dort geübt wurde, erfährt das Spiel nicht.
- Braucht Breite (mindestens rund 1000 px); auf dem Handy nicht spielbar.
- Jeder Klick im Entwurf schreibt den Bildschirm neu und lässt MathJax neu setzen (kurzes Flackern der Formeln).
- Ohne Ton.
- Inhaltlich offen (siehe `spiele.md`): die Stufe Las Vegas, weitere Kapitel am Schulfest (Sponsor, Doppeldreh); zurückgestellt: Sperren von Kapiteln und Aufstieg über Stempel.
- Oktoberfest: Kulisse und Farben sind noch die grobe Farbprobe. Die Kasse spielt dort kaum eine Rolle (kein Pleiterisiko); die Wertung läuft über die Prämien.
- Die Eingaben im Zelt verlieren beim Klick auf den Spielraum-Regler den Fokus (der Bildschirm wird neu geschrieben).
- Team und Duell laufen mit den neuen Regeln, sind aber seit dem inhaltlichen Umbau nicht ganz durchgeklickt.
