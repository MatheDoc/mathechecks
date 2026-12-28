# Das Handgeld (Nachspielzeit, Stufe „Anpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor gesichtet und überarbeitet am selben Tag. Checks: Zinseszinsrechnung 01, 02, 03. Läuft auf dem Baustein `../../kapitel-baustein/`, Leute, Formelblatt und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Mika, E-Sportler; Dario, Rapper; Leni, Fußballerin; Schlüssel `mika`, `dario`, `leni`).
2. Ein großer Betrag kommt auf einmal. Vier Fragen, dann rät Onkel Ralle falsch, dann **Entscheidung 1**: Wie viel muss heute aufs Konto, damit am Karriereende das Ziel erreicht ist? Im Lauf wächst das Guthaben Jahr für Jahr, daneben blass die Gerade ohne Zinsen auf die Zinsen.
3. **Ereignis:** Einige Jahre später ändert die Bank den Zinssatz. Vier Fragen, dann **Entscheidung 2**: Welche Summe sagst du für das Karriereende zu?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `zins` | `faellt`: Der Zinssatz sinkt, die alte Zusage ist zu hoch; `steigt`: Er steigt, die alte Zusage ist zu niedrig |

Angelegt wird unabhängig von Entscheidung 1 der richtige Betrag, aufgerundet auf volle 1 000 € (Leni 5 000 €). So hängt der zweite Teil nicht am ersten.

## Zeitleiste

Im Konto steht eine Zeitleiste mit „heute“, Karriereende und dem Zinssatz über jedem Abschnitt. Nur hier steht „heute“ als Wort am Ring, danach ist das Zeichen bekannt (Autor, 2026-12-26: Man soll sehen, wo man sich zeitlich befindet). Sie nennt Jahreszahlen, aber nicht, wie viele Jahre noch bleiben; das ist Teil der zweiten Entscheidung. Die Lage von „heute“ ist nicht ganz maßstäblich, damit die Beschriftungen Platz haben.

## Fragen

Sechs kleine und zwei große. Vier der kleinen haben zwei Fassungen, die großen wechseln Fassung oder Person.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Zinsen oder Guthaben nach einem Jahr |
| 2 | klein | Zinsfaktor zum Zinssatz oder umgekehrt |
| 3 | klein | Endwert oder Summe der Zinsen über alle Jahre |
| 4 | groß | Laufzeit, bis sich Geld verdoppelt oder ein Betrag erreicht ist |
| 5 | klein | Guthaben beim Zinswechsel |
| 6 | klein | Zinsen im nächsten Jahr oder Unterschied zum alten Zinssatz |
| 7 | groß | Zinssatz aus Anfang, Ende und Laufzeit |
| 8 | klein | Zinsen, die bis heute dazugekommen sind |

Nach dem Anfangskapital fragt niemand vorher, das wäre die Entscheidung.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 700 Punkte, schlechtester Durchgang −500.

Punkte im Mittel (von 100), wenn man falsch rechnet:

| Fehler | Entscheidung 1 | Entscheidung 2 |
|---|---|---|
| Rat von Onkel Ralle | 0 | 0 |
| ohne Zinsen auf die Zinsen | 0 | 50 (`faellt`), rund 20 (`steigt`) |
| ein Jahr zu wenig | 50 | nicht untersucht |
| nur alter oder nur neuer Zinssatz, Jahre vertauscht oder falsch | entfällt | 0 |

Bei `faellt` ist der neue Zinssatz so klein, dass der Zinseszins der letzten Jahre wenig ausmacht. Selbst der beste feste Prozentsatz vom Ziel, passend zu Person und Fall, bringt höchstens 34 Punkte (Entscheidung 1) und 53 (Entscheidung 2).

## Zahlen

`ziehe` verwirft, bis alles stimmt: die naheliegenden Fehler liegen außerhalb der Wertung, der heute nötige Anteil vom Ziel ist zwischen 53 % und 69 % breit gestreut, und beim Zinswechsel ist kein Zinssatz doppelt so hoch wie der andere (sonst wären Unterschied und Zinsen gleich). Je Person und Fall ergaben 1 000 Partien mindestens 649 verschiedene Zahlensätze.

Vereinfacht und im Spiel genannt: ein Zinstermin im Jahr, keine Steuern, keine Inflation.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python verzinst Jahr für Jahr, sucht Laufzeit und Zinssatz durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/handgeld`
