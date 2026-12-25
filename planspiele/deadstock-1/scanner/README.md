# Der Scanner piept (Deadstock, Stufe „Prüfzentrum“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/deadstock-kapitelplan.md`, gebaut am 2026-12-25, vom Autor gesichtet und überarbeitet am 2026-12-26. Checks: BW 01, 03, 07. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker, Blatt und Bilder kommen aus `../../deadstock-gemeinsam/`.

## Ablauf

1. Sneaker wählen (Turbo Max, Viper High, Aloha Low; Schlüssel `mondfahrer`, `goldrausch`, `nullserie`).
2. Erste Lieferung aus einer Quelle. Vier Fragen, dann rät der Vertreter der Scannerfirma falsch, dann **Entscheidung 1**: Wie viel darf die Nachprüfung im Labor je Paar mit Alarm höchstens kosten? Im Lauf stapeln sich die Fehlalarme neben den erkannten Fälschungen, danach steht die Laborrechnung gegen den Erlös.
3. **Ereignis:** Das Kaufhaus reklamiert Fälschungen aus drei Quellen. Fünf Fragen, dann **Entscheidung 2**: Wie viel vom Schaden wird von Rico gefordert? Im Lauf stapeln sich hinter jedem Scanner die übersehenen Fälschungen.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `quelle` | `sauber`: erste Lieferung vom Großhandel Nord (4 bis 10 % gefälscht), die meisten Alarme sind oft falsch; `trueb`: von Rico (25 bis 40 %), die meisten Alarme stimmen |
| `scanner` | `gleich`: alle Quellen am selben Scanner, die Quote übersehener Fälschungen kürzt sich heraus; `schwach`: Rico lief über ein altes Handgerät |

Die Quelle der ersten Lieferung behält im zweiten Teil ihren Anteil an Fälschungen.

## Fragen

Sechs kleine und drei große. Vor und nach jeder großen steht eine leichte oder eine Entscheidung (Autor, 2026-12-25: zwischendurch immer nicht allzu schwere Fragen). Vier der kleinen haben zwei Fassungen, die letzten beiden wechseln Person und Quelle.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Gegenwahrscheinlichkeit aus dem Datenblatt |
| 2 | klein | Paare mit oder ohne Alarm (zwei Pfade addieren) |
| 3 | klein | unbemerkte Fälschungen oder Wert der echten Paare |
| 4 | groß | wie sicher ein Paar ohne Alarm echt ist |
| 5 | klein | Schaden je Fälschung oder Zahl von Ricos Paaren |
| 6 | groß | Alarm bei zwei unabhängigen Durchgängen |
| 7 | klein | Fälschungen einer Quelle vor dem Scannen |
| 8 | groß | Anteil der Fehlalarme bei einer anderen Quelle |
| 9 | klein | übersehene Fälschungen von Nord oder Hafenkontor |

Nach Ricos übersehenen Fälschungen fragt niemand, das wäre die halbe Entscheidung.

## Wertung

Entscheidungen: höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar, sonst daneben. Höchstens 800 Punkte, schlechtester Durchgang −600.

Raten, Punkte im Mittel (von 100): Rat des Vertreters 0, Fehlalarmquote 0, Pfadende statt Quotient 0, halber oder ganzer Preis 0; Anteil an der Ware 0, Fälschungsquote 0, halber oder ganzer Schaden 0. Wer den Scanner vergisst, liegt bei `gleich` richtig (die Quote kürzt sich) und bei `schwach` immer falsch. Selbst der beste feste Prozentsatz, passend zu Sneaker und Fall, bringt im Mittel höchstens 47 (Labor) und 39 Punkte (Forderung).

## Zahlen

`ziehe` verwirft, bis alles stimmt: ganze Paare überall, Fehlalarmquote ungleich der Quote übersehener Fälschungen, alle naheliegenden Fehler und einfachen Schätzungen außerhalb der Wertung. Je Sneaker und Fall ergaben 400 Partien mindestens 369 verschiedene Zahlensätze.

Im Lauf treten die berechneten Anzahlen genau ein. Zufall gibt es dort nicht, sonst träfe die richtige Rechnung manchmal nicht.

## Besonderheiten

- **Kein Umschlag:** Das Labor nennt keinen Preis. Lauf und Bericht rechnen mit der genannten Grenze.
- **Schild im Regal** (Frage 4) verlangt eine Nachkommastelle, weil fast alle Paare echt sind. Sonst genügen ganze Prozent.
- **Dezimalzahl statt Prozent** zählt nicht als Fehlversuch.

## Prüfen

- `pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `mondfahrer`, `goldrausch` oder `nullserie`), danach `pruefe_logik.py` mit den geschriebenen Dateien. Python zählt alle Paare unabhängig aus und rechnet jede Gleichung der Rechenwege nach.
- `../../deadstock-gemeinsam/pruefe_blatt.js`
