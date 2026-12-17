---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/05-gleichung-aus-punkten.html
fehlvorstellung: "In Zähler und Nenner der Steigungsformel steht nicht derselbe Punkt vorn; die Steigung bekommt dadurch das falsche Vorzeichen."
---
## Aufgabe

Die Punkte $P_1(2 \mid 1)$ und $P_2(4 \mid 7)$ liegen auf dem Graphen einer linearen Funktion $f$. Bestimme die Funktionsgleichung.

## Fehlerhafte Lösung

Steigung:

$$m=\frac{7-1}{2-4}=\frac{6}{-2}=-3$$

$y$-Achsenabschnitt mit $P_1$:

$$
\begin{align*}
1&=-3\cdot 2+b\\
1&=-6+b \quad | +6\\
b&=7
\end{align*}
$$

Funktionsgleichung: $f(x)=-3x+7$

## Auflösung

**Fehler:** Im Zähler steht $y_2-y_1$, im Nenner aber $x_1-x_2$. Oben steht $P_2$ vorn, unten $P_1$. Die Differenzen müssen in derselben Reihenfolge gebildet werden, sonst hat die Steigung das falsche Vorzeichen.

**Richtig:**

$$m=\frac{7-1}{4-2}=\frac{6}{2}=3$$

$$
\begin{align*}
1&=3\cdot 2+b\\
1&=6+b \quad | -6\\
b&=-5
\end{align*}
$$

Funktionsgleichung: $f(x)=3x-5$. Kontrolle mit $P_2$: $f(4)=3\cdot 4-5=7$.

**Plausibilität:** $P_2$ liegt rechts von $P_1$ und höher. Die Gerade steigt also, ihre Steigung muss positiv sein. Auch die Kontrolle mit $P_2$ hätte den Fehler gezeigt: $-3\cdot 4+7=-5\neq 7$.
