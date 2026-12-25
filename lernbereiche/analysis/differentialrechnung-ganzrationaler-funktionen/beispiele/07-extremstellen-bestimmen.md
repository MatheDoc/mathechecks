---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/07-extremstellen-bestimmen.html
---

Bestimme den Hochpunkt und den Tiefpunkt des Graphen der Funktion $f(x)=x^3-3x+1$.

- Notwendige Bedingung prüfen

    $$\begin{aligned}
    f'(x) &= 3x^2-3 \\
    3x^2-3 &= 0 \\
    x^2 &= 1 \\
    x &= -1 \text{ oder } x=1
    \end{aligned}$$

    Das sind die Kandidaten für Extremstellen.

- Hinreichende Bedingung prüfen

    $$f^{\prime\prime}(x)=6x$$

    $$\begin{aligned}
    f^{\prime\prime}(-1) &= -6<0 \quad\Rightarrow\quad \text{Hochpunkt} \\
    f^{\prime\prime}(1) &= 6>0 \quad\Rightarrow\quad \text{Tiefpunkt}
    \end{aligned}$$

- Zugehörige $y$-Werte berechnen

    $$\begin{aligned}
    f(-1) &= (-1)^3-3\cdot(-1)+1 = -1+3+1 = 3 \\
    f(1) &= 1^3-3\cdot 1+1 = 1-3+1 = -1
    \end{aligned}$$

- Ergebnis

    $$H(-1\mid 3), \qquad T(1\mid -1)$$
