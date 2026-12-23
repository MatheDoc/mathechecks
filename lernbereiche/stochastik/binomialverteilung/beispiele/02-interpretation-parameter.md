---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/beispiele/02-interpretation-parameter.html
---
Ein Versandhändler weiß, dass ein kleiner Teil seiner Pakete zu spät geliefert wird. Für 8 zufällig ausgewählte Pakete stellt er verschiedene Rechnungen auf. Welche Bedeutung haben sie im Sachzusammenhang?

**a) Einzelne Zahlen deuten**

$$
\binom{8}{2}\cdot 0{,}1^2\cdot 0{,}9^6\approx 0{,}1488
$$

- $8$ ist die Anzahl **aller** ausgewählten Pakete.
- $2$ ist die Anzahl der Pakete, die **zu spät** geliefert werden.
- $6$ ist die Anzahl der Pakete, die **pünktlich** geliefert werden.
- $0{,}1$ ist die Wahrscheinlichkeit, dass **ein** Paket **zu spät** geliefert wird.
- $0{,}9$ ist die Wahrscheinlichkeit, dass **ein** Paket **pünktlich** geliefert wird.
- $0{,}1488$ ist die Wahrscheinlichkeit, dass **genau 2 von 8** Paketen zu spät geliefert werden.

**b) Summe**

$$
\binom{8}{0}\cdot 0{,}1^0\cdot 0{,}9^8+\binom{8}{1}\cdot 0{,}1^1\cdot 0{,}9^7
$$

Der erste Summand gehört zu genau 0, der zweite zu genau 1 verspäteten Paket. Zusammen ist das die Wahrscheinlichkeit, dass **höchstens 1 von 8** Paketen zu spät geliefert wird.

**c) Gegenereignis**

$$
1-\binom{8}{0}\cdot 0{,}1^0\cdot 0{,}9^8
$$

Von 1 wird die Wahrscheinlichkeit abgezogen, dass kein Paket zu spät geliefert wird. Übrig bleibt die Wahrscheinlichkeit, dass **mindestens 1 von 8** Paketen zu spät geliefert wird.

**d) Ohne Binomialkoeffizient**

$$
0{,}9^7\cdot 0{,}1
$$

Der Binomialkoeffizient fehlt, die Reihenfolge ist also festgelegt. Das ist zum Beispiel die Wahrscheinlichkeit, dass **die ersten 7** Pakete pünktlich geliefert werden und **das letzte** zu spät.
