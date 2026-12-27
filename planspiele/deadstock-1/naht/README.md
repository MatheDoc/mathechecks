# Die krumme Naht (Deadstock, Stufe „Prüfzentrum“)

Letztes Kapitel des Spiels, nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/deadstock-plaene/naht.md`. Gebaut am 2026-12-26, Sichtung durch den Autor offen. Checks: BW 02, 04, 05, 06. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker, Blatt und Bilder kommen aus `../../deadstock-gemeinsam/` (Labortisch, Kasse, Ersatzkartons und Trainer der Liga aus `bilder-pruefzentrum.js`).

## Ablauf

1. Sneaker wählen (Turbo Max, Viper High, Aloha Low; Schlüssel `mondfahrer`, `goldrausch`, `nullserie`).
2. Jedes Paar geht ins Labor, das ist sicher und teuer. Nach zwei Fragen bietet ein Anrufer eine Liste der Paare mit krummer Naht an. Drei weitere Fragen, dann rät der Anrufer falsch, dann **Entscheidung 1**: Wie viel ist die Liste höchstens wert? Im Lauf gehen die Paare von der Liste ins Labor, die anderen in den Verkauf, dort tauchen die übersehenen Fälschungen auf.
3. **Ereignis:** Die Basketball-Liga nimmt eine große Lieferung, jedes Paar ist einer Person zugeteilt. Vier Fragen, dann rät der Großhändler, dann **Entscheidung 2**: Wie viele Ersatzpaare in Übergröße? Im Lauf stapeln sich die Fälschungen nach Größe, daneben kommt der Ersatz an.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `liste` | `nuetzlich`: Die krumme Naht hängt mit Fälschungen zusammen; `wertlos`: unabhängig, Lösung 0 € |
| `groesse` | `mehr`: Fälschungen haben öfter Übergröße, der Rat des Großhändlers ist falsch; `gleich`: unabhängig, der Rat stimmt |

Links stehen in jedem Fall dieselben Angaben, nur die Zahlen unterscheiden sich. Kein Text verrät den Fall.

## Fragen

Sechs kleine und drei große, drei der kleinen haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Laborkosten für alle Paare |
| 2 | klein | Schaden, wenn alles ungeprüft verkauft wird |
| 3 | klein | Fälschungen oder echte Paare auf der Liste |
| 4 | groß | Anteil der krummen Naht bei echten Paaren, $P_{\overline{F}}(K)$ |
| 5 | klein | Fälschungen auf einer ausgelosten Liste (Unabhängigkeit) |
| 6 | klein | gefälschte Paare der Liga oder Paare ohne Übergröße |
| 7 | groß | Anteil ohne Ersatzsenkel aus Pfad und Unabhängigkeit |
| 8 | klein | echte Paare mit oder ohne Ersatzsenkel |
| 9 | groß | Wahrscheinlichkeit für eine Fälschung bei krummer Naht, $P_K(F)$ |

Nach Fälschungen, die nicht auf der Liste stehen, fragt niemand, das wäre die halbe Entscheidung 1. Keine Frage verbindet Größe und Echtheit, sonst bliebe bei Entscheidung 2 nur eine Subtraktion.

## Wertung

Höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar, sonst daneben. Bei wertloser Liste zählt nur 0 €. Bei den Ersatzpaaren ist auch ein Paar daneben noch brauchbar. Höchstens 800 Punkte, schlechtester Durchgang −600.

Raten, Punkte im Mittel (von 100): Rat des Anrufers 0; immer 0 € 50 (100 bei `wertlos`, 0 bei `nuetzlich`); Rat des Großhändlers 50 (100 bei `gleich`, 0 bei `mehr`). Der beste feste Anteil, passend zu Sneaker und Fall, bringt höchstens 16 (Liste, Anteil an den Laborkosten) und 42 Punkte (Ersatz, Anteil an den Fälschungen).

## Zahlen

`ziehe` verwirft, bis alles stimmt: ganze Paare überall, ungeprüfter Verkauf mindestens 15 % teurer als das Labor für alle, jeder naheliegende Fehler außerhalb der Wertung. Über den Plan hinaus gehen auch die Fälschungen auf einer ausgelosten Liste (Frage 5) und der Rat des Großhändlers immer auf. Je Sneaker und Fall ergaben 400 Partien mindestens 388 verschiedene Zahlensätze.

Im Lauf treten die berechneten Anzahlen genau ein. Zufall gibt es dort nicht, sonst träfe die richtige Rechnung manchmal nicht.

## Besonderheiten

- **Kein Umschlag:** Der Anrufer nennt keinen Preis. Lauf und Bericht rechnen mit dem genannten Höchstpreis und zeigen immer, was mit Liste geschähe, auch bei 0 €.
- **Neue Lage erst allein:** Die Liste und die Lieferung an die Liga stehen links, sobald die Meldung gelesen ist.
- **Blatt:** Tafel zuerst, dann Baum. Im zweiten Teil andere Kennungen (`tafel2`, `baum2`), damit es leer beginnt, dazu die Knöpfe Naht, Übergröße, Senkel.
- **Platz:** Entscheidung 1 und ihr Bericht füllen die 768 px fast ganz. Längere Texte links oder im Bericht zuerst messen.
- **Dezimalzahl statt Prozent** und ein halbes Paar zählen nicht als Fehlversuch.

## Prüfen

`pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `mondfahrer`, `goldrausch` oder `nullserie`), danach `pruefe_logik.py` mit den geschriebenen Dateien. Python zählt alle Paare unabhängig aus, probiert die Entscheidungen durch und rechnet jede Gleichung der Rechenwege und Berichte nach.
