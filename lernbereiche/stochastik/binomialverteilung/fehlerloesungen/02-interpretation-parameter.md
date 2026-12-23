---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/02-interpretation-parameter.html
fehlvorstellung: "Bei einer Summe von Einzelwahrscheinlichkeiten wird nur der letzte Summand gedeutet, aus „höchstens k“ wird so „genau k“."
---
## Aufgabe

Bei der Herstellung von USB-Kabeln ist jedes Kabel unabhängig von den anderen mit einer Wahrscheinlichkeit von 4 % fehlerhaft. Aus der laufenden Produktion werden 20 Kabel zufällig entnommen. Gib an, welches Ereignis die folgende Wahrscheinlichkeit hat:

$$
\binom{20}{0}\cdot 0{,}04^0\cdot 0{,}96^{20}+\binom{20}{1}\cdot 0{,}04^1\cdot 0{,}96^{19}\approx 0{,}8103
$$

## Fehlerhafte Lösung

Im Binomialkoeffizienten steht oben jeweils 20, also geht es um 20 Kabel.

$0{,}04$ ist die Wahrscheinlichkeit für ein fehlerhaftes Kabel, also werden die fehlerhaften Kabel gezählt.

Der erste Summand gehört zu 0 fehlerhaften Kabeln und trägt deshalb nichts bei. Entscheidend ist der zweite Summand mit $k=1$.

**Ereignis:** Genau 1 der 20 Kabel ist fehlerhaft.

## Auflösung

a) **Fehler beim ersten Summanden:** „0 fehlerhafte Kabel“ heißt nicht „Wahrscheinlichkeit 0“. Der erste Summand ist die Wahrscheinlichkeit, dass kein Kabel fehlerhaft ist, und beträgt $0{,}96^{20}\approx 0{,}4420$. Er zählt mit.

b) **Richtig:** Die Summe fasst die Fälle „genau 0“ und „genau 1“ zusammen. Das Ereignis lautet: Höchstens 1 der 20 Kabel ist fehlerhaft.

c) **Term für „genau 1 der 20 Kabel ist fehlerhaft“:** nur der zweite Summand, also $\binom{20}{1}\cdot 0{,}04^1\cdot 0{,}96^{19}\approx 0{,}3683$.
