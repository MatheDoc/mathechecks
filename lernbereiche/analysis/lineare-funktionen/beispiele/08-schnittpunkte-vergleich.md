---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/beispiele/08-schnittpunkte-vergleich.html
---

Gegeben sind $f(x) = x + 1$ und $g(x) = -2x + 7$.

**a) Schnittpunkt**

Die Steigungen $1$ und $-2$ sind verschieden, die Graphen schneiden sich also in genau einem Punkt. Gleichsetzen der Funktionsterme:

$$
\begin{align*}
x + 1 &= -2x + 7 \quad | +2x \\
3x + 1 &= 7 \quad | -1 \\
3x &= 6 \quad | \div 3 \\
x_S &= 2
\end{align*}
$$

$y$-Koordinate:

$$f(2) = 2 + 1 = 3$$

Schnittpunkt: $S(2 \mid 3)$

**b) Vergleichsbereiche**

Ein Wert links der Schnittstelle, z. B. $x = 0$: $f(0) = 1$ und $g(0) = 7$, also $f(0) < g(0)$.

- Für $x < 2$ ist $f(x) < g(x)$: Der Graph von $g$ liegt oberhalb des Graphen von $f$.
- Für $x > 2$ ist $f(x) > g(x)$: Der Graph von $f$ liegt oberhalb des Graphen von $g$.

Das passt zu den Steigungen: $f$ hat die größere Steigung und liegt deshalb rechts der Schnittstelle oben.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x+1"},{"name":"g(x)", "term":"-2*x+7"}]'
   punkte='[{"x":2,"y":3,"text":"S(2 | 3)"}]'
   xmin=-2.5 xmax=6 ymin=-2 ymax=9
%}
