# Zurück an Absender (Deadstock, Stufe „Online-Shop“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Bauplan in `docs/plattform/deadstock-plaene/absender.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Checks: MZE 03, 05. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker, Blatt und Bilder kommen aus `../../deadstock-gemeinsam/`.

**Kern:** Eine Aktion ändert, wie viele Kunden auf Rechnung kaufen. Jede Gruppe schickt so oft zurück wie bisher, die Quote insgesamt ändert sich trotzdem. Das sagt kein Text vor Entscheidung 1, erst der Bericht.

## Ablauf

1. Sneaker wählen (Nova Lite, Wave Pro, Onyx High).
2. Die Aktion ist vorbei. Vier Fragen, dann rät der Buchhalter falsch, dann **Entscheidung 1**: Mit wie vielen Rücksendungen planst du? Im Lauf kehrt je Zahlungsart ein Teil der Pakete um und füllt die gemieteten Fächer, der Rest stapelt sich im Flur.
3. **Ereignis:** Der Paketdienst nennt einen Deckel für die Rücksendungen. Fünf Fragen, dann **Entscheidung 2**: Wie viel Prozent dürfen höchstens auf Rechnung kaufen? Im Lauf wachsen die Rücksendungen eines Monats gegen den Deckel.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `aktion` | `rechnung`: „Erst tragen, dann zahlen“, die alte Quote ist zu niedrig. `karte`: „10 % Rabatt bei Kartenzahlung“, die alte Quote ist zu hoch. |
| `gruppen` | `zwei`: Rechnung und Karte. `drei`: dazu Vorkasse |
| `deckel` | `verletzt`: Weniger Käufe auf Rechnung als in der Aktion. `eingehalten`: Es dürfen mehr sein. |

Kein Text verrät den Fall `deckel`. Auch die Fassung von Frage 9 wird unabhängig davon gezogen.

## Fragen

Sechs kleine und drei große; Nr. 1, 4, 7, 8 und 9 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Käufe auf Rechnung in der Aktion oder die übrigen |
| 2 | klein | Rücksendungen auf Rechnung im letzten Monat (Pfad) |
| 3 | groß | Rücksendequote der Kartenkäufe aus der Summe der Pfade |
| 4 | klein | erstatteter Kaufpreis oder behaltene Paare |
| 5 | klein | erlaubte Rücksendungen im nächsten Monat |
| 6 | groß | getragene Paare: dritte Stufe, behaltene Paare enden früher |
| 7 | klein | Porto oder behaltene Paare der Aktion |
| 8 | groß | genau eine oder mindestens eine von zwei Schwestern schickt zurück |
| 9 | klein | Unterschied je 100 Wechsel, bereitet Entscheidung 2 vor |

Im Code zählen die Fragen ab 0.

## Wertung

Höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar. Höchstens 800 Punkte, schlechtester Durchgang −600. Kein Versuch: Anzahl mit Nachkommastellen oder über der Zahl der Bestellungen, Anteil als Dezimalzahl unter 1 oder über 100 % ohne Vorkasse.

Raten, Punkte im Mittel (von 100): Rat des Buchhalters, nur Rechnung, gemittelte Quoten, Dreisatz, Prozentpunkte, Deckel, 50 % und „wie bisher“ je 0. Wer bei drei Gruppen nur die Vorkasse vergisst, bekommt bei Entscheidung 1 immer 50, bei Entscheidung 2 im Mittel 17 bis 46, so gut wie nie sehr gut. Immer derselbe Anteil über alle Fälle bringt bei Entscheidung 2 etwa 20, der beste passend zu Sneaker und Fall 16 bis 62.

## Zahlen

`ziehe` wählt zuerst gleichverteilt eine zulässige Kombination der Anteile samt Deckel, dann die Anzahlen. Bestellungen und Rücksendungen jeder Gruppe gehen auf, ebenso jede Zahl im Rechenweg zu Entscheidung 2. Alle naheliegenden Fehler liegen außerhalb der Wertung. Die Lösung von Entscheidung 2 hat höchstens eine Nachkommastelle, Eingaben werden darauf gerundet. Je Sneaker und Fall ergaben 400 Partien mindestens 390 verschiedene Zahlensätze.

In den Läufen gibt es keinen Zufall, es treten die Schnittwerte ein.

## Besonderheiten

- **Strenges Baumblatt** in drei Formen: Zahlungsarten, ab Frage 6 auch „Mit getragen“ (dritte Stufe nur hinter „zurück“, nicht bei Vorkasse) und ein leerer Baum für Frage 8.
- **Unterlagen in Teil 2** erscheinen erst, wenn die Ansage des Paketdienstes gelesen ist.
- **Platz:** Entscheidung 2 und beide Berichte füllen bei drei Gruppen die 768 px fast ganz. Längere Texte zuerst messen.
- Knapp über dem Deckel, aber noch sehr gut: Der Paketdienst drückt ein Auge zu. Sonst kündigt er.
- Personen des Kapitels, Haus und Regal stehen in `../../deadstock-gemeinsam/bilder-shop.js`.

## Prüfen

`pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `novalite`, `wavepro` oder `onyxhigh`), danach `pruefe_logik.py` je Datei. Beide Beispielpartien des Bauplans sind feste Prüffälle. Python rechnet nur mit den Angaben, die links im Spiel stehen, probiert Entscheidung 2 durch und prüft jede Gleichung in Rechenwegen und Berichten.
