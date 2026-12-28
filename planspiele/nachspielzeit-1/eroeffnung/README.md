# Die Eröffnung (Nachspielzeit, Stufe „Das zweite Leben“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut und vom Autor gesichtet am 2026-12-26, danach überarbeitet. Checks: Tilgungsrechnung 01, 02, 04. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Tilgungsplan und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Laden wählen (Junas Café, Bos Fitnessstudio, Viktors Hotel; Schlüssel `cafe`, `fitness`, `hotel`).
2. Vier Fragen: Was kostet der Laden, dann drei am Tilgungsplan eines kleinen Kredits über drei Jahre. Der Bankberater nennt die Bedingungen für den großen Kredit, Onkel Ralle rät falsch, **Entscheidung 1**: Wie hoch darf der Kredit höchstens sein, wenn jedes Jahr nur ein bestimmter Betrag drin ist?
3. **Ereignis:** Die Bank bewilligt den Kredit, den der Laden wirklich braucht. Vier Fragen, dann der Vertrag und **Entscheidung 2**: Welche Annuität kommt in den Vertrag?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `kredit` | `reicht`: Es fehlt weniger, als drin wäre, der Vertrag läuft kürzer; `knapp`: Es fehlt mehr, der Vertrag läuft länger |

Der Kredit im zweiten Teil hängt nicht von Entscheidung 1 ab. Die Laufzeit steht erst vor der zweiten Entscheidung da, damit sie der Frage nach der Laufzeit nicht widerspricht.

## Bildschirm

Links stehen die vorliegenden Angaben, in der Mitte wird gehandelt, rechts liegen die Werkzeuge. Links ist nur der Kredit zu sehen, um den es gerade geht, auch der Notizblock zeigt nur dessen Zeilen. Vor beiden Entscheidungen erklärt erst der Bankberater die Lage; Onkel Ralles Rat steht danach direkt über der Aufgabe, damit klar ist, worauf er sich bezieht.

Im Plan, im Formelblatt und im Vertrag heißt die Zahlung im Jahr Annuität, in den Sprechblasen darf sie umschrieben werden.

Rechts steht immer nur ein Werkzeug über dem Taschenrechner: bis zur ersten Entscheidung der Tilgungsplan, ab dann das Formelblatt. Die Zeitleiste zeigt heute, das Ende und einen Strich je Zahlung.

Im Lauf stehen oben die Restschuld und darunter jede Zahlung, geteilt in Zinsen und Tilgung. Rechts wird der Laden mit jeder Tilgung ein Stück farbiger.

## Fragen

Sechs kleine und zwei große; die kleinen haben bis auf Frage 8 zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Kauf und Umbau zusammen oder der fehlende Betrag |
| 2 | klein | Zinsen oder Tilgung im ersten Jahr |
| 3 | groß | zweite Zeile im Tilgungsplan: Zinsen, Tilgung, Restschuld |
| 4 | klein | letzte Zahlung oder Summe der Zinsen |
| 5 | klein | Zinsen oder Tilgung im ersten Jahr beim großen Kredit |
| 6 | groß | Laufzeit bei gegebener Zahlung über $A = T_1 \cdot q^n$ |
| 7 | klein | Zinsen insgesamt oder Zahlung beim Angebot einer anderen Bank |
| 8 | klein | die eigene Zahlung im Monat |

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen: Ralles Rat, Endwert statt Barwert, einfache Zinsen, „was fehlt“ (Entscheidung 1); ohne Zinsen, alte Laufzeit, die höchste Zahlung oder die Zahlung aus Frage 6 (Entscheidung 2).
- Ein Jahr zu viel gerechnet bringt je nach Laden im Mittel 0 bis 50 Punkte, weil es bei langer Laufzeit wenig ausmacht.
- Schätzen: Selbst der beste feste Anteil an einer naheliegenden Größe, passend zu Laden und Fall, bringt im Mittel höchstens 48 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Laden und Fall ergaben 1 000 Partien mindestens 900 verschiedene Zahlensätze. Vereinfacht und im Spiel genannt: eine Zahlung im Jahr zu Silvester, keine Steuern, keine Gebühren.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt jeden Kredit Jahr für Jahr laufen, stellt den Tilgungsplan neu auf und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/eroeffnung`
