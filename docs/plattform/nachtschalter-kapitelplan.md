# Kapitelplan Nachtschalter (Finanzmathematik)

Stand 2026-12-27: **vollständig gebaut**, vom Autor noch nicht gesichtet. Der Autor wollte das Niveau von Nachspielzeit (nicht mehr das erhöhte) und je Lernbereich eine Stufe; Zahl der Kapitel, Inhalte und Fragenarten hat er freigestellt. Gebaut sind zwei Kapitel je Stufe. Was tatsächlich gespielt wird, steht in `planspiele/nachtschalter-1/README.md` und den READMEs der Kapitel. Dieser Plan ist der Entwurf davor, Abweichungen stehen im nächsten Abschnitt. Regeln der Kapitel: `spiele-kapitelmuster.md`.

## Was anders gebaut wurde

| Kapitel | Entwurf | Gebaut |
|---|---|---|
| Das Porträt | zweite Entscheidung: Schlusszahlung des Museums | zweite Entscheidung: Phisto verspricht für das Geld einen späteren Betrag; welcher Zinssatz steckt dahinter? |
| Rente mit 867 | erst Einzahlung, dann Rente | erst Rente aus dem Ersparten, dann der Betrag, der nach Preiserhöhung und neuem Zahltag im Topf sein muss. Die Einzahlung ist eine Frage |
| Ewig ist lang | Reserve oder nicht, ewig oder befristet | die Reserve bleibt immer; befristet oder ewig ist der Rentenvertrag, den Phisto kaufen will |
| Der Pakt | Tilgungsplan aus den Zinsen des 6. Jahres | im Plan ist je nach Fall die Tilgung oder der Zinsbetrag noch lesbar |
| Auf den Cent | erst Zinsbindung, dann Schatz oder Spukverbot | erst der Schatz (Sondertilgung), dann das Ende der Zinsbindung. Die letzte Zahlung auf den Cent steht seit 2026-12-29 in der Bilanz statt in einer Frage nach Entscheidung 2 (4 + 4 Fragen). Die Tilgungspause ist eine kleine Frage |

Weggefallen: der Zeitstrahl zum Eintragen und „Akte ziehen lassen“. Hinzugekommen sind Fragen zum Prüfen und Auswählen (Sparbücher, Gebote, Tilgungsplan mit Fehlern).

ZZ = `finanzmathematik__zinseszinsrechnung__NN`, RR = `finanzmathematik__rentenrechnung__NN`, TR = `finanzmathematik__tilgungsrechnung__NN`.

## Idee

Das Bankhaus Ewig & Erben, gegründet 1431, Erben bisher keine, führt Konten für Unsterbliche. Geöffnet ist nachts. Unsterbliche haben kein Gefühl für Zeit, deshalb stellt das Haus einen Menschen ein: dich.

- **Die Kundschaft trägt die Mathematik.** Wer 72 Jahre schläft, ewig Rente bezieht oder einen Pakt unterschrieben hat, braucht genau diese drei Lernbereiche. Lange Laufzeiten zeigen, was bei fünf Jahren unsichtbar bleibt: 250 € werden in 180 Jahren bei 3 % zu 51 125,84 €, ohne Zinseszins zu 1 600 €.
- **Ein Gedanke für alles:** Geld lässt sich nur am selben Zeitpunkt vergleichen. In Stufe 1 arbeitet die Zeit für dich, in Stufe 2 hält sie sich die Waage, in Stufe 3 arbeitet sie gegen dich.
- **Ton:** trockener Bürohumor. Witzig ist die Lage, nie der Fachinhalt. Verträge, Kontoauszüge und Tilgungspläne sehen aus wie echte.

## Figuren

| Figur | Rolle |
|---|---|
| Frau Ewig | Direktorin, Gespenst. 1802 verstorben und am nächsten Abend pünktlich zum Dienst erschienen |
| Herr Moder | Buchhalter, Skelett. Bei ihm gibt es den Tipp („Moder fragen“) und die Beratung („Akte ziehen lassen“) |
| M. Phisto | Kreditvermittler, freundlich, Headset. Er lügt nie, er lässt nur etwas weg |
| Frau Klamm | Bankenaufsicht, der einzige andere Mensch. Vor ihr fürchten sich alle |

**Phisto trägt die Fallen.** Vor jeder Entscheidung rät er zu dem Wert, der aus dem naheliegenden Fehler folgt; jede Angabe darin stimmt für sich. Wer nicht rechnet, folgt ihm. Die Figur ist Goethes Mephisto, der in Faust II das Papiergeld einführt.

**Grenze:** Geldgier, Blut und Wucher in einer Figur zu verbinden, knüpft an antisemitische Bilder an. Deshalb ist die Bank nicht in der Hand von Vampiren, der Vampir ist Kunde, „Blutsauger“ und „Wucherer“ kommen nicht vor, und Phisto sieht aus wie ein Vertriebler, nicht wie eine Karikatur.

## Drei Stufen, sechs Kapitel, je zwei Entscheidungen

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Schalterhalle | Bitte wecken | Die Kundschaft legt sich schlafen, bis das Guthaben für die Sanierung reicht: Nach wie vielen Jahren soll der Wecker klingeln? | Mitten im Schlaf ändert sich der Zinssatz → Auf welches Jahr stellst du ihn um? | ZZ 01, 02, 03 |
| | Das Porträt | Ein Sammler zahlt in zwei späteren Beträgen, das Museum sofort: Welchen Betrag muss das Museum mindestens bieten? | Das Museum kann nur einen Teil sofort zahlen → Welche Schlusszahlung verlangst du? | ZZ 04, 02 |
| Kurhaus Nebelbad | Rente mit 867 | Wie viel muss jedes Jahr eingezahlt werden, damit das Geld zum Ruhestand reicht? | Der Ruhestand beginnt, das Kurhaus legt den Zahltag fest → Welche Jahresrente sagst du zu? | RR 01, 02, 03 |
| | Ewig ist lang | Wie viel darf jedes Jahr höchstens entnommen werden, wenn am Ende eine Reserve bleiben muss? | Phisto will die Rente abkaufen → Ab welchem Betrag nimmst du an? | RR 04, 05, 06 |
| Untergeschoss | Der Pakt | Welche Jahreszahlung unterschreibst du, damit die Schuld genau zum Vertragsende getilgt ist? | Der Tilgungsplan hat Brandlöcher, Phisto verlangt alle offenen Raten → Welche Summe löst den Pakt ab? | TR 01, 02, 04, 05 |
| | Auf den Cent | Die Zinsbindung endet: Welche neue Jahreszahlung hält das Vertragsende? | Ein Schatzfund oder ein Spukverbot → Wie viel ist ab jetzt jedes Jahr zu zahlen? | TR 03, 06, 07 |

Alle 17 Checks der Finanzmathematik kommen vor. Alle Entscheidungen verlangen eine Zahl, und die gesuchte Größe wechselt: Laufzeit, Barwert, Endwert, Rate, Annuität, Restschuld.

**Warum drei Stufen:** nicht nur, weil es drei Lernbereiche sind. Jede Stufe bringt neue Mathematik, einen neuen Ort und ein neues Verhältnis zur Zeit. Die Formeln der ersten kehren in jeder weiteren zurück.

**Finale** (Entwurf, seit 2026-12-29 nur noch in der Bilanz genannt): Nach dem letzten Jahr meldet Phisto, es fehlten 14 Cent, laut Vertrag gehöre ihm damit die Seele. Letzte große Frage: Wie hoch ist die letzte Zahlung auf den Cent? Das ist die Rundungsdifferenz aus TR 03. Hat man zu viel gezahlt, schuldet Phisto die Cent, und Frau Klamm besteht auf der Auszahlung.

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Bitte wecken | Zinssatz steigt (früher wecken) oder fällt (später wecken); Zeitpunkt des Wechsels |
| Das Porträt | zwei Zahlungen nah oder fern; das nominell höhere Angebot ist das bessere oder das schlechtere |
| Rente mit 867 | Zahlung zu Neujahr (vorschüssig) oder zu Silvester (nachschüssig), beim Sparen und bei der Rente unabhängig |
| Ewig ist lang | mit oder ohne Reserve; Rente befristet oder ewig |
| Der Pakt | welche Felder verbrannt sind, also ob vorwärts oder rückwärts gerechnet wird |
| Auf den Cent | neuer Zinssatz höher oder niedriger; Sondertilgung oder Tilgungspause; am Ende fehlen Cent oder sind zu viel |

## Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Naheliegender Fehler |
|---|---|---|
| Wecker stellen | 12 000 € bei 3 % auf 100 000 €: 71,73, also 72 Jahre | ohne Zinseszins: 244,4 Jahre |
| Wecker umstellen | nach 30 Jahren (29 127,15 €) nur noch 2 %: weitere 62,29, zusammen 93 Jahre | alles mit 2 %: 107,1; Mittelwert 2,5 %: 85,9 |
| Museum | 30 000 € in 5 und 40 000 € in 15 Jahren bei 4 %: 46 868,39 € | addiert: 70 000 € |
| Schlusszahlung | 30 000 € fehlen, fällig in 10 Jahren bei 4 %: 44 407,33 € | „dann eben 30 000 €“ |
| Einzahlung | 200 000 € in 20 Jahren bei 3 %: 7 443,14 € zu Silvester, 7 226,35 € zu Neujahr | durch 20 geteilt: 10 000 € |
| Jahresrente | aus 200 000 € über 25 Jahre bei 3 %: 11 485,57 € zu Silvester, 11 151,04 € zu Neujahr | durch 25 geteilt: 8 000 € |
| Entnahme | 300 000 € bei 4 %, nach 20 Jahren noch 100 000 €: 18 716,35 € (Silvester) | (300 000 − 100 000) : 20 = 10 000 € |
| Rente abkaufen | 15 000 € im Jahr bei 4 %: 20 Jahre lang 203 854,90 €, ewig 375 000 € | 20 · 15 000 € = 300 000 €; ewig „unbezahlbar“ |
| Jahreszahlung | 600 000 € bei 6 % über 20 Jahre: 52 310,73 € | Schuld durch 20 plus erste Zinsen: 66 000 € |
| Ablösung | nach 7 Jahren: rund 463 090 €, rekonstruiert aus den Zinsen des 6. Jahres (30 483,29 €) | 13 offene Raten: 680 039,49 € |
| Zinsbindung | Restschuld nach 8 Jahren 438 565,07 €, neu 4 %, 12 Jahre: 46 730,06 € | mit 600 000 € und 20 Jahren: 44 149,05 € |
| Schatzfund | nach 10 Jahren 379 022,66 €, davon 100 000 € getilgt: 34 400,97 € | 10 000 € weniger im Jahr: 36 730,06 € |
| Spukverbot | ein Jahr nur Zinsen, dann 9 statt 10 Jahre: 50 975,89 € | weiter 46 730,06 € |
| Letzte Zahlung | Darlehen ohne Zinssatzwechsel: 49 349,88 € Restschuld plus 2 960,99 € Zinsen = 52 310,87 €, 14 Cent über der Annuität | 52 310,73 € |

Bedingungen für die Ziehung (je Entscheidung 20 000 Ziehungen geprüft):

- **Wecker umstellen:** Der gemittelte Zinssatz trifft in zwei Dritteln der Fälle auf 10 % genau. Verwerfen, wenn er weniger als drei Jahre neben der Lösung liegt; außerdem darf die Laufzeit nicht knapp an einer ganzen Zahl liegen.
- **Neujahr und Silvester** liegen nur 2 bis 5 % auseinander. „Sehr gut“ deshalb höchstens 1 %; wer nur den Zahltag verwechselt, bekommt „brauchbar“.
- **Tilgungspause:** höchstens acht Restjahre, sonst liegt die alte Zahlung zu nah an der neuen.
- **Zinsbindung:** Die Annuität mit alter Schuld und alter Laufzeit liegt oft in der Nähe; Mindestabstand 3 %.
- **Letzte Zahlung:** Die letzte Restschuld steht auf dem Kontoauszug. Formel und zeilenweise gerundeter Plan weichen sonst um ein bis zwei Cent voneinander ab, und die Antwort wäre nicht eindeutig.

## Auswahlobjekte

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Schalterhalle | Baron (Vampir), Königin (Mumie), Drache | 1 200 €, 12 000 €, 480 000 €. Alle drei verschlafen Jahrzehnte |
| Kurhaus Nebelbad | Schlossgespenst, Werwolf, Hexe | kleine, mittlere, große Rente |
| Untergeschoss | Geisterbahn, Geisterschiff, Spukschloss | 60 000 €, 600 000 €, 6 000 000 € Darlehen |

## Orte und Läufe

| Stufe | Ort | Lauf |
|---|---|---|
| Schalterhalle | schwarzer Marmor, Messing, grüne Bankleuchten, hohes Fenster zur Straße | Vor dem Fenster ziehen die Jahrzehnte vorbei (Kutsche, Gaslicht, Straßenbahn, E-Scooter), innen wächst der Münzturm: erst kaum, dann durch die Decke |
| Kurhaus Nebelbad | Seebad im Nebel, Liegestühle, Milchglas, helles Türkis | Jede Rate ist eine eigene Säule, die für sich weiterwächst; die älteste ist am höchsten. Zusammen sind sie der Rentenendwert |
| Untergeschoss | Die Hölle ist ein Großraumbüro: Teppichboden, Wartenummern, Lamellenvorhang, dahinter Lava | Jede Jahreszahlung teilt sich in Zinsen (für Phisto) und Tilgung (sprengt Kettenglieder). Erst fällt kaum ein Glied, am Ende eins nach dem anderen |

Startseite: das Bankhaus im Querschnitt, Schalterhalle im Erdgeschoss, Kurhaus auf der Klippe daneben, Aufzugschacht bis zur Lava.

## Werkzeuge

Der Rechner wertet aus, der Ansatz liegt beim Schüler.

- **Taschenrechner** aus dem Baustein. Er kennt bisher nur `ln`; für die Laufzeiten sollte er `log` mit Basis lernen, weil die Plattform durchgehend $\log_a(b)$ schreibt.
- **Zeitstrahl** (neu, Stufen 1 und 2): Zahlungen eintragen und einen Stichtag wählen. Wie viele Jahre auf- oder abgezinst wird, trägt man selbst ein, der Zeitstrahl rechnet und summiert.
- **Tilgungsplan** (neu, Stufe 3): nimmt nur Werte an, die man selbst gerechnet hat. In „Der Pakt“ mit Brandlöchern.

## Reihenfolge

1. **Bitte wecken** mit dem Spielrahmen: öffnet die Kette, erprobt Zeitstrahl, Zeitraffer und Ton.
2. **Der Pakt** als Prüfstein der dritten Stufe (Tilgungsplan mit Brandlöchern).
3. Das Porträt, Rente mit 867, Ewig ist lang, Auf den Cent.

## Offen (Stand des Entwurfs)

- Trägt der Ton bei 16- bis 19-Jährigen? In Deadstock fand der Autor Scherznamen zu kurios; hier heißen die Figuren deshalb schlicht, nur M. Phisto ist ein Wortspiel.
- **Ewige Rente:** gehört zu keinem Check, eine Testfrage in RR 03 sagt ausdrücklich, sie werde nicht behandelt. Vorschlag: trotzdem aufnehmen, weil sie ohne Formel geht (nur die Zinsen entnehmen). Sie wird in einer leichten Frage vorbereitet.
- **Feste Zinssätze über Jahrzehnte, keine Inflation:** Vereinfachung, einmal offen im Spiel benannt („Währungsreformen hat das Haus höflich ignoriert“).
- Falls gekürzt werden soll: zuerst Das Porträt (dann fehlt ZZ 04, der Barwertvergleich kommt in Ewig ist lang wieder).
