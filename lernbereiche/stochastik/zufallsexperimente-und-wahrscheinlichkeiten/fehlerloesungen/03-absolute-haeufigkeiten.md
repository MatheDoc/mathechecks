---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/03-absolute-haeufigkeiten.html
fehlvorstellung: "Bei „oder“ werden die Anzahlen der beiden Eigenschaften addiert; wer beide Eigenschaften hat, wird doppelt gezählt."
---
## Aufgabe

Eine Kletterhalle erfasst an einem Samstag, ob ihre Besucher an einem Kurs teilnehmen und ob sie Schuhe ausleihen:

| Gruppe | Anzahl |
| --- | --- |
| Kurs, leiht Schuhe aus | $48$ |
| Kurs, leiht keine Schuhe aus | $22$ |
| kein Kurs, leiht Schuhe aus | $64$ |
| kein Kurs, leiht keine Schuhe aus | $66$ |

Ein Besucher wird zufällig ausgewählt. Berechne die Wahrscheinlichkeit, dass er (1) Schuhe ausleiht, (2) an einem Kurs teilnimmt oder Schuhe ausleiht, (3) weder an einem Kurs teilnimmt noch Schuhe ausleiht.

## Fehlerhafte Lösung

Insgesamt sind es $48+22+64+66=200$ Besucher.

(1) Schuhe leihen $48+64=112$ Besucher aus: $P=\dfrac{112}{200}=0{,}56$

(2) An einem Kurs nehmen $48+22=70$ Besucher teil, Schuhe leihen $112$ Besucher aus: $P=\dfrac{70+112}{200}=\dfrac{182}{200}=0{,}91$

(3) Auf $66$ Besucher trifft keine der beiden Eigenschaften zu: $P=\dfrac{66}{200}=0{,}33$

## Auflösung

**Fehler bei (2):** Die $48$ Besucher, die an einem Kurs teilnehmen und Schuhe ausleihen, stecken in den $70$ und in den $112$ Besuchern. Sie wurden doppelt gezählt. Dahinter steckt die Vorstellung, bei „oder“ dürfe man die Anzahlen der beiden Eigenschaften einfach addieren. Richtig ist, jede passende Gruppe genau einmal zu zählen.

**Richtig:** Mindestens eine der beiden Eigenschaften trifft auf drei Gruppen zu:

$$
P=\frac{48+22+64}{200}=\frac{134}{200}=0{,}67
$$

**An den Anzahlen erkennbar:** Jeder Besucher gehört entweder zu (2) oder zu (3). Nach der fehlerhaften Lösung wären das $182+66=248$ Besucher, es sind aber nur $200$. Richtig ist $134+66=200$.
