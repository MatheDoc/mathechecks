---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/fehlerloesungen/05-kennzahlen-fehlende-wsk-zwei.html
fehlvorstellung: "Die Summe der beiden fehlenden Wahrscheinlichkeiten wird gleich 1 gesetzt, obwohl die gegebenen Wahrscheinlichkeiten mitzählen."
---
## Aufgabe

An einer Zählstelle wird erfasst, wie viele Personen in einem Pkw sitzen. Die Zufallsgröße $X$ beschreibt die Anzahl der Personen in einem zufällig ausgewählten Pkw. Im Mittel sitzen 1,62 Personen in einem Pkw.

| $x_i$        | $1$ | $2$ | $3$      | $4$      | $5$      |
| ------------ | --- | --- | -------- | -------- | -------- |
| $P(X = x_i)$ | $x$ | $y$ | $0{,}08$ | $0{,}04$ | $0{,}02$ |

Bestimme die fehlenden Wahrscheinlichkeiten $x$ und $y$.

## Fehlerhafte Lösung

Zwei Unbekannte, also zwei Gleichungen:

1. Die beiden fehlenden Wahrscheinlichkeiten ergeben zusammen $1$:

   $$
   x + y = 1
   $$

2. Der gegebene Erwartungswert:

   $$
   1 \cdot x + 2y + 3 \cdot 0{,}08 + 4 \cdot 0{,}04 + 5 \cdot 0{,}02 = 1{,}62
   $$

   vereinfacht: $x + 2y = 1{,}12$

Erste Gleichung nach $x$ auflösen und in die zweite einsetzen:

$$
\begin{align*}
x &= 1 - y \\
(1 - y) + 2y &= 1{,}12 \\
1 + y &= 1{,}12 \quad |-1 \\
y &= 0{,}12
\end{align*}
$$

Damit ist $x = 1 - 0{,}12 = 0{,}88$. In 88&nbsp;% der Pkw sitzt eine Person, in 12&nbsp;% sitzen zwei.

## Auflösung

**Fehler bei der ersten Gleichung:** Nicht die beiden fehlenden, sondern alle Wahrscheinlichkeiten ergeben zusammen $1$. Die gegebenen Wahrscheinlichkeiten $0{,}08$, $0{,}04$ und $0{,}02$ fehlen in der Summe. Dahinter steckt die Vorstellung, die Unbekannten müssten allein die ganze Wahrscheinlichkeit $1$ ausmachen. Die Erwartungswertgleichung $x + 2y = 1{,}12$ ist richtig.

**Richtig:** Aus $x + y + 0{,}08 + 0{,}04 + 0{,}02 = 1$ folgt $x + y = 0{,}86$.

$$
\begin{align*}
x &= 0{,}86 - y \\
(0{,}86 - y) + 2y &= 1{,}12 \\
0{,}86 + y &= 1{,}12 \quad |-0{,}86 \\
y &= 0{,}26
\end{align*}
$$

Damit ist $x = 0{,}86 - 0{,}26 = 0{,}6$. In 60&nbsp;% der Pkw sitzt eine Person, in 26&nbsp;% sitzen zwei.

**Probe:** $0{,}6 + 0{,}26 + 0{,}08 + 0{,}04 + 0{,}02 = 1$ und $1 \cdot 0{,}6 + 2 \cdot 0{,}26 + 3 \cdot 0{,}08 + 4 \cdot 0{,}04 + 5 \cdot 0{,}02 = 0{,}6 + 0{,}52 + 0{,}24 + 0{,}16 + 0{,}1 = 1{,}62$. Mit den Werten der fehlerhaften Lösung ergäbe die Summe aller Wahrscheinlichkeiten $0{,}88 + 0{,}12 + 0{,}14 = 1{,}14$.
