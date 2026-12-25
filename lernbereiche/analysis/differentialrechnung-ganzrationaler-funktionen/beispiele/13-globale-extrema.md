---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/13-globale-extrema.html
---

Bestimme die globalen Extremwerte der Funktion $f(x)=-x^2+2x+3$ auf dem Intervall $D=[-2;\infty)$.

- Innere Kandidaten über $f'(x)=0$ bestimmen

    $$\begin{aligned}
    f'(x) &= -2x+2 \\
    -2x+2 &= 0 \\
    x &= 1
    \end{aligned}$$

- Funktionswerte am Rand und beim inneren Kandidaten berechnen

    $$\begin{aligned}
    f(-2) &= -(-2)^2+2\cdot(-2)+3 = -4-4+3 = -5 \\
    f(1) &= -1^2+2\cdot 1+3 = -1+2+3 = 4
    \end{aligned}$$

- Verhalten am unendlichen Rand prüfen

    Für $x\to\infty$ dominiert der Term $-x^2$. Deshalb gilt

    $$f(x)\to -\infty.$$

    Das bedeutet: Die Funktionswerte fallen unter jede Grenze. Es gibt also keinen kleinsten Funktionswert.

- Ergebnis

    Das **globale Maximum** ist $4$ an der Stelle $x=1$.

    Ein **globales Minimum** gibt es auf $D=[-2;\infty)$ nicht.
