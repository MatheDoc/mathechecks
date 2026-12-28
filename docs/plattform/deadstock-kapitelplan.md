# Kapitelplan Deadstock (Umbau auf das Kapitelmuster)

Stand 2026-12-25, mit dem Autor abgestimmt („Gut so“). Galt für den Umbau von `planspiele/deadstock/` (neun Kapitel, 21 Entscheidungen); seit 2026-12-26 sind alle sechs Kapitel in `planspiele/deadstock-1/` gebaut und das alte Spiel ist ersetzt. Regeln der Kapitel: `spiele-kapitelmuster.md`. Wer beim Bauen etwas Besseres findet, schlägt es vor. Gebaut sind seit 2026-12-25 der Spielrahmen und „Der Scanner piept“ in `planspiele/deadstock-1/`, vom Autor gesichtet und überarbeitet am 2026-12-26.

ZE = `stochastik__zufallsexperimente-und-wahrscheinlichkeiten__NN`, MZE = `stochastik__mehrstufige-zufallsexperimente__NN`, BW = `stochastik__bedingte-wahrscheinlichkeiten__NN`. Aufteilung der Stochastik und Grenzen zur Bude: `bude-kapitelplan.md`, „Aufteilung der Stochastik“. Das Wort Erwartungswert kommt nicht vor, weil das Spiel im Stoff davor liegt; gerechnet wird Anteil mal Betrag oder Anzahl.

## Drei Stufen, sechs Kapitel, je zwei Entscheidungen

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Flohmarkt | Acht von acht | Rico wirbt mit „acht von acht echt“, seine älteren Listen sehen anders aus: Wie viel zahlst du höchstens je Paar? | Reklamationen gefährden das Händlersiegel → Wie viele geprüfte Paare musst du noch verkaufen, bis die Quote wieder stimmt? | ZE 03, 04 |
| | Nasse Kartons | Ein Kunde nimmt alle Paare mit bestimmten Merkmalen: Wie viele sagst du zu? | Regen, die Lagerliste ist unlesbar, bekannt sind nur noch Summen → Wie viele Paare meldest du beim Aufbereiter an? | ZE 01, 02, 05, 06 |
| Online-Shop | Verschollen im Zoll | Wie viele Paare bestellst du, damit im Schnitt genug verkäufliche ankommen? | Ein Spediteur bietet einen sicheren Transport an → Wie viel Aufpreis je bestelltem Paar zahlst du höchstens? | MZE 01, 02, 04 |
| | Zurück an Absender | Mit wie vielen Rücksendungen planst du nach der Verkaufsaktion? | Der Paketdienst deckelt die Rücksendequote → Welcher Anteil darf höchstens auf Rechnung kaufen? | MZE 03, 05 |
| Prüfzentrum | Der Scanner piept | Paare mit Alarm wegwerfen oder ins Labor: Wie viel darf das Labor je Paar höchstens kosten? | Fälschungen sind trotz Scanner beim Großkunden gelandet, drei Quellen kommen infrage → Wie viel vom Schaden forderst du von Quelle C? | BW 01, 03, 07 |
| | Die krumme Naht | Ein Hinweisgeber verkauft eine Liste der Paare mit krummer Naht: Was ist sie dir höchstens wert, oder nichts? | Fälschungen müssen ersetzt werden, auch in Übergröße → Wie viele Ersatzpaare in Übergröße bestellst du? | BW 02, 04, 05, 06 |

Alle Entscheidungen verlangen eine Zahl. Eine Wahl aus drei Möglichkeiten trifft man durch Raten zu oft.

ZE 02 und BW 01 kommen nur als Fragen bzw. als Bedienung vor, nicht als Entscheidung.

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Acht von acht | kurze Liste zu gut oder zu schlecht; Siegel in Gefahr oder nicht (dann 0) |
| Nasse Kartons | Auftrag mit „und“, „oder“, „weder noch“; Aufbereiter nimmt Paare mit beiden Mängeln oder mit genau einem |
| Verschollen im Zoll | Angaben am Ast oder am Pfadende; Angebot verbessert den Zoll oder den Transport |
| Zurück an Absender | zwei oder drei Kundengruppen; Deckel verletzt oder schon eingehalten |
| Der Scanner piept | saubere oder trübe Quelle; alle Quellen am selben Scanner oder Quelle C an einem schwächeren |
| Die krumme Naht | Naht hängt mit Fälschungen zusammen oder nicht (dann 0 €); Größe unabhängig von der Echtheit oder nicht |

## Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Naheliegender Fehler |
|---|---|---|
| Acht von acht | 8 von 8, 31 von 40, 122 von 152 echt: zusammen 161 von 200, bei 60 € je echtem Paar 48,30 € | Quoten gemittelt: 51,55 € |
| Siegel | 6 Reklamationen bei 120 Verkäufen, erlaubt 4 %: 150 Verkäufe nötig, noch 30 | 4 % von 120 gerechnet |
| Nasse Kartons | 400 Paare, 30 % Mangel A, 20 % Mangel B, 42 % mindestens einer: 32 mit beiden, 136 mit genau einem | 30 % · 20 %: 24 mit beiden |
| Zoll | 25 % beschlagnahmt, vom Rest 12 % beschädigt: 66 % verkäuflich, für 300 Paare 455 bestellen | Prozente addiert: 477 |
| Transport | Schäden sinken von 12 % auf 4 %, Paar bringt 90 €: 0,75 · 0,08 · 90 € = 5,40 € | nur den Ast verglichen: 7,20 € |
| Rücksendungen | 45 % auf Rechnung mit 22 % Rücksendungen, sonst 7 %: 13,75 %, bei 800 Bestellungen 110 | |
| Deckel | Quote höchstens 12 %: höchstens ein Drittel auf Rechnung | 12 : 22, also 55 % |
| Labor | 10 % Fälschungen, Scanner erkennt 90 %, 8 % Fehlalarm: 44,4 % der Alarm-Paare sind echt, bei 60 € je Paar 26,67 € | „zu 90 % gefälscht“: 6 € |
| Regress | Quellen A, B, C mit 50, 30, 20 % der Ware und 4, 10, 25 % Fälschungen: C verursacht 50 %. Übersieht der Scanner von C 40 % statt 10 %: 80 % | Anteil an der Ware: 20 % |
| Naht | 1 000 Paare, 20 % mit krummer Naht, 10 % gefälscht, 8 % beides; Prüfung 12 €, verkaufte Fälschung kostet 150 €: Ohne krumme Naht sind 2,5 % gefälscht, die Liste spart 800 · (12 − 3,75) € = 6 600 € | |
| Naht, unabhängig | 2 % beides: Ohne krumme Naht sind weiter 10 % gefälscht, Prüfen bleibt billiger, die Liste ist 0 € wert | |
| Übergröße | 1 000 Paare, 15 % Übergröße, 10 % gefälscht: unabhängig 15 Paare; sind 35 % der Fälschungen in Übergröße, 35 Paare | |

Bedingungen für die Ziehung:

- **Naht:** Ungeprüft verkaufen muss im Schnitt teurer sein als prüfen, sonst ist die Liste auch bei Unabhängigkeit etwas wert.
- **Acht von acht:** Alle Listen stammen vom selben Verkäufer und derselben Quelle, sonst darf man sie nicht zusammenlegen. Die richtige Grenze muss klar neben der der längsten Einzelliste liegen; im Beispiel (48,30 € gegen 48,16 €) ist das noch nicht der Fall.
- **Transport:** Der Ast davor muss deutlich unter 1 liegen, sonst fallen richtiger Wert und Fehler zusammen.

## Auswahlobjekte

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Flohmarkt | Block Low, City Runner, Retro High | rund 30 €, 60 €, 120 € je Paar |
| Online-Shop | Nova Lite, Wave Pro, Onyx High | viele günstige bis wenige teure Paare |
| Prüfzentrum | Turbo Max, Viper High, Aloha Low (`key` unverändert: `mondfahrer`, `goldrausch`, `nullserie`) | Sammlerpaare, etwa 200 € bis 2 000 € |

Feste Figuren ziehen sich durch alle Stufen: Rico vom Flohmarkt taucht im Prüfzentrum als Quelle C wieder auf.

## Werkzeuge

Der Rechner wertet aus, der Ansatz liegt beim Schüler.

- **Lagerfilter** (aus dem alten Spiel): zählt, was man in Mengenschreibweise eingibt. Nach dem Regen fällt er aus, dann hilft nur Rechnen.
- **Baum- und Tafelblatt** (aus dem alten Spiel, strenger): Dort rechnet es nach dem Ablegen der Angaben den ganzen Rest aus. Neu:
  - Online-Shop: Es trägt nur ein, was man selbst gerechnet hat.
  - Prüfzentrum: Es ergänzt Gegenwahrscheinlichkeiten, Produkte und Randsummen. Den Quotienten einer bedingten Wahrscheinlichkeit bildet man immer selbst. Baum oder Tafel wählt man selbst.
- **Taschenrechner** aus dem Baustein. Ein Gleichungslöser ist nicht nötig.

Die Vier-Felder-Tafel steht wie im Training: A in Spalten, B in Zeilen.

## Gegenüber dem alten Spiel

| Alt | Neu |
|---|---|
| Das Lager | aufgeteilt auf beide Flohmarkt-Kapitel. „Neuer Verkäufer“ entfällt, weil sich die Entscheidung nicht ausrechnen ließ |
| Der Restposten | Nasse Kartons |
| Der Importweg, Das Leck | zusammen in Verschollen im Zoll |
| Der Rahmenvertrag | entfällt, Bronze, Silber, Gold war eine Auswahl. Das leere Blatt wandert zu Zurück an Absender |
| Der Scanner | Der Scanner piept, mit Preisgrenze statt drei Regeln |
| Die Retouren, Das Indiz | zusammen in Die krumme Naht |
| Der Großkunde | Regress wird Entscheidung 2 im Scanner, die Mischung wandert zu Zurück an Absender |

Das Limit gegen schwankende Preise entfällt; diese Entscheidungsform gehört nur noch in „Eigenbau“ (Velotec). Einen Umschlag gibt es nicht.

## Reihenfolge

1. **Der Scanner piept** mit dem Spielrahmen, gebaut am 2026-12-25, als Prüfstein: Ohne Kurven und Terme könnten die Fragen wie Trainingsaufgaben mit Turnschuhen wirken. Trägt das Muster hier, dann wohl auch in den leichteren Kapiteln. Außerdem entsteht das Blatt, das drei weitere Kapitel brauchen. Die übrigen Kapitel stehen mit `folgt: true` auf der Startseite und sperren nichts.
2. Sichtung durch den Autor am 2026-12-26: Aufbau, Fragen, Blatt und beide Entscheidungen gut, das Muster trägt.
3. Planung der übrigen fünf Kapitel in je einer eigenen Sitzung (Autor, 2026-12-26). Jede stellt eine Beispielpartie vor und schreibt nach dem Okay des Autors nur `docs/plattform/deadstock-plaene/<key>.md`. Alle fünf bestätigt am 2026-12-26. Abgleich, Festlegungen und Baureihenfolge: `docs/plattform/deadstock-plaene/abgleich.md`.
4. Bauen: Acht von acht, Nasse Kartons, Verschollen im Zoll, Zurück an Absender, Die krumme Naht. Danach ersetzt das neue Spiel das alte.

## Beim Bauen entschieden (Der Scanner piept, 2026-12-25)

- Der Autor hat die vorgestellte Partie bestätigt, mit der Vorgabe: Zwischendurch kommen immer nicht allzu schwere Fragen. Deshalb steht zwischen zwei großen Fragen eine leichte (zunächst neun Fragen, seit 2026-12-29 acht: 4 + 4, weiterhin mit einer leichten dazwischen).
- Der Vertreter der Scannerfirma rät vor Entscheidung 1 zu dem Preis, der aus dem naheliegenden Fehler folgt.
- Das Labor nennt keinen Preis; Lauf und Bericht rechnen mit der genannten Grenze.
- Eine große Frage ist der zweite Durchgang durch den Scanner, unabhängig vom ersten.
- Sehr gut ist höchstens 2 %, brauchbar höchstens 10 % neben der Lösung.
- Das Blatt hat eine dritte Form: Baum mit drei Quellen und einem Ereignis, das man selbst festlegt.

## Sichtung durch den Autor (Der Scanner piept, 2026-12-26)

- **Einfache Fragen dürfen neben dem Check liegen**, etwa Gesamtschaden durch Zahl der Fälschungen oder Anteil mal Anteil mal Anzahl: Sie tragen zum Verständnis bei und geben positive Rückmeldung. Der Schwerpunkt bleibt auf den Checks des Kapitels.
- Die große Frage mit drei Baumstufen (zweimal Alarm) ist schwer, bleibt aber.
- Texte geklärt: Laborpreis (fester Betrag je Paar, egal wie die Prüfung ausgeht), Tabelle der Quellen (liefert, davon gefälscht, laut Stichproben), Frage des Vertreters. Die Anwältin stellt keine zweite Frage mehr neben dem Auftrag.
- **Eigener Look:** Die erste Fassung der Startseite erinnerte mit Lichterkette und Abendhimmel an die Bude. Deadstock ist jetzt Streetwear: Betonwand mit Graffiti, Shop im Handy, Klebeband, schräger Titel. Keine Marktstände, Lichterketten oder Abendhimmel.
- Statt Regalen am Rand liegen Schuhkartons mit Schuhen am Boden, der wandernde Scannerstrahl bleibt. Sneaker neu und detaillierter gezeichnet, Namen wie bei echten Sneakern (Turbo Max, Viper High, Aloha Low); Scherznamen wie „Opa Turbo“ und „Toast Hawaii“ fand der Autor zu kurios. Keine Zahlen im Namen, sie stünden neben Stückzahlen.

## Offen

- Kostet das strenge Blatt im Online-Shop zu viel Rechenzeit?
- Ordner (Vorschlag, wie beim Außenposten): neues Spiel in `planspiele/deadstock-1/` (`key` ebenso), Gemeinsames (Sneaker, Leute, Bilder, Blatt, Lagerfilter) in `planspiele/deadstock-gemeinsam/`. Der alte Schlüssel `deadstock` gehört dem alten Spiel.
- Falls gekürzt werden soll: zuerst Zurück an Absender (dann fehlen MZE 03 und 05).
