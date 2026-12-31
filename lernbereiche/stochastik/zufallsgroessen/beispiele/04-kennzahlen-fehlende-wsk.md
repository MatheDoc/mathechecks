---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/beispiele/04-kennzahlen-fehlende-wsk.html
---

Bei einer Losbude kostet ein Los 1&nbsp;€. Ausgezahlt werden nichts (Niete), 2&nbsp;€, 5&nbsp;€ oder ein Hauptgewinn $a$ (in €). Die Zufallsgröße $X$ beschreibt den Gewinn einer spielenden Person (Auszahlung minus Einsatz) in €:

| $x_i$        | $-1$ | $1$     | $4$      | $a-1$    |
| ------------ | ---- | ------- | -------- | -------- |
| $P(X = x_i)$ | $y$  | $0{,}2$ | $0{,}04$ | $0{,}01$ |

Bestimme die Wahrscheinlichkeit $y$ für eine Niete und den Hauptgewinn $a$ so, dass der Betreiber pro Los im Mittel 0,25&nbsp;€ Gewinn macht.

**Fehlende Wahrscheinlichkeit:** Die Summe aller Wahrscheinlichkeiten ist $1$:

$$
y = 1 - (0{,}2 + 0{,}04 + 0{,}01) = 0{,}75
$$

**Bedingung als Gleichung:** Was der Betreiber gewinnt, verlieren die Spielenden. Also muss $E(X) = -0{,}25$ gelten:

$$
(-1) \cdot 0{,}75 + 1 \cdot 0{,}2 + 4 \cdot 0{,}04 + (a-1) \cdot 0{,}01 = -0{,}25
$$

**Nach $a$ auflösen:**

$$
\begin{align*}
-0{,}75 + 0{,}2 + 0{,}16 + 0{,}01a - 0{,}01 &= -0{,}25 \\
0{,}01a - 0{,}4 &= -0{,}25 \quad |+0{,}4 \\
0{,}01a &= 0{,}15 \quad |:0{,}01 \\
a &= 15
\end{align*}
$$

Der Hauptgewinn beträgt also 15&nbsp;€.
