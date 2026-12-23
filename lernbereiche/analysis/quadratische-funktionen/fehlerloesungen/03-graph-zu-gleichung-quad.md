---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/03-graph-zu-gleichung-quad.html
fehlvorstellung: "Vom Öffnungsfaktor wird nur das Vorzeichen beachtet: Eine nach unten geöffnete Parabel bekommt ohne Kontrolle a = −1."
---
## Aufgabe

Bestimme aus dem Graphen von $f$ die Scheitelpunktform und die faktorisierte Form.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.25*(x-1)^2+4", "beschriftung_x":4, "beschriftung_seite":"rechts"}]'
   xmin=-5 xmax=6 ymin=-4 ymax=6 xdtick=1 ydtick=1
%}

## Fehlerhafte Lösung

- Scheitelpunkt und Nullstellen ablesen

    Der höchste Punkt ist $S(1 \mid 4)$. Die Nullstellen sind $x_1=-3$ und $x_2=5$.

- Öffnungsfaktor bestimmen

    Die Parabel ist nach unten geöffnet, also ist $a=-1$.

- Gleichungen aufstellen

    Scheitelpunktform $f(x)=-(x-1)^2+4$, faktorisierte Form $f(x)=-(x+3)(x-5)$

## Auflösung

**Fehler:** Aus der Öffnung nach unten folgt nur, dass $a$ negativ ist, nicht $a=-1$. Den Wert von $a$ zeigt erst ein weiterer Punkt der Parabel.

**Richtig:** Ansatz $f(x)=a(x-1)^2+4$. Der Gitterpunkt $(3 \mid 3)$ liegt auf dem Graphen. Einsetzen:

$$\begin{aligned}
a\cdot(3-1)^2+4 &= 3 \\
4a &= -1 \\
a &= -0{,}25
\end{aligned}$$

Scheitelpunktform: $f(x)=-0{,}25(x-1)^2+4$

Faktorisierte Form: $f(x)=-0{,}25(x+3)(x-5)$

**Zusatz:** Die Scheitelpunktform ergibt $f(1)=4$, die faktorisierte Form $f(1)=-(1+3)\cdot(1-5)=16$. Beide Gleichungen müssten zu derselben Funktion gehören und denselben Wert liefern. Der Öffnungsfaktor $a=-1$ kann also nicht stimmen. Mit $a=-0{,}25$ ergeben beide Formen den Wert $4$.
