# Plan „Nasse Kartons“ (Deadstock, Stufe Flohmarkt, Kapitel 2)

Stand 2026-12-26. Beispielpartie vom Autor bestätigt („Passt so“), damit auch die vier Empfehlungen: Paare antippen, Filtertasten mit Wort und Zeichen, nur zwei große Fragen, neue Schäden nach dem Regen. Bauplan für `planspiele/deadstock-1/kartons/`, `key` `kartons`, Checks ZE 01, 02, 05, 06. Regeln: `../spiele-kapitelmuster.md`, Vorbild: `planspiele/deadstock-1/scanner/`. Was über die bestätigte Partie hinaus ergänzt wurde, steht unter „Vom Autor noch nicht gesehen“.

## Kern

- **Vor dem Regen** sieht man jedes Paar und zählt aus: Alltagssprache in Mengen übersetzen (ZE 01, 02).
- **Nach dem Regen** gibt es nur noch Prozentangaben: rechnen mit Gegenwahrscheinlichkeit, Sylvester und Venn-Diagramm (ZE 05, 06).
- Die vier Checks kommen dadurch nacheinander dran, und das Werkzeug wechselt mit.

Acht Fragen, davon zwei große. Höchstens 700 Punkte (6 · 50 + 2 · 100 + 2 · 100), schlechtester Durchgang −500.

`ablauf: [0, 1, 2, 3, trainer, 4, 5, 6, 7, werkstatt]`

## Fälle

`FAELLE = { auftrag: ['und', 'oder', 'weder'], annahme: ['genau', 'beide'] }`, alle sechs gleich häufig.

| Merkmal | Bedeutung |
|---|---|
| `auftrag` | welche Paare der Trainer nimmt, immer zusätzlich ab Größe 42 |
| `annahme: genau` | Die Schuhmacherin nimmt nur Paare mit genau einem Schaden. |
| `annahme: beide` | Sie nimmt nur Paare mit beiden Schäden. |

## Bezeichnungen und Beispielpartie

City Runner, `oder`, `genau`. Alle Werte in Python nachgerechnet. Mengenbuchstaben im Spiel: K, E, G, F, L.

| Zeichen | Bedeutung | Beispiel |
|---|---|---|
| V | Preis je Paar | 60 € |
| K | Originalkarton dabei | 14 von 25 |
| E | Ersatzsenkel dabei | 11 von 25 |
| G | Größe 42 oder größer | 14 von 25 |
| N | Paare in der Garage | 400 |
| F | Paar hat Flecken | 30 % |
| L | Sohle ist lose | 20 % |
| h | ganz heil | 58 % |
| u | mindestens ein Schaden, 1 − h | 42 % |
| b | beide Schäden, F + L − u | 8 %, 32 Paare |
| x | genau ein Schaden, u − b | 34 %, 136 Paare |

Liste der Beispielpartie (Nummer: Größe, Merkmale):

1: 39 · 2: 43 KE · 3: 45 · 4: 38 · 5: 42 KE · 6: 41 E · 7: 39 K · 8: 39 K · 9: 39 K · 10: 44 E · 11: 41 E · 12: 45 · 13: 38 KE · 14: 44 K · 15: 42 K · 16: 38 K · 17: 45 KE · 18: 45 · 19: 38 KE · 20: 40 E · 21: 43 K · 22: 44 K · 23: 42 KE · 24: 45 · 25: 42 E

## Unterlagen links

**Teil 1: Lagerliste.** 25 Paare als Kacheln in 5 × 5, jede mit Nummer, Größe, Symbol für den Originalkarton und Symbol für die Ersatzsenkel. Darunter die Legende und der Preis V. Fehlt etwas, bleibt der Platz leer (kein durchgestrichenes Symbol). Der Filter hebt Kacheln hervor und blendet die übrigen ab.

**Teil 2: drei Zettel**, die Liste ist weg.

- Mia: „30 % haben Flecken.“
- Ben: „Bei 20 % ist die Sohle lose.“
- Buchhalter: „58 % sind ganz heil.“

Dazu immer sichtbar: 400 Paare in der Garage, Preis V. Während Frage 6 zusätzlich der Zettel der Händlerin. Notizblock wie im Scanner, ab Teil 2 nur mit den Notizen aus Teil 2.

## Meldungen

| Vor | Wer | Text |
|---|---|---|
| Frage 1 | Mia | „Unsere 25 Paare stehen auf der Decke. In der Liste siehst du zu jedem Paar die Größe und ob Originalkarton und Ersatzsenkel dabei sind. Der Filter daneben zählt für dich.“ |
| Entscheidung 1 | Rico | falscher Rat, je Fall unten |
| Frage 5 | Mia | „Das Garagendach war undicht! Dort stehen unsere übrigen 400 Paare. Das Tablet mit Liste und Filter ist hinüber. Wir haben alle Paare durchgesehen, aber jeder hat nur seine eigene Zahl aufgeschrieben.“ |
| Entscheidung 2 | Mia | falscher Rat, je Fall unten |

## Fragen

Prozentantworten auf ganze Prozent, `tol` 0,6. Dezimalzahl statt Prozent ist kein Fehlversuch, ebenso eine Anzahl, die keine ganze Zahl ist (wie im Scanner). In Teil 1 sind alle Prozentwerte ganz, weil 1 von 25 genau 4 % ist. Fachbegriffe und Zeichen stehen erst im Tipp.

### Teil 1

**1. klein, Einstieg.** Mia
- a: „Wie viele unserer 25 Paare haben noch ihren Originalkarton?“ Lösung |K| = **14**.
- b: „Bei wie vielen unserer 25 Paare sind Ersatzsenkel dabei?“ Lösung |E| = **11**.
- Tipp: In der Liste zählen oder den Buchstaben in den Filter tippen.

**2. klein, Menge aufzählen.** Mia, Antwort durch Antippen der Kacheln
- a: „Ich packe um. Welche Paare haben einen Karton, aber keine Ersatzsenkel? Tipp sie in der Liste an.“ Lösung $K\cap\overline{E}$ = **{7, 8, 9, 14, 15, 16, 21, 22}**.
- b: „Ich packe um. Welche Paare haben Ersatzsenkel, aber keinen Karton? Tipp sie in der Liste an.“ Lösung $E\cap\overline{K}$ = **{6, 10, 11, 20, 25}**.
- Tipp: „aber“ heißt hier „und zugleich“, gesucht ist $K\cap\overline{E}$.
- Der Lösungsweg nennt die Menge in geschweiften Klammern.

**3. groß, Wahrscheinlichkeit in Worten.** Nachbarin, die eine Verlosung macht
- `genau`: „Bei mir zieht jemand blind eines deiner 25 Paare. Ist genau eins von beidem dabei, nur der Karton oder nur die Ersatzsenkel, lege ich das andere dazu. Wie wahrscheinlich muss ich das tun?“ Lösung (8 + 5) : 25 = **52 %**.
- `fehlt`: „Bei mir zieht jemand blind eines deiner 25 Paare. Ich ergänze, was fehlt: den Karton, die Ersatzsenkel oder beides. Wie wahrscheinlich muss ich etwas ergänzen?“ Lösung (25 − 6) : 25 = **76 %**.
- Tipp `genau`: Gesucht ist $P(K\cap\overline{E})+P(\overline{K}\cap E)$. Tipp `fehlt`: Gesucht ist $P(\overline{K\cap E})$, das Gegenteil von „beides ist dabei“.
- Fehler: Paare mit beidem mitgezählt (76 %) oder, bei `fehlt`, nur Paare ohne beides (24 %).

**4. klein, daneben.** Buchhalter
- a: „Angenommen, wir verkaufen alle Paare ohne Karton für je 60 €. Wie viel kommt herein?“ Lösung (25 − 14) · 60 € = **660 €**.
- b: „Angenommen, wir verkaufen alle Paare ohne Ersatzsenkel für je 60 €. Wie viel kommt herein?“ Lösung (25 − 11) · 60 € = **840 €**.

### Teil 2

**5. klein, Gegenwahrscheinlichkeit.** Versicherer
- „Wie viel Prozent der Paare haben überhaupt etwas abbekommen?“ Lösung 100 % − 58 % = **42 %**.
- Tipp: Das Gegenteil ist „ganz heil“, also $1-P(\overline{F}\cap\overline{L})$.

**6. klein, Venn-Diagramm lesen.** Händlerin von nebenan
- „Ich kaufe dir Paare ab. Welche ich nehme, habe ich auf dem Zettel grau ausgemalt. Wie viele sind das?“
- a: grau ist alles außerhalb des Kreises „Flecken“. Lösung 70 % von 400 = **280**.
- b: grau ist alles außerhalb des Kreises „Sohle lose“. Lösung 80 % von 400 = **320**.
- Tipp: Die graue Fläche gehört zu $\overline{F}$, dem Gegenteil von „hat Flecken“.
- Fehler: nur die heilen Paare gezählt (232), dabei gehört auch ein Teil des anderen Kreises dazu.

**7. groß, Sylvester.** Rico, eigene Zahlen
- „Bei mir hat es auch reingeregnet! 40 % meiner Paare haben Flecken, bei 30 % ist die Sohle lose. In beiden Zahlen stecken die 10 %, die beides haben. Wie viel Prozent sind heil geblieben?“
- Lösung 40 + 30 − 10 = 60 % beschädigt, 100 − 60 = **40 %**.
- Tipp: $P(F\cup L)=P(F)+P(L)-P(F\cap L)$, danach das Gegenteil.
- Fehler: nichts abgezogen (30 %), beschädigte statt heile (60 %).

**8. klein, daneben.** Ben
- a: „Kleber kostet 3 € je Paar. Was kostet er für alle unsere Paare mit loser Sohle?“ Lösung 80 · 3 € = **240 €**.
- b: „Fleckenspray kostet 2 € je Paar. Was kostet es für alle unsere Paare mit Flecken?“ Lösung 120 · 2 € = **240 €**.

Niemand fragt nach den Paaren der Garage mit beiden Schäden, mit genau einem oder mit nur Flecken: Das wäre die halbe Entscheidung 2. Rico hat deshalb in Frage 7 eigene Zahlen.

## Entscheidung 1: `trainer`

Trainer einer Fußballmannschaft: „Meine Leute tragen Größe 42 oder größer. …“

| Fall | Fortsetzung | Menge | Beispiel |
|---|---|---|---|
| `und` | „Davon nehme ich jedes Paar, bei dem beides dabei ist, Karton und Ersatzsenkel.“ | $G\cap K\cap E$ | 4 |
| `oder` | „Davon nehme ich jedes Paar, bei dem Karton oder Ersatzsenkel dabei sind. Eins von beidem reicht, beides ist auch recht.“ | $G\cap(K\cup E)$ | 10 |
| `weder` | „Für Extras zahle ich nicht. Davon nehme ich jedes Paar, bei dem weder Karton noch Ersatzsenkel dabei sind.“ | $G\cap\overline{K}\cap\overline{E}$ | 4 |

**Auftrag:** „Wie viele Paare sagst du ihm zu?“ Ziel: genau so viele, wie zu seinem Wunsch passen. Für jedes Paar, das fehlt, kaufst du beim Nachbarn für 90 € Ersatz.

**Ricos falscher Rat**
- `und`: „Beides dabei ist bei 6 Paaren. Sag ihm 6 zu!“ (Größe vergessen)
- `oder`: „Ab Größe 42 haben 8 Paare einen Karton und 6 Ersatzsenkel. Sag ihm 14 zu!“ (4 Paare doppelt)
- `weder`: „Ab Größe 42 fehlt bei 6 Paaren der Karton, bei 8 fehlen die Senkel. Sag ihm 14 zu!“ (Paare doppelt)

**Wertung:** genau richtig sehr gut, ein Paar daneben brauchbar, sonst daneben. Eingabe ganze Zahl von 0 bis 25.

**Lauf 1:** Passende Paare wandern von der Decke in die Sporttaschen des Trainers, die Liste läuft mit. Fehlende Paare kommen vom Nachbarn, nicht zugesagte bleiben stehen.

**Rechnung:** zugesagt · V − fehlende · 1,5 V. Beispiel: 10 zugesagt 600 €, 14 zugesagt 840 € − 360 € = 480 €.

**Bericht:** Tabelle der Möglichkeiten mit der eigenen Wahl, dazu die Nummern der passenden Paare und bei `oder` die Rechnung 8 + 6 − 4. Als Fehler erkannt werden Ricos Zahl, Größe vergessen, „und“ und „oder“ vertauscht, Klammer vergessen (im Beispiel 15 oder 16).

## Entscheidung 2: `werkstatt`

Schuhmacherin (statt des früher geplanten Aufbereiters):
- `genau`: „Ich schaffe pro Paar nur eine Reparatur: Flecken raus oder Sohle kleben. Paare mit beiden Schäden nehme ich nicht. Jeder angemeldete Platz kostet 10 €, auch wenn er leer bleibt.“
- `beide`: „Ich nehme nur Paare, die Flecken haben und deren Sohle lose ist. Wer nur einen der beiden Schäden hat, ist bei mir falsch. Jeder angemeldete Platz kostet 10 €, auch wenn er leer bleibt.“

**Auftrag:** „Wie viele Paare meldest du an?“ Ziel: für jedes passende Paar ein Platz, und keiner bleibt leer.

**Lösung:** u = 42 %, b = 30 + 20 − 42 = 8 %. `beide`: 8 % von 400 = **32**. `genau`: 42 − 8 = 34 %, also **136**.

**Mias falscher Rat**
- `genau`: „30 % und 20 % sind 50 %. Melde 200 Paare an!“
- `beide`: „20 % von den 30 % sind 6 %. Melde 24 Paare an!“ (als hingen die Schäden nicht zusammen)

**Wertung:** höchstens 2 % daneben sehr gut, höchstens 10 % brauchbar, wie im Scanner. Bei kleinen Lösungen ist damit nur der genaue Wert sehr gut. Mindestens ein Paar Abweichung bleibt immer brauchbar. Eingabe ganze Zahl von 0 bis N.

**Lauf 2:** Die Paare laufen in die vier Felder des bekannten Venn-Diagramms, dann die passenden weiter in die angemeldeten Plätze der Werkstatt. Leere Plätze und wartende Paare bleiben sichtbar.

**Rechnung:** reparierte Paare · (V − Restpreis) − Plätze · Platzpreis. Beispiel `genau`: 136 Plätze bringen 4 080 €, 200 Plätze 3 440 €, 64 davon bleiben leer.

**Bericht:** Tabelle der vier Felder (nur Flecken, nur lose Sohle, beides, heil) mit Prozent und Anzahl, die eigene Zahl daneben. Als Fehler erkannt werden Mias Zahl, alle beschädigten Paare, F · L, der jeweils andere Fall.

## Ziehung

Verwerfen, bis alles stimmt.

| Sneaker | V in € | Restpreis | Platz | N |
|---|---|---|---|---|
| Block Low | 25, 30, 35 | 10 € | 5 € | 600, 800, 1 000 |
| City Runner | 50, 60, 70 | 20 € | 10 € | 300, 400, 500 |
| Retro High | 100, 120, 140 | 40 € | 20 € | 100, 200 |

V wie im Plan „Acht von acht“. N ist immer ein Vielfaches von 100, dann sind alle Anzahlen ganz.

**Liste**
- Größen von 38 bis 45. |K| von 10 bis 17, |E| von 8 bis 15, |G| von 11 bis 16, |K| ≠ |E|.
- Nur Karton und nur Senkel je 4 bis 8 Paare und verschieden viele, beides und keins von beidem je mindestens 3.
- Frage 3: Die Lösung fällt mit keinem der anderen Werte zusammen (beides, mindestens eins, keins, |K| + |E|, Gegenteil).
- **Zuerst die Lösung von Entscheidung 1 gleichmäßig auslosen**, dann eine passende Liste suchen: `und` und `weder` 4 bis 7, `oder` 7 bis 12. Ohne diesen Schritt ist die Lösung bei `und` meistens 4, und wer immer 4 rät, bekommt im Mittel über 70 Punkte.
- Entscheidung 1: Jeder naheliegende Fehler liegt mindestens 2 Paare neben der Lösung.
  - `und`: |K ∩ E|, |G ∩ (K ∪ E)|, |G ∩ K|, |G ∩ E|
  - `oder`: |G ∩ K| + |G ∩ E|, |K ∪ E|, |K ∪ (E ∩ G)|, |(G ∩ K) ∪ E|, |G ∩ K ∩ E|, genau eins ab Größe 42
  - `weder`: ohne Größe, Summe der fehlenden, nicht beides, nur Karton fehlt, nur Senkel fehlen, beides vorhanden

**Garage**
- F von 20 bis 45 %, L von 12 bis 40 %, F ≠ L, mindestens einer der beiden durch 5 teilbar, sonst ganze Prozent.
- b mindestens 4 % und mindestens 4 Prozentpunkte unter F und L. h von 35 bis 70 %, h und u mindestens 3 Prozentpunkte auseinander.
- Lösung mindestens 8 Paare. Alle Fehlerwerte mehr als 11 % und mehr als ein Paar daneben.
  - `genau`: u, F + L, F + L − F · L, F + L − 2 · F · L, u − F · L, nur Flecken, nur Sohle, h, F, L, b, die Hälfte
  - `beide`: F · L, u, F + L, F − L, nur Flecken, nur Sohle, h, x, F, L, die Hälfte

**Ricos Ware (Frage 7)**
- Flecken 25 bis 55 %, Sohle 15 bis 45 %, beides mindestens 5 %, alles in Fünferschritten; heil 30 bis 70 %.
- Lösung, beschädigter Anteil, 100 − Summe, zweimal abgezogene Überschneidung und die drei Angaben sind paarweise verschieden.

**Die bestätigte Beispielpartie wird so nicht immer gezogen.** Sie dient als Rechenbeispiel, zwei Stellen verletzen die Bedingungen:
- Entscheidung 2, `genau`: Wer für „beides“ 30 % · 20 % = 6 % rechnet, kommt auf 144 statt 136 und bekäme noch „brauchbar“.
- Frage 7: Die Lösung 40 % ist zugleich Ricos Angabe zu den Flecken. Wer sie abschreibt, läge richtig.

**Probe in Python**
- Liste: 80 Ziehungen je Auftrag und Fassung von Frage 3, alle gelangen, im Mittel 50 bis 230 Versuche, höchstens rund 2 000.
- Garage: je N 1 038 Zahlentripel bei `genau`, 1 715 (N = 100) bis 2 464 bei `beide`. Ricos Ware: 56 Tripel.
- **Raten:** Die beste feste Zahl bringt bei Entscheidung 1 im Mittel rund 53 (`und`, `weder`) und 35 Punkte (`oder`), falls man den Fall schon richtig einschätzt. Bei Entscheidung 2 bringt der beste feste Prozentsatz rund 15 (`genau`) und 9 bis 11 Punkte (`beide`).

## Werkzeuge rechts

**1. Lagerfilter (Teil 1)**
- Tasten: „K Karton“, „E Ersatzsenkel“, „G ab Größe 42“, „und ∩“, „oder ∪“, „nicht“ (Strich über dem, was folgt), Klammern, letztes Zeichen löschen, leeren.
- Zeigt den Ausdruck in Mengenschreibweise, zählt „Der Filter zählt 10 von 25 Paaren.“ und hebt die Kacheln hervor.
- Schnitt und Vereinigung gemischt nur mit Klammern, sonst Hinweis. So fällt eine vergessene Klammer auf.
- Vorlage: `mengeParse`, `mengeTest`, `mengeHtml`, `filterHtml` in der alten Fassung `planspiele/deadstock/index.html` (nur noch in der Git-Historie, Commit `bdc60713`). Buchstaben von A, B, C auf K, E, G umstellen.
- Der Filter bleibt während Entscheidung 1 benutzbar: Die Leistung ist die Übersetzung.

**2. Venn-Blatt (Teil 2, ersetzt den Filter)**
- Zwei Kreise „Flecken“ und „Sohle lose“ im Rechteck, vier leere Eingabefelder: nur Flecken, beides, nur Sohle, keins.
- Es addiert nur, was man eingetragen hat: Summe je Kreis und Summe aller Felder. Es ergänzt nichts und bewertet nichts. Probieren, bis die Summen zu den Zetteln passen, ist erlaubt.
- Einheit frei, Prozent oder Paare.

**3. Taschenrechner** aus dem Baustein, in beiden Teilen. Baum- und Tafelblatt werden nicht geladen.

## Paare antippen (Frage 2)

Der Baustein kennt bisher nur Zahleneingaben. Nötig ist eine kleine Erweiterung in `kapitel-baustein/kapitel.js`, etwa ein Merkmal `antippen: true` an der Frage:

- Statt des Eingabefelds stehen die gewählten Nummern und „Antworten“. Die Auswahl liegt im Stand des Kapitels, die Kacheln sind nur bei dieser Frage anklickbar.
- `soll` ist die Liste der Nummern, verglichen wird als Menge. Leere Auswahl ist kein Fehlversuch.
- Falsche Auswahl: allgemeine Rückmeldung mit Anzahl, etwa „2 Paare passen nicht, 1 fehlt noch.“
- Kacheln sind Knöpfe (Tastatur, Vorlesetext „Paar 7, Größe 39, mit Karton“). Auswahl und Hervorhebung durch den Filter müssen sich unterscheiden.
- Bestehende Kapitel dürfen sich nicht ändern, `kapitel-baustein/pruefe.js` und `pruefe_bild.py` laufen danach.

## Personen

| Schlüssel | Rolle | Stand |
|---|---|---|
| `rico` | Rico | vorhanden |
| `buch` | Buchhalter | vorhanden |
| `vers` | Versicherer | vorhanden |
| `nebenan` | Händlerin von nebenan | neu, auch in „Acht von acht“ |
| `mia` | Mia, hilft am Stand | neu |
| `ben` | Ben, hilft am Stand | neu |
| `los` | Nachbarin mit der Verlosung | neu, keine Losbude im Bild |
| `trainer` | Trainer einer Fußballmannschaft | neu |
| `schuster` | Schuhmacherin | aus „Acht von acht“, nimmt in Entscheidung 2 die Reparaturen an |

Tipp heißt „Bei Mia nachfragen“. Da sie selbst Fragen stellt, kommt die gekaufte Lösung von der „Statistikerin“ wie im Scanner.

## Gemeinsame Dateien

| Datei | Was nötig wird |
|---|---|
| `kapitel-baustein/kapitel.js`, `README.md` | Paare antippen, siehe oben |
| `deadstock-gemeinsam/ware.js` | Liste `FLOHMARKT`, dieselbe wie in „Acht von acht“ (`block`, `runner`, `retro`) |
| `deadstock-gemeinsam/`, neue Datei | Lagerfilter und Venn-Blatt, dazu eine Prüfdatei wie `pruefe_blatt.js` |
| `deadstock-gemeinsam/bilder.js` | Personen, Symbole für Karton und Senkel, Regen, Werkstatt; Sneaker und Kulisse der Stufe wie in „Acht von acht“ |
| `deadstock-1/plan.js` | `folgt: true` streichen; `kurz`: „Regen hat die Lagerliste zerstört. Wie viele Paare haben welchen Schaden?“ |
| `deadstock-1/README.md`, `kapitel-baustein/README.md`, `deadstock-kapitelplan.md` | Stand nachziehen |

**Kulisse:** Oberdeck eines Parkhauses wie in „Acht von acht“, Schuhe auf Decken und Kartons. Kein Marktstand, keine Lichterkette. Nach dem Regen nasser Beton und aufgeweichte Kartons.

## Prüfen

- `pruefe_logik.js` und `pruefe_logik.py` wie im Scanner: sechs Fälle mal drei Sneaker. Python zählt die Liste unabhängig aus, füllt die vier Felder der Garage und rechnet jede Gleichung der Rechenwege nach.
- Beispielpartie als fester Test der Rechnungen, nicht der Ziehung.
- Filter: alle Ausdrücke dieses Plans, gemischte Zeichen ohne Klammer, Strich über Klammer.
- Bildschirme mit `pruefe_bild.py` bei 1366 × 768. Eng sind die 25 Kacheln links und Teil 2 mit drei Zetteln, dem Zettel der Händlerin und Notizblock.
- Blicktest: Versteht man „genau eins“, „eins von beidem reicht“ und „weder noch“ beim ersten Lesen?
- Das Wort Erwartungswert kommt nicht vor.

## Vom Autor noch nicht gesehen

Beim Ausarbeiten ergänzt, bei der Sichtung des Kapitels zeigen:

- die zweiten Fassungen von Frage 1, 2, 4, 6 und 8
- der Wortlaut für `beide` bei der Schuhmacherin und die einleitenden Sätze für `weder`
- Ricos Rat bei `und` und `weder`, Mias Rat bei `beide`
- Mias Meldung vor Frage 1, Tipps, Name der Hilfe
- Preise, Restpreise und Plätze für Block Low und Retro High
