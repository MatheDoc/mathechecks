# Zwei Verträge (Nachspielzeit, Stufe „Anpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26. Checks: Zinseszinsrechnung 04, 03, 02. Erste Rückmeldung des Autors eingearbeitet: Die Nebengeschichte mit der Werbung ist raus, dafür gibt es einen Zinssatzwechsel. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zeitstrahl und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Mika, Dario, Leni; Schlüssel `mika`, `dario`, `leni`).
2. Vertrag B zahlt einen Teil sofort und einen größeren in einigen Jahren. Vertrag A zahlt alles sofort, der Betrag steckt im Umschlag. Vier Fragen, Onkel Ralle rät falsch, dann **Entscheidung 1**: Wie viel muss Vertrag A heute mindestens zahlen? Im Lauf wandert die spätere Zahlung zurück bis heute, dann geht der Umschlag auf.
3. **Ereignis:** Vertrag A steht, aber es kommt heute nur ein Teil. Vier Fragen, dann **Entscheidung 2**: Welche Restzahlung verlangst du?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `besser` | `a`: Im Umschlag steht weniger als die Summe von B und doch mehr, als B heute wert ist; `b`: Es ist zu wenig, A legt danach nach |

In beiden Fällen kommt Vertrag A zustande, unabhängig von Entscheidung 1. Wann der Rest kommt, steht erst vor der zweiten Entscheidung da, damit es nicht mit der Laufzeit aus Frage 6 verwechselt wird.

## Fragen

Sechs kleine und zwei große. Alle bis auf die Fragen 5 und 8 haben zwei Fassungen. Alle Beträge vor der ersten Entscheidung stammen aus Vertrag B.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Summe von Vertrag B oder Unterschied der beiden Zahlungen |
| 2 | klein | die erste Zahlung aufzinsen oder ihre Zinsen |
| 3 | groß | Zinssatzwechsel: Angebot einer anderen Bank für die erste Zahlung, gesucht ist der zweite Zinssatz oder die Dauer der ersten Phase (dann mit anderer Gesamtdauer als Vertrag B, sonst wäre sie abzählbar) |
| 4 | klein | die spätere Zahlung ein Jahr früher: gleichwertiger Betrag oder Unterschied |
| 5 | klein | was vom vereinbarten Geld heute fehlt |
| 6 | groß | Zinssatz oder Laufzeit zum Vorschlag des Unterhändlers |
| 7 | klein | offener Betrag nach einem Jahr oder die Zinsen dafür |
| 8 | klein | Anteil des Geldes, das heute kommt, in Prozent |

Frage 4 geht mit der späteren Zahlung ein Jahr zurück, Entscheidung 1 geht den ganzen Weg bis heute. Das andere Bankangebot bringt immer weniger als die eigene Bank, deshalb bleibt deren Zinssatz der Maßstab.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Gewertet wird die Grenze, nicht der Umschlag: Eine zu hohe Grenze kann zufällig zur richtigen Unterschrift führen. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen: Ralles Rat, beide Zahlungen abgezinst, erste Zahlung vergessen, Wert am Ende statt heute (Entscheidung 1); alles aufgezinst, abgezinst statt aufgezinst, Vorschlag aus Frage 6 (Entscheidung 2).
- 50 Punkte bringen Rechnungen ohne Zinsen auf die Zinsen und in der Regel ein Jahr zu wenig. Bei vier bis acht Jahren macht das kaum mehr als 5 % aus.
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens rund 46 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Der heutige Wert von B liegt breit gestreut bei 75 % bis 87 % der Summe. Je Person und Fall ergaben 1 000 Partien über 900 verschiedene Zahlensätze. Vereinfacht und im Spiel genannt: keine Steuern, keine Inflation. Teams, Labels und Vereine sind erfunden.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python verzinst Jahr für Jahr, sucht Barwert, Laufzeit und Zinssatz durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/vertraege`
