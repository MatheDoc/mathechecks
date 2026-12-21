---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/beispiele/02-kennzahlen-ew-sigma.html
---

Ein Onlineshop verdient an einer Bestellung mit Standardversand 8&nbsp;€ und mit Expressversand 12&nbsp;€. Wird die Ware zurückgeschickt, macht der Shop 5&nbsp;€ Verlust. Die Zufallsgröße $X$ beschreibt den Gewinn pro Bestellung in €:

| $x_i$        | $-5$    | $8$     | $12$    |
| ------------ | ------- | ------- | ------- |
| $P(X = x_i)$ | $0{,}1$ | $0{,}3$ | $0{,}6$ |

Berechne den Erwartungswert und die Standardabweichung von $X$ sowie den Gesamtgewinn, der bei 2&nbsp;000 Bestellungen zu erwarten ist.

**Erwartungswert:** Jeden Wert mit seiner Wahrscheinlichkeit multiplizieren und alles addieren:

$$
\begin{align*}
E(X) &= (-5) \cdot 0{,}1 + 8 \cdot 0{,}3 + 12 \cdot 0{,}6 \\
&= -0{,}5 + 2{,}4 + 7{,}2 \\
&= 9{,}1
\end{align*}
$$

**Standardabweichung:** Abweichungen vom Erwartungswert quadrieren, mit den Wahrscheinlichkeiten gewichten, addieren und die Wurzel ziehen:

$$
\begin{align*}
\sigma(X) &= \sqrt{(-5-9{,}1)^2 \cdot 0{,}1 + (8-9{,}1)^2 \cdot 0{,}3 + (12-9{,}1)^2 \cdot 0{,}6} \\
&= \sqrt{198{,}81 \cdot 0{,}1 + 1{,}21 \cdot 0{,}3 + 8{,}41 \cdot 0{,}6} \\
&= \sqrt{19{,}881 + 0{,}363 + 5{,}046} \\
&= \sqrt{25{,}29} \\
&\approx 5{,}03
\end{align*}
$$

Die Standardabweichung beträgt etwa 5,03&nbsp;€.

**Hochrechnung:** Pro Bestellung sind im Mittel 9,10&nbsp;€ Gewinn zu erwarten, bei 2&nbsp;000 Bestellungen also

$$
2\,000 \cdot 9{,}1 = 18\,200 \text{ €}.
$$
