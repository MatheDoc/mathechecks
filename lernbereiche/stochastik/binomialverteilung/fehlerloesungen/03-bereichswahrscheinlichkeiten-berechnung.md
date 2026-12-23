---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/03-bereichswahrscheinlichkeiten-berechnung.html
fehlvorstellung: "Eine nicht ganzzahlige Intervallgrenze wird wie üblich gerundet, statt die nächste ganze Zahl innerhalb des Bereichs zu wählen."
---
## Aufgabe

In einer Bäckerei zahlt jeder Kunde mit einer Wahrscheinlichkeit von 30 % bar, unabhängig von den anderen Kunden. An einem Vormittag kommen 40 Kunden. Berechne die Wahrscheinlichkeit, dass mindestens ein Drittel von ihnen bar zahlt.

## Fehlerhafte Lösung

Die Zufallsgröße $X$ gibt die Anzahl der Barzahler an. Sie ist binomialverteilt mit $n=40$ und $p=0{,}3$.

**Grenze:** $\frac{1}{3}\cdot 40\approx 13{,}3$. Gerundet sind das 13 Kunden, gesucht ist also $P(X\geq 13)$.

**Rechnung:**

$$
P(X\geq 13)=1-P(X\leq 12)\approx 1-0{,}5772=0{,}4228
$$

Mit einer Wahrscheinlichkeit von etwa 42 % zahlt mindestens ein Drittel der Kunden bar.

## Auflösung

a) **Fehler bei der Grenze:** $13{,}3$ wurde wie üblich auf 13 abgerundet. Bei Intervallgrenzen entscheidet aber nicht, welche ganze Zahl näher liegt, sondern welche zum Bereich gehört. Mindestens $13{,}3$ bedeutet: 13 ist zu wenig, die kleinste passende Anzahl ist 14.

b) **Richtig:**

$$
P(X\geq 14)=1-P(X\leq 13)\approx 1-0{,}7032=0{,}2968
$$

Mit einer Wahrscheinlichkeit von etwa 30 % zahlt mindestens ein Drittel der Kunden bar.

c) **Kontrolle der Grenze:** 13 von 40 Kunden sind $\frac{13}{40}=32{,}5\,\%$, also weniger als ein Drittel. 13 gehört nicht zum Bereich.
