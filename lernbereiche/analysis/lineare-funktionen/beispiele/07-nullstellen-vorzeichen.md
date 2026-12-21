---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/beispiele/07-nullstellen-vorzeichen.html
---

Gegeben ist $f(x) = 2x - 5$.

**a) Nullstelle**

$$
\begin{align*}
2x - 5 &= 0 \quad | +5 \\
2x &= 5 \quad | \div 2 \\
x_0 &= 2{,}5
\end{align*}
$$

Der Graph schneidet die $x$-Achse im Punkt $N(2{,}5 \mid 0)$.

**b) Schnittpunkt mit der $y$-Achse**

$$f(0) = 2 \cdot 0 - 5 = -5$$

Der Graph schneidet die $y$-Achse im Punkt $S_y(0 \mid -5)$.

**c) Vorzeichenbereiche**

Die Steigung ist $m = 2 > 0$, der Graph steigt also.

- Für $x < 2{,}5$ liegt der Graph **unterhalb** der $x$-Achse: $f(x) < 0$
- Für $x > 2{,}5$ liegt der Graph **oberhalb** der $x$-Achse: $f(x) > 0$

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"2*x-5"}]'
   punkte='[{"x":2.5,"y":0,"text":"N(2,5 | 0)","label":"N(2,5 | 0)","label_seite":"rechts_unten"},{"x":0,"y":-5,"text":"S_y(0 | −5)","label":"S<sub>y</sub>(0 | −5)","label_seite":"rechts"}]'
   xmin=-2 xmax=6 ymin=-7 ymax=5
%}
