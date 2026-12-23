---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/beispiele/02-zuordnung-graphen-quad.html
---

Ordne den Graphen a, b und c die passenden Gleichungen zu.

$$f_1(x)=0{,}5(x-2)^2-3 \qquad f_2(x)=-2x^2-4x+1 \qquad f_3(x)=(x+3)(x+1)$$

{% include graph.html
   funktionen='[{"name":"a", "term":"-2*x^2-4*x+1"},{"name":"b", "term":"(x+3)*(x+1)"},{"name":"c", "term":"0.5*(x-2)^2-3"}]'
   xmin=-6 xmax=6 ymin=-5 ymax=6 xdtick=1 ydtick=1
%}

- Öffnung

    Nur $f_2$ hat einen negativen Öffnungsfaktor ($a=-2$). Nach unten geöffnet ist Graph a, also gehört **$f_2$ zu Graph a**. Zur Kontrolle: $f_2(0)=1$, und Graph a schneidet die $y$-Achse bei $1$.

- Scheitelpunktform $f_1$

    $f_1$ hat den Scheitelpunkt $S(2 \mid -3)$ und $a=0{,}5$, ist also breiter als die Normalparabel. Graph c hat seinen tiefsten Punkt bei $(2 \mid -3)$: **$f_1$ gehört zu Graph c**.

- Faktorisierte Form $f_3$

    $f_3$ hat die Nullstellen $-3$ und $-1$. Graph b schneidet die $x$-Achse genau dort: **$f_3$ gehört zu Graph b**.
