---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/04-tangentengleichung.html
---

Gegeben ist die Funktion $f$ mit $f(x)=x(x^2-1)$.

a) Bestimme die Gleichung der Tangente an den Graphen von $f$ an der Stelle $x=2$.

b) Bestimme die Gleichung der Normale an den Graphen von $f$ an der Stelle $x=0$.

c) Zeige, dass die Gerade $g(x)=2x-2$ die Tangente an den Graphen von $f$ an der Stelle $x=1$ ist.

{% include graph.html
   funktionen='[{"name":"f", "term":"x^3-x", "color":"#4363d8", "beschriftung_x":-1.7, "beschriftung_seite":"links"},{"name":"t", "term":"11*x-16", "color":"#e6194b", "beschriftung_x":1.3, "beschriftung_seite":"rechts_unten"},{"name":"n", "term":"x", "color":"#3cb44b", "beschriftung_x":-2.6, "beschriftung_seite":"oben"},{"name":"g", "term":"2*x-2", "color":"#f58231", "beschriftung_x":-1, "beschriftung_seite":"rechts_unten"}]'
   xmin=-3 xmax=3 ymin=-6 ymax=8
%}

- Ableitung bilden

    $$f(x)=x^3-x, \qquad f'(x)=3x^2-1$$

**a)** Tangente an der Stelle $x=2$

- Berührpunkt und Steigung

    $$\begin{aligned}
    f(2) &= 2^3-2 = 6 \\
    m &= f'(2) = 3\cdot 2^2-1 = 11
    \end{aligned}$$

- $m$ und $P(2\mid 6)$ in $y=mx+b$ einsetzen

    $$\begin{aligned}
    6 &= 11\cdot 2+b \\
    b &= -16
    \end{aligned}$$

- Ergebnis

    $$t(x)=11x-16$$

**b)** Normale an der Stelle $x=0$

- Berührpunkt und Tangentensteigung

    $$f(0)=0, \qquad f'(0)=-1$$

- Die Normale steht senkrecht auf der Tangente. Im Bild ist der rechte Winkel verzerrt, weil die Achsen verschieden skaliert sind. Die Steigung der Normale ist

    $$m_n=-\frac{1}{f'(0)}=-\frac{1}{-1}=1$$

- $m_n$ und $P(0\mid 0)$ in $y=mx+b$ einsetzen: $0=1\cdot 0+b$, also $b=0$.

- Ergebnis

    $$n(x)=x$$

**c)** Tangente an der Stelle $x=1$

- Eine Gerade ist Tangente, wenn sie durch den Punkt des Graphen geht und dieselbe Steigung hat.

    $$\begin{aligned}
    f(1) &= 1^3-1 = 0, & g(1) &= 2\cdot 1-2 = 0 \\
    f'(1) &= 3\cdot 1^2-1 = 2
    \end{aligned}$$

- Auch $g$ hat die Steigung $2$. Beide Bedingungen sind erfüllt, also ist $g$ die Tangente an den Graphen von $f$ an der Stelle $x=1$.
