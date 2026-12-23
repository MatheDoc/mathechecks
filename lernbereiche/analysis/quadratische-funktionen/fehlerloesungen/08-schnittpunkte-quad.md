---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/08-schnittpunkte-quad.html
fehlvorstellung: "Beim Umstellen von f(x) = g(x) auf null wechselt nur der erste Summand der rechten Seite das Vorzeichen, der zweite wird unverändert übernommen."
---
## Aufgabe

Bestimme die Schnittpunkte der Graphen von $f(x)=x^2-4x-1$ und $g(x)=2x-6$.

## Fehlerhafte Lösung

- Gleichsetzen und auf eine Seite bringen

    $$\begin{aligned}
    x^2-4x-1 &= 2x-6 \\
    x^2-4x-1-2x-6 &= 0 \\
    x^2-6x-7 &= 0
    \end{aligned}$$

- pq-Formel mit $p=-6$, $q=-7$

    $$x_{1,2}=3\pm\sqrt{9+7}=3\pm 4$$

    $$x_1=-1, \qquad x_2=7$$

- $y$-Koordinaten mit der Geraden: $g(-1)=-8$ und $g(7)=8$

- Ergebnis: $S_1(-1 \mid -8)$ und $S_2(7 \mid 8)$

## Auflösung

**Fehler:** Von der rechten Seite wechselt nur $2x$ das Vorzeichen, die $-6$ wird unverändert übernommen. Abgezogen werden muss aber der ganze Term $2x-6$, also $-(2x-6)=-2x+6$.

**Richtig:**

$$\begin{aligned}
x^2-4x-1-2x+6 &= 0 \\
x^2-6x+5 &= 0
\end{aligned}$$

Mit $p=-6$ und $q=5$:

$$x_{1,2}=3\pm\sqrt{9-5}=3\pm 2$$

$x_1=1$ und $x_2=5$. Mit $g(1)=-4$ und $g(5)=4$ sind die Schnittpunkte $S_1(1 \mid -4)$ und $S_2(5 \mid 4)$.

**Zusatz:** Beide Punkte wurden mit $g$ berechnet und liegen deshalb sicher auf der Geraden. Ob sie auch auf der Parabel liegen, zeigt erst $f$: $f(7)=7^2-4\cdot 7-1=20$, nicht $8$. $S_2$ ist also kein Schnittpunkt.
