---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/beispiele/05-kennzahlen-fehlende-wsk-zwei.html
---

Ein Hotel wird in einem Bewertungsportal mit 1 bis 5 Sternen bewertet. Die Zufallsgröße $X$ beschreibt die Anzahl der Sterne einer zufällig ausgewählten Bewertung. Im Mittel erhält das Hotel 3,9 Sterne.

| $x_i$        | $1$      | $2$ | $3$      | $4$ | $5$     |
| ------------ | -------- | --- | -------- | --- | ------- |
| $P(X = x_i)$ | $0{,}05$ | $x$ | $0{,}15$ | $y$ | $0{,}4$ |

Bestimme die fehlenden Wahrscheinlichkeiten $x$ und $y$.

Da wir zwei Unbekannte haben, sind auch zwei Gleichungen nötig:

1. Die Summe der Wahrscheinlichkeiten muss 1 ergeben:

   $$
   0{,}05 + x + 0{,}15 + y + 0{,}4 = 1
   $$

2. Der gegebene Erwartungswert:

   $$
   1 \cdot 0{,}05 + 2x + 3 \cdot 0{,}15 + 4y + 5 \cdot 0{,}4 = 3{,}9
   $$

Die Gleichungen lassen sich vereinfachen:

1. $x + y = 0{,}4$
2. $2x + 4y = 1{,}4$

Wir lösen die erste Gleichung nach $x$ auf und setzen in die zweite ein:

$$
\begin{align*}
x &= 0{,}4 - y \\
2(0{,}4 - y) + 4y &= 1{,}4 \\
0{,}8 + 2y &= 1{,}4 \quad |-0{,}8 \\
2y &= 0{,}6 \quad |:2 \\
y &= 0{,}3
\end{align*}
$$

Damit ist $x = 0{,}4 - 0{,}3 = 0{,}1$. Eine Bewertung mit 2 Sternen hat also die Wahrscheinlichkeit $0{,}1$, eine mit 4 Sternen $0{,}3$.
