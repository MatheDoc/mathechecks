---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/beispiele/08-schnittpunkte-quad.html
---

Bestimme die Schnittpunkte der Parabel $f(x)=0{,}5x^2-x-2$ mit der Geraden $g(x)=x+4$.

- Gleichsetzen und auf eine Seite bringen

    $$\begin{align*}
    0{,}5x^2-x-2 &= x+4 \\
    0{,}5x^2-2x-6 &= 0 \\
    x^2-4x-12 &= 0
    \end{align*}$$

- pq-Formel mit $p=-4$, $q=-12$

    $$x_{1,2}=2\pm\sqrt{4+12}=2\pm 4$$

    $$x_1=-2, \qquad x_2=6$$

- $y$-Koordinaten mit der Geraden

    $$g(-2)=2, \qquad g(6)=10$$

- Ergebnis

    $$S_1(-2 \mid 2), \qquad S_2(6 \mid 10)$$

    Probe mit der Parabel: $f(6)=18-6-2=10$

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2-x-2"},{"name":"g(x)", "term":"x+4"}]'
   punkte='[{"x":-2,"y":2,"text":"S₁(−2 | 2)","label":"S₁","label_seite":"unten"},{"x":6,"y":10,"text":"S₂(6 | 10)","label":"S₂","label_seite":"rechts_unten"}]'
   xmin=-4 xmax=8 ymin=-4 ymax=14
%}
