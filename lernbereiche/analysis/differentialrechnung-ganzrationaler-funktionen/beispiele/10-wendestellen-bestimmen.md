---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/10-wendestellen-bestimmen.html
---

Bestimme den Wendepunkt des Graphen der Funktion $f(x)=x^3-3x^2+2$.

- Notwendige Bedingung prüfen

    $$\begin{aligned}
    f'(x) &= 3x^2-6x \\
    f^{\prime\prime}(x) &= 6x-6 \\
    6x-6 &= 0 \\
    x &= 1
    \end{aligned}$$

    Also ist $x=1$ der einzige Kandidat für eine Wendestelle.

- Hinreichende Bedingung prüfen

    $$f^{\prime\prime\prime}(x)=6, \quad\text{also}\quad f^{\prime\prime\prime}(1)=6>0$$

    Damit liegt bei $x=1$ tatsächlich eine Wendestelle vor. Wegen $f^{\prime\prime\prime}(1)>0$ ist die Steigung dort minimal.

- Zugehörigen $y$-Wert berechnen

    $$f(1)=1^3-3\cdot 1^2+2=1-3+2=0$$

- Ergebnis

    Der Wendepunkt mit minimaler Steigung ist $W(1\mid 0)$.
