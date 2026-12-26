# Verschollen im Zoll (Deadstock, Stufe „Online-Shop“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Bauplan in `docs/plattform/deadstock-plaene/zoll.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Checks: MZE 01, 02, 04. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker, Blatt und Bilder kommen aus `../../deadstock-gemeinsam/`.

Jedes bestellte Paar muss durch den Zoll und dann heil durch den Transport. Beschlagnahmte Paare sind weg, der Baum hat deshalb nur drei Enden.

## Ablauf

1. Sneaker wählen (Nova Lite, Wave Pro, Onyx High).
2. Eine Testlieferung ist unterwegs. Vier Fragen, dann rät Rico falsch, dann **Entscheidung 1**: Wie viele Paare müssen bestellt werden, damit im Schnitt so viele heil ankommen, wie vorbestellt sind? Im Lauf wachsen drei Stapel, danach steht der heile neben den Vorbestellungen.
3. **Ereignis:** Für den nächsten Drop bietet sich eine neue Spediteurin oder eine Zollberaterin an. Vier Fragen, dann **Entscheidung 2**: Welcher Aufpreis je bestelltem Paar lohnt sich höchstens? Im Lauf nehmen dieselben Paare beide Wege, danach steht der Aufpreis gegen den zusätzlichen Erlös.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `angabe` | `ast`: Die Spedition zählt, wie viele der geladenen Paare beschädigt ankommen. `ende`: Das eigene Lager zählt, wie viele der bestellten Paare beschädigt ankommen. |
| `angebot` | `transport`: Die neue Spediteurin beschädigt weniger. `zoll`: Mit der Zollberaterin wird weniger beschlagnahmt. |

Wer zählt und wovon, steht in beiden Fassungen gleich deutlich da.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Paare, die durch den Zoll kommen |
| 2 | klein | beschädigt: aus dem Ast das Pfadende (`ast`) oder aus dem Pfadende den Ast (`ende`) |
| 3 | groß | Beschlagnahmungsquote der Konkurrentin aus Pfadende und zweitem Ast |
| 4 | klein | Einkaufspreis der beschlagnahmten Paare oder Einnahmen aus Bastlerware (nur, wenn die Zahl der beschädigten Paare aufgeht) |
| 5 | klein | Quote aus den Belegzahlen des Angebots |
| 6 | groß | dritte Stufe: Anteil der Leute, die ein Foto posten müssen |
| 7 | klein | Wahrscheinlichkeit, dass ein Paar verloren geht, oder der entgangene Umsatz |
| 8 | groß | drei Stufen: zweimal Zoll, dann Transport |

Nach dem Anteil heiler Paare fragt vor Entscheidung 1 niemand, nach dem Unterschied durch das Angebot vor Entscheidung 2 niemand. Das wäre jeweils die halbe Entscheidung. Bedingte Wahrscheinlichkeiten kommen erst im Prüfzentrum: Es heißt „Ast von $Z$ zu $B$“, nie $P_Z(B)$.

Der Notizblock im zweiten Teil behält die Antwort auf Frage 2, weil beide Quoten weiter gebraucht werden.

## Wertung

- **Bestellung:** höchstens 1 % neben der Lösung sehr gut, höchstens 5 % brauchbar. Strenger als sonst, weil bei 10 % Denkfehler Punkte bekämen.
- **Aufpreis:** höchstens 2 % sehr gut, höchstens 10 % brauchbar.
- Höchstens 750 Punkte, schlechtester Durchgang −550.
- Kein Versuch: Bestellung mit Nachkommastellen, unter den Vorbestellungen oder über dem Zehnfachen davon; Aufpreis unter 0 oder über dem Verkaufspreis.

Raten, Punkte im Mittel (von 100): Ricos Rat, addierte Quoten, vergessener Zoll oder Transport, doppelte oder anderthalbfache Menge je 0. Einzige Ausnahme ist bei `ende` und `zoll` das Pfadende als Ast beim Aufpreis: im Mittel 18 bis 27, nie sehr gut. Der beste feste Faktor, passend zu Sneaker und Fall, bringt bei der Bestellung 28 bis 40, der beste feste Anteil am Verkaufspreis beim Aufpreis 11 bis 28.

## Zahlen

`ziehe` wählt zuerst gleichverteilt eines der zulässigen Quotenpaare (39 bei `ast`, 25 bei `ende`) und zieht dann die übrigen Zahlen, nach 400 Versuchen mit einem neuen Paar. Ganze Paare überall, die Lösung der Bestellung geht immer auf, alle naheliegenden Fehler liegen außerhalb der Wertung. Je Sneaker und Fall ergaben 400 Partien 400 verschiedene Zahlensätze.

Im Lauf gibt es keinen Zufall, es treten die Schnittwerte ein. Bei einer falschen Bestellung werden beschlagnahmte und heile Paare gerundet, die beschädigten sind der Rest.

## Besonderheiten

- **Strenges Baumblatt** mit zwei leeren Bäumen zum Umschalten. Es ergänzt nichts, rechnet aber Terme wie `0,7*0,2` aus. Keine Frage verlangt den Baum.
- **Kein Umschlag:** Die Anbieterin nennt keinen Preis. Lauf und Bericht rechnen mit der genannten Grenze.
- **Kisten in den Läufen** stehen je nach Menge für 1, 2, 5, 10 … Paare, die Zahl steht darunter.
- Personen der Stufe, Zolltor, Lieferwagen und Kistenstapel stehen in `../../deadstock-gemeinsam/bilder-shop.js`.

## Prüfen

- `pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `novalite`, `wavepro` oder `onyxhigh`), danach `pruefe_logik.py` mit den geschriebenen Dateien. Python rechnet nur mit den Angaben, die links im Spiel stehen, und prüft jede Gleichung in Rechenwegen und Berichten.
- Solange das Kapitel in `../plan.js` mit `folgt: true` steht, lädt es nicht. Zum Testen die Angabe streichen.
