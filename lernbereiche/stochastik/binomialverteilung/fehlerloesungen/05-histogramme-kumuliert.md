---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/05-histogramme-kumuliert.html
fehlvorstellung: "Kumulierte Balkenhöhen werden für ein Intervall addiert, als wären es Einzelwahrscheinlichkeiten."
---
## Aufgabe

In einem Café bezahlen 30 % der Gäste bar. Es werden 10 Gäste zufällig ausgewählt. Die Zufallsgröße $X$ gibt an, wie viele bar bezahlen. Das Histogramm zeigt $P(X\leq k)$.

{% include histogramm-binomial-kumuliert.html n="10" p="0.3" %}

Bestimme die Wahrscheinlichkeiten der folgenden Ereignisse.

a) Genau 4 Gäste bezahlen bar.

b) Höchstens 2 Gäste bezahlen bar.

c) Mindestens 5 Gäste bezahlen bar.

## Fehlerhafte Lösung

a) $P(X=4)=P(X\leq 4)-P(X\leq 3)\approx 0{,}85-0{,}65=0{,}20$

b) $P(X\leq 2)\approx 0{,}03+0{,}15+0{,}38=0{,}56$

c) $P(X\geq 5)=1-P(X\leq 4)\approx 1-0{,}85=0{,}15$

## Auflösung

**Fehler in b):** Die Balkenhöhen wurden addiert. Das ist nur im Histogramm der Einzelwahrscheinlichkeiten richtig. Hier ist der Balken über 2 schon die Summe der Wahrscheinlichkeiten für 0, 1 und 2 Barzahler. Durch das Addieren zählen „kein Barzahler“ dreifach und „genau ein Barzahler“ doppelt.

**Richtig:** Die Höhe des Balkens über 2 ist bereits das Ergebnis:

$$
P(X\leq 2)\approx 0{,}38
$$

a) und c) sind richtig.

**Probe mit „höchstens 4“:** Das fehlerhafte Vorgehen ergibt

$$
0{,}03+0{,}15+0{,}38+0{,}65+0{,}85=2{,}06.
$$

Eine Wahrscheinlichkeit kann aber nicht größer als 1 sein.
