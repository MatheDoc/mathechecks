# Kapitelplan Nachspielzeit (Finanzmathematik)

Stand 2026-12-27. Szenario und Grad an Realismus hat der Autor bestätigt; ebenso die Aufteilung auf 2, 3 und 4 Kapitel und den Logarithmus im Taschenrechner. Figuren und Zahlen sind ein Entwurf von Claude. Gebaut sind „Das Handgeld“ und „Zwei Verträge“, vom Autor gesichtet, „Die Eröffnung“, gesichtet und überarbeitet, sowie „Solange es läuft“, „Rente mit 34“, „Das muss reichen“, „Kaffeeflecken“, „Verlängerung“ und „Gute Jahre, schlechte Jahre“, noch nicht gesichtet. Damit sind alle neun Kapitel gebaut (`planspiele/nachspielzeit-1/`). Regeln der Kapitel: `spiele-kapitelmuster.md`. Das zweite Spiel zur Finanzmathematik ist seit 2026-12-27 auf demselben Niveau gebaut: `nachtschalter-kapitelplan.md`.

ZZ = `finanzmathematik__zinseszinsrechnung__NN`, RR = `finanzmathematik__rentenrechnung__NN`, TR = `finanzmathematik__tilgungsrechnung__NN`.

## Idee

Du fängst bei einer Beraterin an. Sie kümmert sich um das Geld von Leuten mit kurzer Karriere: Mit 20 kommt viel, mit 34 ist Schluss, danach sind noch Jahrzehnte zu bezahlen. Keine echten Personen, Vereine oder Marken.

Der Humor kommt aus den Leuten und der Lage, nie aus dem Fachinhalt. Verträge, Kontoauszüge und Tilgungspläne sehen aus wie echte.

## Figuren

| Figur | Rolle |
|---|---|
| Die Beraterin | berät die Person, um die es geht, in Gelddingen und eröffnet jedes Kapitel. Über der Sprechblase steht deshalb „Henks Beraterin“ (Autor, 2026-12-27; vorher „Die Chefin“). Wer spielt, rechnet für beide. Sie hat ihr erstes eigenes Vermögen selbst verloren und redet offen darüber |
| Der Kollege aus der Buchhaltung | gibt den Tipp und die Beratung |
| Onkel Ralle | selbst ernannter Berater der Familie, rechnet „aus dem Bauch“. Vor jeder Entscheidung schlägt er den Wert vor, der aus dem naheliegenden Fehler folgt. Zuerst erklärt jemand anderes die Lage und endet mit einer Frage, dann antwortet Ralle darauf direkt über der Aufgabe (vom Autor am 2026-12-26 bestätigt). Er meint es gut |

## Anforderungsniveau

Zielgruppe ist die Fachhochschulreife (Autor, 2026-12-26), etwas unter Deadstock und Außenposten.

- **Eine Entscheidung, eine Formel.** Jeder Zwischenwert ist vorher eine eigene Frage und steht dann im Notizblock.
- **Acht Fragen je Kapitel** (seit 2026-12-28, vorher sieben): vier vor jeder Entscheidung, höchstens zwei große, dazwischen immer eine leichte.
- **Formelblatt** rechts über dem Taschenrechner, je Stufe mit deren Formeln. Es sagt nicht, welche passt oder welcher Schritt hilft.
- **Nach der Laufzeit** wird nur einmal in einer Entscheidung aufgelöst („Verlängerung“, über $A = T_1 \cdot q^n$), sonst in Fragen.
- **Zahlungsweise** steht ausdrücklich da („jedes Jahr zu Silvester“).

## Drei Stufen, neun Kapitel, je zwei Entscheidungen

Die Zahl der Kapitel folgt dem Stoffumfang (Autor, 2026-12-26: Rente und Tilgung brauchen mehr als Zinseszins): zwei, drei und vier Kapitel für vier, sechs und sieben Checks.

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Anpfiff | Das Handgeld | Wie viel davon muss heute weggelegt werden, damit am Karriereende genug da ist? | Die Bank ändert den Zinssatz → Welche Summe sagst du jetzt für das Karriereende zu? | ZZ 01, 02, 03 |
| | Zwei Verträge | Klub B zahlt später mehr: Wie viel muss Klub A sofort mindestens bieten? | Klub A kann nur einen Teil sofort zahlen → Welche Restzahlung verlangst du? | ZZ 04, 03, 02 |
| Abpfiff | Solange es läuft | Wie viel muss jedes Jahr gespart werden (Endwert)? | Der Verein will den Vertrag sofort beenden → Ab welchem Betrag nimmst du an (Barwert)? | RR 01, 03, 06 |
| | Rente mit 34 | Das Ersparte wird zur Rente, höher als geplant: Nach wie vielen Jahren ist das Konto leer (Barwert)? | Angebotsvergleich: später beginnende Rente gegen zwei Einzelzahlungen → Wie viel muss die Lieblingsfirma im Jahr zahlen, um mitzuhalten (Endwert)? | RR 02, 06, 01 |
| | Das muss reichen | Jedes Jahr wird ein fester Betrag entnommen: Welches Restguthaben sagst du für das Ende zu (Kapitalabbau)? | Ein Trainervertrag, jetzt wird eingezahlt statt entnommen → Welches Guthaben sagst du zu (Kapitalaufbau)? | RR 04, 05 |
| Das zweite Leben | Die Eröffnung | Diese Jahreszahlung ist drin: Welchen Kredit nimmst du höchstens auf? | Der Kredit steht fest, die Bank legt den Vertrag vor → Welche Jahreszahlung unterschreibst du? | TR 01, 02, 04 |
| | Kaffeeflecken | Der Tilgungsplan ist halb unlesbar: Welche Restschuld meldest du dem Steuerbüro? | Jemand will den Laden in einigen Jahren kaufen → Welche Ablösesumme nennst du? | TR 05, 01, 03 |
| | Verlängerung | Die Zinsbindung endet: Welche neue Jahreszahlung hält das Vertragsende? | Die alte Jahreszahlung soll bleiben → Nach wie vielen Jahren ist der Laden abbezahlt? | TR 06, 02 |
| | Gute Jahre, schlechte Jahre | Ein sehr gutes Jahr, Sondertilgung → Wie viel ist ab jetzt zu zahlen? | Ein schlechtes Jahr, Tilgungspause → Wie viel ist danach zu zahlen? | TR 07, 03 |

Alle 17 Checks kommen vor. Alle Entscheidungen verlangen eine Zahl. Die letzte Zahlung auf den Cent (Rundungsdifferenz, TR 03) nennt seit 2026-12-29 die Bilanz von „Gute Jahre, schlechte Jahre“, gefragt wird danach in „Die Eröffnung“.

### Vorgaben für „Rente mit 34“ (Autor, 2026-12-26)

- **In jeder Partie** kommen beide Umstellungen der Rentenbarwertformel vor: nach der Rentenhöhe $r$ und nach der Laufzeit $n$. Letztere ist die längste Umformung der Rentenrechnung.
- Vorschüssig und nachschüssig bunt gemischt. Die Reihenfolge der Fragen darf wechseln, wo es passt.
- Vorrang hat ein rundes Szenario: Jede Frage ergibt sich aus der vorigen.

So gebaut (seit 2026-12-27 in dieser Reihenfolge, auf Anregung des Autors): Große Frage: Welche Rente reicht für die ganze Zeit ($r$)? Sie ist dem Klienten zu niedrig, er bleibt beim Wunsch. Also Entscheidung 1: Nach wie vielen Jahren ist das Konto leer ($n$)?

### End- und Barwert gemischt (Autor, 2026-12-27)

„Solange es läuft“ und „Rente mit 34“ bleiben zwei Kapitel, jedes hat aber einen Teil mit Endwert und einen mit Barwert. So muss man selbst erkennen, welche Formel passt. In „Solange es läuft“ kommt der Barwert zuerst ohne Umstellen, die langen Umformungen stehen in „Rente mit 34“.

Der Angebotsvergleich mit Renten (Rentenrechnung 06) ist der zweite Teil von „Rente mit 34“ (Autor, 2026-12-27): drei Angebote, darunter eine Rente, die erst nach einigen Jahren beginnt, und eines mit zwei einzelnen Zahlungen als Bezug zur Zinseszinsrechnung. Verglichen wird am Ende.

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Das Handgeld | Zinssatz steigt oder fällt |
| Zwei Verträge | der Vertrag mit der höheren Summe ist heute mehr oder weniger wert |
| Solange es läuft | Sparen zu Neujahr (vorschüssig) oder zu Silvester (nachschüssig); der Vertrag ebenso, unabhängig davon |
| Rente mit 34 | Rente und Werbegeld vor- oder nachschüssig, unabhängig voneinander; welches Angebot besser ist |
| Das muss reichen | Entnahme größer oder kleiner als die Zinsen; Entnahme und Einzahlung vor- oder nachschüssig, unabhängig voneinander |
| Die Eröffnung | Kredit reicht für den Laden oder nicht |
| Kaffeeflecken | welche Felder verdeckt sind; höchstens ein Schritt rückwärts |
| Verlängerung | neuer Zinssatz höher oder niedriger |
| Gute Jahre, schlechte Jahre | Reihenfolge der Jahre; letzte Zahlung etwas höher oder niedriger. Das geplante Ende bleibt immer; was geschieht, wenn die Annuität bleibt, ist eine Frage, keine eigene Lage |

## Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Onkel Ralle |
|---|---|---|
| Weglegen | 200 000 € in 12 Jahren bei 3 %: 140 275,98 € | 12 · 3 % = 36 % abgezogen: 128 000 € |
| Neue Zusage | nach 5 Jahren (162 618,30 €) nur noch 1,5 %, weitere 7 Jahre: 180 481,10 € | „bleibt bei 200 000 €“; alles mit 1,5 %: 167 716,51 € |
| Angebot | 150 000 € sofort und 300 000 € in 5 Jahren bei 4 %: 396 578,13 € | addiert: 450 000 € |
| Restzahlung | Klub A zahlt 350 000 € sofort, Rest in 3 Jahren bei 4 %: 52 394,06 € | 46 578,13 € |
| Sparrate | 600 000 € in 10 Jahren bei 3 %: 52 338,30 € zu Silvester, 50 813,89 € zu Neujahr | durch 10 geteilt: 60 000 € |
| Sparen bis zum Vertragsende | nach 8 statt 10 Einzahlungen (Silvester): 465 409,75 € | 8 · 52 338,30 € = 418 706,40 € |
| Jahresrente | aus 600 000 € über 40 Jahre bei 3 %: 25 957,43 € zu Silvester, 25 201,39 € zu Neujahr | durch 40 geteilt: 15 000 € |
| Wunschrente (Frage) | 600 000 € bei 3 %, jedes Jahr 40 000 €: reicht 20,2 Jahre zu Silvester, 19,4 Jahre zu Neujahr | durch 40 000 geteilt: 15 Jahre |
| Ablösung des Vertrags | 8 Jahre lang 12 000 € bei 3 %: 84 236,31 € (Silvester) | addiert: 96 000 € |
| Restguthaben | 500 000 € bei 3 %, 20 Jahre lang 25 000 € zu Silvester entnommen: 231 296,26 € | „nichts mehr übrig“: 0 € |
| Trainervertrag | nach 5 Jahren sind 446 908,64 € da, 15 Jahre lang 10 000 € zu Silvester eingezahlt: 882 258,24 € | nur addiert: 596 908,64 € |
| Höchster Kredit | 30 000 € im Jahr, 15 Jahre, 5 %: 311 389,74 € | 15 · 30 000 € = 450 000 € |
| Jahreszahlung | 300 000 € bei 5 % über 15 Jahre: 28 902,69 € | Kredit durch 15 plus erste Zinsen: 35 000 € |
| Restschuld im Plan | zwei verdeckte Zeilen ergänzt, nach 5 Jahren: 223 178,86 € | jedes Jahr ein Fünfzehntel getilgt: 200 000 € |
| Ablösesumme | Restschuld nach 10 Jahren: 125 133,46 € | 5 offene Raten: 144 513,45 € |
| Zinsbindung | 223 178,86 € über 10 Jahre bei 3,5 %: 26 835,33 € | Dreisatz mit den Zinssätzen: 20 231,88 € |
| Abbezahlt | 28 902,69 € weiterzahlen: 9,16 Jahre | 223 178,86 : 28 902,69 = 7,7 Jahre |
| Sehr gutes Jahr | nach weiteren 3 Jahren 164 085,82 €, davon 40 000 € getilgt, 7 Jahre: 20 293,55 € | 40 000 : 7 weniger: 21 121,04 € |
| Schlechtes Jahr | im Jahr darauf 108 135,27 € Restschuld, ein Jahr nur Zinsen, dann 5 statt 6 Jahre: 23 949,95 € | Restschuld durch 5 Zahlungen: 21 627,05 € |

Bedingungen für die Ziehung:

- „Sehr gut“ höchstens 0,2 % neben der Lösung (Autor, 2026-12-27: +100 nur für einen sehr genauen Wert), „brauchbar“ höchstens 5 %; in „Kaffeeflecken“ und „Gute Jahre, schlechte Jahre“ höchstens 2 %, weil die Fehler dort dichter an der Lösung liegen. Ralles Wert muss mehr als 5 % danebenliegen, sonst neu ziehen; im Beispiel „Sehr gutes Jahr“ (4,1 %) ist das noch nicht der Fall.
- Neujahr und Silvester liegen nur 2 bis 5 % auseinander: Wer nur den Zahltag verwechselt, bekommt „brauchbar“.
- Die letzte Restschuld steht auf dem Kontoauszug, weil Formel und gerundeter Plan sonst um ein bis zwei Cent abweichen.

## Auswahlobjekte

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Anpfiff | E-Sportler, Rapper, Fußballerin | kleines, mittleres, großes Handgeld bzw. Vorschuss. „Klub“ heißt je nach Wahl Team, Label oder Verein |
| Abpfiff | Turnerin, Schlagersänger, Torwart | kleine, mittlere, große Rücklage |
| Das zweite Leben | Café, Fitnessstudio, Hotel | 60 000 €, 300 000 €, 3 000 000 € Kredit |

## Orte und Läufe

| Stufe | Ort | Lauf |
|---|---|---|
| Anpfiff | Vertragszimmer mit Blick auf die beleuchtete Bühne | Saison für Saison läuft durch, das Guthaben wächst als Kurve, daneben blass die Gerade ohne Zinseszins |
| Abpfiff | leere Tribüne am Morgen danach | Jede Rate ist eine eigene Säule und wächst für sich weiter, zusammen ergeben sie den Rentenendwert |
| Das zweite Leben | eigener Laden in einer Ladenstraße am Abend | Jede Jahreszahlung teilt sich in Zinsen und Tilgung; mit jeder Tilgung gehört ein weiteres Stück des Ladens dir |

## Werkzeuge

- **Taschenrechner** aus dem Baustein, erweitert um `log` mit Basis (gebaut), weil die Plattform $\log_a(b)$ schreibt.
- **Formelblatt** (gebaut für Zinseszinsformel, Rentenendwert, Rentenbarwert, Kapitalaufbau und -abbau, Annuitätenformel, Restschuldformel und $A = T_1 \cdot q^n$, vom Autor am 2026-12-26 für gut befunden): Man wählt den Umformungsschritt, das Blatt führt ihn auf beiden Seiten aus. So geht es ohne Zettel, und das Umformen gehört trotzdem dazu; Aufbau in `planspiele/nachspielzeit-1/README.md`.
- **Zeitstrahl** (gebaut, in allen Kapiteln gleich): Linie mit Jahreszahlen, Ring für heute, Punkt je Zahlung, bei Krediten ein Strich je Jahr. In „Zwei Verträge“ wählt man darauf den Stichtag und sieht, wie viele Jahre jede Zahlung wandert; sonst ist er nur zum Ansehen.
- **Tilgungsplan** (gebaut, Stufe 3): zeigt nur Werte, die man selbst gerechnet hat; Aufbau ebenfalls dort.

Taschenrechner, Formelblatt und Zeitstrahl nutzt auch Nachtschalter; Änderungen daran wirken in beiden Spielen.

## Bauregeln aus den Rückmeldungen des Autors

Stand 2026-12-27, gelten auch für die übrigen Kapitel:

- **Einfach bleiben:** nicht zu schwer, Bedienung ohne Erklärung, ein rundes Szenario ohne Nebengeschichten. Jede Frage gehört zum laufenden Fall, die Reihenfolge der Fragen richtet sich danach. Neues wird eingeführt, bevor damit gerechnet wird; Übergänge fassen zusammen, was gerade geklärt ist.
- **Aufteilung:** links die vorliegenden Angaben, nur zum aktuellen Fall, ebenso der Notizblock; in der Mitte eine Person mit Sprechblase und Eingabe; rechts die Werkzeuge, dazu zählen Tilgungsplan und Formelblatt.
- **Onkel Ralle:** Erst erklärt jemand die Lage und stellt die Frage, dann antwortet Ralle darauf direkt über der Aufgabe. Er sagt, was er ausrechnet, nicht nur „das ist leicht“.
- **Sprechblasen:** kein Fettdruck, keine Anspielung, die man erst enträtseln muss.
- **Begriffe:** In Plan, Formelblatt, Aufgabe und Vertrag heißt es Annuität, in der Sprechblase darf umschrieben werden („Die Bank bekommt jährlich …“).
- **Einstieg:** Man klickt schnell eine Person an. Die erste Sprechblase sagt deshalb, wer spricht, worum es der Person geht und was gesucht ist.
- **Erste Frage abwechseln:** „Was wäre ganz ohne Zinsen?“ ist ab und zu gut, aber nicht der Einstieg in jedes Kapitel.
- **Entscheidungen:** Die letzte muss nicht das Schwerste sein, aber etwas Anspruch haben, etwa ein Umstellen. Zwei Kapitel hintereinander fragen nicht dasselbe.
- **Umstellen:** Ein Knopf im Formelblatt macht genau einen Schritt, so wie man ihn aufschreiben würde.
- **Blättern** (`blaettern: true`) und **„→ Antwort“** (`antwort: true` am Taschenrechner) gehören in jedes Kapitel.
- **Zeitstrahl:** überall dasselbe Zeichen. Was heute ist, sagt das Szenario, der Ring zeigt es ohne Schrift. Texte daneben passen zu den Zahlen darauf („erstmals in 2 Jahren“, nicht „ab Jahr 3“).
- **Kulisse:** hochwertig, aber im Hintergrund.

## Reihenfolge

1. **Das Handgeld** mit dem Spielrahmen (gebaut am 2026-12-26).
2. **Die Eröffnung** als Prüfstein für den Tilgungsplan (gebaut am 2026-12-26).
3. **Zwei Verträge** (gebaut am 2026-12-26).
4. **Solange es läuft** (gebaut am 2026-12-26).
5. **Rente mit 34** (gebaut am 2026-12-26).
6. **Das muss reichen** (gebaut am 2026-12-26). Damit ist die Stufe Abpfiff vollständig.
7. **Kaffeeflecken** (gebaut am 2026-12-26).
8. **Verlängerung** (gebaut am 2026-12-27).
9. **Gute Jahre, schlechte Jahre** (gebaut am 2026-12-27). Damit ist das Spiel vollständig.

## Offen

- Vereinfachungen, einmal offen im Spiel benannt: feste Zinssätze, keine Steuern, keine Inflation, keine Vorfälligkeitsentschädigung bei der Ablösung.
- Abgleich mit den Musterprüfungen steht aus (in der Cloud-Umgebung nicht vorhanden).
- Namen der Figuren.
