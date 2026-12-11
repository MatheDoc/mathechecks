---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/beispiele/01-verteilung-aufstellen.html
---

Bei einem Spiel werden nacheinander zwei Glücksräder gedreht. Beim ersten Rad landet der Zeiger mit der Wahrscheinlichkeit $0{,}3$ auf einem Gewinnfeld ($G$), beim zweiten mit der Wahrscheinlichkeit $0{,}4$.

Der Einsatz beträgt 2&nbsp;€. Landet der Zeiger zweimal auf einem Gewinnfeld, werden 10&nbsp;€ ausgezahlt, bei genau einem Gewinnfeld 3&nbsp;€, sonst nichts.

Die Zufallsgröße $X$ beschreibt den Gewinn einer spielenden Person (Auszahlung minus Einsatz) in €. Gesucht ist die Wahrscheinlichkeitsverteilung von $X$.

{% include baumdiagramm-allgemein.html baum="G[0,3](G[0,4] G̅[0,6]) G̅[0,7](G[0,4] G̅[0,6])" %}

**Werte zuordnen:** Der Gewinn ist Auszahlung minus Einsatz:

$$
\begin{align*}
\text{zwei Gewinnfelder:} &\quad 10 - 2 = 8 \\
\text{genau ein Gewinnfeld:} &\quad 3 - 2 = 1 \\
\text{kein Gewinnfeld:} &\quad 0 - 2 = -2
\end{align*}
$$

**Wahrscheinlichkeiten:** Entlang der Pfade multiplizieren, Pfade mit gleichem Wert addieren. Genau ein Gewinnfeld tritt auf den Pfaden $G\overline{G}$ und $\overline{G}G$ auf.

$$
\begin{align*}
P(X = 8) &= 0{,}3 \cdot 0{,}4 = 0{,}12 \\
P(X = 1) &= 0{,}3 \cdot 0{,}6 + 0{,}7 \cdot 0{,}4 = 0{,}18 + 0{,}28 = 0{,}46 \\
P(X = -2) &= 0{,}7 \cdot 0{,}6 = 0{,}42
\end{align*}
$$

Damit lautet die Verteilung:

| $x_i$        | $-2$     | $1$      | $8$      |
| ------------ | -------- | -------- | -------- |
| $P(X = x_i)$ | $0{,}42$ | $0{,}46$ | $0{,}12$ |

Kontrolle: $0{,}42 + 0{,}46 + 0{,}12 = 1$.
