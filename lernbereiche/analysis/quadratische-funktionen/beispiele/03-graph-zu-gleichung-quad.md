---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/beispiele/03-graph-zu-gleichung-quad.html
---

Gegeben ist der Graph einer quadratischen Funktion $f$. Bestimme die Gleichung in Scheitelpunktform und in faktorisierter Form.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*(x-1)^2-2"}]'
   punkte='[{"x":1,"y":-2,"text":"S(1 | −2)"},{"x":-1,"y":0,"text":"(−1 | 0)"},{"x":3,"y":0,"text":"(3 | 0)"}]'
   xmin=-3 xmax=5 ymin=-3 ymax=4 xdtick=1 ydtick=1
%}

- Scheitelpunkt ablesen und ansetzen

    Der tiefste Punkt ist $S(1 \mid -2)$:

    $$f(x)=a(x-1)^2-2$$

- Öffnungsfaktor bestimmen

    Eine Einheit rechts vom Scheitelpunkt liegt kein Gitterpunkt. Gut ablesbar ist die Nullstelle $(3 \mid 0)$, zwei Einheiten rechts vom Scheitelpunkt. Einsetzen:

    $$\begin{align*}
    a\cdot(3-1)^2-2 &= 0 \\
    4a &= 2 \\
    a &= 0{,}5
    \end{align*}$$

    Die Parabel ist breiter als die Normalparabel, das passt zu $\lvert a\rvert< 1$.

- Scheitelpunktform

    $$f(x)=0{,}5(x-1)^2-2$$

- Faktorisierte Form

    Die Nullstellen sind $x_1=-1$ und $x_2=3$. Der Öffnungsfaktor ist derselbe:

    $$f(x)=0{,}5(x+1)(x-3)$$

- Probe

    $(-1 \mid 0)$ in die Scheitelpunktform und $(1 \mid -2)$ in die faktorisierte Form einsetzen:

    $$\begin{align*}
    0{,}5\cdot(-1-1)^2-2 &= 0{,}5\cdot 4-2 = 0 \\
    0{,}5\cdot(1+1)\cdot(1-3) &= 0{,}5\cdot 2\cdot(-2) = -2
    \end{align*}$$
