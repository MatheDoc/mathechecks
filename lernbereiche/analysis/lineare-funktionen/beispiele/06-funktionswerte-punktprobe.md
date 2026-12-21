---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/beispiele/06-funktionswerte-punktprobe.html
---

Gegeben ist $f(x) = -0{,}5x + 4$.

**a) Funktionswert:** Berechne $f(6)$.

$$f(6) = -0{,}5 \cdot 6 + 4 = -3 + 4 = 1$$

**b) Stelle zu einem Funktionswert:** Bestimme die Stelle $x$ mit $f(x) = 7$.

$$
\begin{align*}
-0{,}5x + 4 &= 7 \quad | -4 \\
-0{,}5x &= 3 \quad | \div (-0{,}5) \\
x &= -6
\end{align*}
$$

**c) Punktprobe:** Gib an, wie der Punkt $P(2 \mid 5)$ zum Graphen von $f$ liegt.

Funktionswert an der Stelle $x = 2$:

$$f(2) = -0{,}5 \cdot 2 + 4 = 3$$

Vergleich mit der $y$-Koordinate des Punktes:

$$y_P = 5 > 3 = f(2)$$

Der Punkt $P$ liegt **oberhalb** des Graphen.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.5*x+4"}]'
   punkte='[{"x":6,"y":1,"text":"(6 | 1)","label":"(6 | 1)","label_seite":"oben"},{"x":-6,"y":7,"text":"(−6 | 7)","label":"(−6 | 7)","label_seite":"oben"},{"x":2,"y":5,"text":"P(2 | 5)","label":"P(2 | 5)","label_seite":"oben"}]'
   xmin=-8 xmax=8 ymin=-1 ymax=9
%}
