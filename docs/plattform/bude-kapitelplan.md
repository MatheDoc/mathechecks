# Kapitelplan Die Bude (Umbau auf das Kapitelmuster)

Stand 2026-12-26, mit dem Autor abgestimmt („Passt soweit“). **Gebaut:** Krauses Erbe mit dem Spielrahmen und Die Abendshow, aus dem Prototyp umgezogen (beide 2026-12-25), Das Plakat, Auf Sendung, Das gezinkte Rad und Das Kleingedruckte (alle vier 2026-12-26), alle in `planspiele/bude-1/`, Sichtung offen. Damit ist das neue Spiel vollständig. Als Nächstes ersetzt es das alte in `planspiele/bude/`; bis dahin bleibt das alte Spiel mit zwölf Kapiteln online. Regeln der Kapitel: `spiele-kapitelmuster.md`. Wer beim Bauen etwas Besseres findet, schlägt es vor.

ZG = `stochastik__zufallsgroessen__NN`, BV = `stochastik__binomialverteilung__NN`, HT = `stochastik__hypothesentests__NN`.

## Aufteilung der Stochastik

Die Bude deckt Zufallsgrößen, Binomialverteilung und Hypothesentests ab (17 Checks), Deadstock Zufallsexperimente, mehrstufige Zufallsexperimente und bedingte Wahrscheinlichkeiten (18 Checks). Kein Check kommt doppelt vor. Grenzen an den Berührungsstellen:

- **Fehlalarm:** Deadstock fragt, wie viele Alarme echte Fälschungen sind. Las Vegas fragt, wie oft die Regel ein ehrliches Rad trifft. Wie viele Räder gezinkt sind, wird deshalb in Las Vegas nicht verraten.
- **Bäume:** Die Bude nutzt sie nur, um eine Verteilung aufzustellen.
- **Gesetz der großen Zahlen:** Danach fragt nur Deadstock, die Bude zeigt es im Lauf.
- **Umschlag:** nur in der Abendshow, nicht am Schulfest und nicht in Deadstock.

Deadstock kommt im Stoff zuerst und steht auf der Planspielseite vor der Bude.

## Drei Stufen, sechs Kapitel, je zwei Entscheidungen

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Schulfest | Krauses Erbe | Wie hoch darf der Hauptgewinn höchstens sein, damit im Schnitt genug für die Klassenfahrt bleibt? | Nach einem Pechvormittag deckt der Förderverein Verluste nur, wenn der Betrag pro Spiel nicht zu stark schwankt → neuer Hauptgewinn, oder bleibt er? | ZG 02, 03, 04 |
| | Das Plakat | Der Sponsor verspricht einen Anteil Gewinnfelder und eine Rückzahlung: Wie viele Felder bekommt jeder der zwei Preise? | Krause lockt mit Doppeldrehs, du ziehst nach → kleinster Preis für zwei Treffer, mit dem das Plakat noch stimmt | ZG 05, 01, 04 |
| Oktoberfest | Die Abendshow | Wie viele Preise nachbestellen? | mehr Gäste oder ein Gewinnfeld mehr → Mindestbetrag für die Wette, dann Umschlag | BV 02, 03, 04, 05, 06, 07 |
| | Auf Sendung | Welche Spanne um den Durchschnitt sagst du der Zeitung zu? | Das Fernsehen will live eine Mindestzahl an Gewinnen → Wie viele Drehs Sendezeit buchst du? | BV 09, 08, 06, 01 |
| Las Vegas | Das gezinkte Rad | Ab welcher Trefferzahl im Probelauf wird ein Rad stillgelegt? | Die Technik findet den Magneten, die gezinkte Trefferchance ist bekannt → neue Grenze, damit kaum ein gezinktes Rad durchrutscht und trotzdem möglichst wenige ehrliche stillstehen | HT 01, 02 |
| | Das Kleingedruckte | Die Versicherung begrenzt beide Fehler: Wie viele Probedrehs reichen gerade? | Die Fälscher nehmen schwächere Magnete → Ab welcher Trefferchance garantierst du, sie zu finden? | HT 03, 02 |

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Krauses Erbe | geerbter Hauptgewinn zu hoch, zu niedrig oder passend; die Schwankungsgrenze zwingt zum Senken oder nicht |
| Das Plakat | Plakat nennt Gewinne oder Nieten; zweiter Dreh am eigenen Rad oder an einem mit anderer Felderzahl |
| Die Abendshow | wie im Prototyp: Restbestand, Vorrat reicht, nur Kartons; Gäste oder Feld; Umschlag über oder unter dem fairen Betrag |
| Auf Sendung | verlangte Sicherheit 90, 95 oder 99 %; Spanne in Stück oder Prozent; geplante Sendezeit reicht oder nicht |
| Das gezinkte Rad | Rad zahlt zu oft (Casino geschädigt, rechtsseitig) oder zu selten (Gäste betrogen, linksseitig); Grenze rückt nach oben oder unten |
| Das Kleingedruckte | Signifikanzniveau; Seite; Zahl der Probedrehs für Entscheidung 2 gekürzt oder aufgestockt |

Nur als Fragen, nicht als Entscheidung:

- **BV 08** (Kenngrößen aus σ), große Frage in Auf Sendung: Vom Vorjahr gibt es nur einen Zettel mit Durchschnitt und Schwankung. Wie viele Gewinnfelder hatte das Rad?
- **BV 01** (Eigenschaften), Auf Sendung: Bei einer Verlosung ohne Zurücklegen führt der Binomial-Rechner in die Irre.
- **BV 04, 05** (Histogramme), Abendshow: wenn der Rechner ausfällt.
- **ZG 03** (interpretieren), Krauses Erbe: etwa was nach 200 Spielen im Schnitt in der Kasse liegt.

## Beispielzahlen (in Python nachgerechnet)

- **Krauses Erbe:** 2 € Einsatz, 12 Felder, davon 3 zu 2 € und 1 Hauptgewinn, mindestens 0,50 € im Schnitt: höchstens 12 €. Mit σ höchstens 2,60 € (das 1,3-Fache des Einsatzes) nur noch 9 €, mit σ höchstens 3,50 € bleibt es bei 12 €. σ ist 3,28 € bei 12 € und 2,49 € bei 9 €.
- **Das Plakat:** 4 von 12 Gewinnfeldern, 2 € Einsatz, 75 % Rückzahlung, ein Treffer zahlt 2 €: zwei Treffer 5,50 €. Wer bei einem Treffer nur einen Pfad zählt, kommt auf 9,50 €. Für Entscheidung 1 gibt ein Rad mit 20 Feldern weit mehr brauchbare Zahlensätze her als eines mit 12; gebaut ist es mit 20 oder 25 Feldern.
- **Auf Sendung:** 5 Plüschbären mit mindestens 90 %: 46 Drehs, der Dreisatz sagt 30. Bei der Spanne trifft „2σ, abgerundet“ für 95 % in 101 von 123 geprüften Fällen, für 90 und 99 % nie; deshalb wechselt die Sicherheit. Gebaut mit 95 % halb so oft wie 90 und 99 %, die Faustregel bringt damit im Mittel 26 von 100 Punkten. Zettel: Durchschnitt 90, σ ≈ 8,66 ergibt p ≈ 1/6 und 540 Drehs.
- **Das gezinkte Rad:** ehrlich 10 %, 200 Probedrehs, Niveau 5 %: rechtsseitig ab 28, linksseitig bis 12. Gebaut mit Niveau 1, 5 oder 10 % und höchstens 1, 2, 5 oder 10 % übersehenen Rädern, beide nie gleich. Die beste Faustregel bringt im Mittel 31 von 100 Punkten.
- **Das Kleingedruckte:** ehrlich 10 %, gezinkt 18 %, Niveau 5 %, höchstens 10 % übersehen, Schritte von 10: 160 Probedrehs (Grenze 23). 170 reichen wieder nicht, weil die Grenze mitspringt. Bei 210 Drehs findet der Test Räder ab rund 17 % Trefferchance mit mindestens 90 %. Gebaut mit Niveau 1, 5 oder 10 % und höchstens 2, 5, 10 oder 20 % übersehenen Rädern, beide nie gleich; die Trefferchance in Entscheidung 2 ist in Zehntelprozent gesucht, weil ganze Prozent zu oft auch bei falschem Rechenweg passten. Beide Vorgaben zu vertauschen bringt im Mittel 23 von 100 Punkten, nie die volle Zahl.

## Auswahlobjekte

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Schulfest | Konfettirad, Discorad, Löwenrad | 1 €, 2 €, 5 € Einsatz |
| Oktoberfest | Riesenbär, Plüschbär, Lebkuchenherz | 1, 2, 5 von 12 Feldern (wie im Prototyp) |
| Las Vegas | Silver Comet, Mustang, Cactus Queen | ehrliche Trefferchance 1/20, 1/10, 1/4; Beträge in Dollar |

## Werkzeuge

Der Rechner wertet aus, der Ansatz liegt beim Schüler.

- **Verteilungstabelle** (neu, Schulfest): Werte und Wahrscheinlichkeiten eintragen, sie liefert Summe, E(X) und σ. Dass ein Wert Einsatz minus Auszahlung ist, sagt sie nicht. In Krauses Erbe gibt es sie erst ab Samstag, die Kassenwartin bringt sie mit (Autor, 2026-12-25): So wird E(X) am Freitag selbst gerechnet, und der Hauptgewinn von Entscheidung 1 lässt sich nicht mit ihr durch Probieren finden.
- **Gleichungslöser** (für Das Plakat gebaut): zwei Gleichungen mit zwei Unbekannten, aufgestellt werden sie selbst. Er steht am Vormittag bereit, am Nachmittag löst ihn die Verteilungstabelle ab.
- **Binomial-Rechner** (im Prototyp vorhanden): Oktoberfest und Las Vegas. n, p und Grenzen wählt der Schüler; Ausprobieren ist hier der richtige Weg.
- **Zwei Histogramme übereinander** (Idee aus dem alten Las Vegas): Verteilung des ehrlichen und des gezinkten Rads mit der Grenze, ohne Wahrscheinlichkeiten. Gebaut in `bude-gemeinsam/vegas.js`; die Grenze wandert unter dem Zeiger probeweise mit. In „Das Kleingedruckte“ folgt das Diagramm der Zahl an Drehs im Binomial-Rechner.

## Gegenüber dem alten Spiel

| Alt | Neu |
|---|---|
| Kindertag, Die Auflage | zusammen in Krauses Erbe |
| Der Sponsor, Der Doppeldreh | zusammen in Das Plakat, das Versprechen verbindet beide |
| Das Finale | entfällt, keine neue Mathematik. Krause bleibt als Figur |
| Die Abendshow | bleibt |
| Stromausfall | steckt als Rechnerausfall in der Abendshow |
| Das große Zelt, Hauptgewinn live | zusammen in Auf Sendung |
| Der Tipp | entfällt als Entscheidung: Nachbarregeln liegen ohne Prämie nur wenige Euro auseinander. Beide Fehler bleiben als Fragen |
| Die Aufsicht | Das gezinkte Rad |
| Die Versicherung | Das Kleingedruckte |

Der freie Radentwurf mit Familien, Rechnern und Zockern entfällt: Viele Räder lagen fast gleichauf, eine klare Wertung ist so kaum möglich. Pleiterisiko, Startkasse, Team und Duell entfallen mit ihm.

## Reihenfolge

1. **Krauses Erbe** mit dem Spielrahmen (Startseite, `plan.js`), gebaut am 2026-12-25. Öffnet die Kette und erprobt die Verteilungstabelle, an der die Stufe Schulfest hängt.
2. **Die Abendshow**, am 2026-12-25 aus `docs/prototypen/bude-abendshow/` umgezogen. Preise, Binomial-Rechner und Säulendiagramm liegen im gemeinsamen Ordner, „Auf Sendung“ nutzt sie mit.
3. **Das Plakat**, gebaut am 2026-12-26. Räder mit mehreren Feldern je Preis und der Gleichungslöser liegen im gemeinsamen Ordner.
4. **Auf Sendung**, gebaut am 2026-12-26. Entscheidung 2 fragt nach den Drehs, die zur geplanten Sendezeit dazukommen; reicht sie, ist 0 richtig.
5. **Das gezinkte Rad**, gebaut am 2026-12-26. Räder, Farben, Kulisse, Personen und die zwei Histogramme liegen im gemeinsamen Ordner. Der erste Lauf prüft nur versiegelte ehrliche Räder, der zweite je 30 ehrliche und gezinkte; so bleibt offen, wie viele im Saal gezinkt sind.
6. **Das Kleingedruckte**, gebaut am 2026-12-26. Das Angebot der Versicherung ist mal zu knapp, mal großzügiger als nötig. Der zweite Lauf zeigt, welchen Anteil der Räder der Test je Magnetstärke findet.

Als Nächstes ersetzt das neue Spiel das alte; darüber entscheidet der Autor.

## Offen

- Schwankungsgrenze in Krauses Erbe: die am stärksten konstruierte Stelle. Sie steht jetzt im Merkblatt des Fördervereins für alle Stände, als Vielfaches des Einsatzes (Autor, 2026-12-25). Bei der Sichtung darauf achten, ob sie glaubwürdig wirkt.
- Falls gekürzt werden soll: Das Kleingedruckte als zweite Entscheidung ins gezinkte Rad ziehen.
