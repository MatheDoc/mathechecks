---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/beispiele/15-steckbrief-ganzrationale-funktionen.html
---

a) Gesucht ist eine ganzrationale Funktion $f$ dritten Grades, deren Graph im Punkt $H(0\mid 3)$ einen Hochpunkt und im Punkt $W(1\mid 1)$ einen Wendepunkt hat.

b) Gesucht ist eine ganzrationale Funktion $g$ vierten Grades, deren Graph achsensymmetrisch zur $y$-Achse ist. Der Graph schneidet die $y$-Achse bei $y=2$ und hat im Punkt $T(1\mid 1)$ einen Tiefpunkt.

**a)** Kubische Funktion

- Ansatz und Ableitungen

    $$\begin{aligned}
    f(x) &= ax^3+bx^2+cx+d \\
    f'(x) &= 3ax^2+2bx+c \\
    f^{\prime\prime}(x) &= 6ax+2b
    \end{aligned}$$

- Bedingungen in Gleichungen übersetzen

    $$\begin{aligned}
    f(0)=3 &\Rightarrow d=3 \\
    f'(0)=0 &\Rightarrow c=0 \\
    f(1)=1 &\Rightarrow a+b+c+d=1 \\
    f^{\prime\prime}(1)=0 &\Rightarrow 6a+2b=0
    \end{aligned}$$

- Gleichungssystem lösen

    Mit $c=0$ und $d=3$ bleibt

    $$\begin{aligned}
    a+b &= -2 \\
    3a+b &= 0
    \end{aligned}$$

    Subtrahiert man die erste von der zweiten Gleichung, folgt $2a=2$, also $a=1$ und $b=-3$.

- Ergebnis

    $$f(x)=x^3-3x^2+3$$

    Kontrolle: $f^{\prime\prime}(0)=-6<0$, also liegt bei $H(0\mid 3)$ tatsächlich ein Hochpunkt.

**b)** Achsensymmetrische Funktion vierten Grades

- Ansatz: Der Graph ist achsensymmetrisch zur $y$-Achse, also kommen nur gerade Exponenten vor.

    $$\begin{aligned}
    g(x) &= ax^4+bx^2+c \\
    g'(x) &= 4ax^3+2bx
    \end{aligned}$$

- Drei Koeffizienten, drei Bedingungen

    $$\begin{aligned}
    g(0)=2 &\Rightarrow c=2 \\
    g(1)=1 &\Rightarrow a+b+c=1 \\
    g'(1)=0 &\Rightarrow 4a+2b=0
    \end{aligned}$$

- Gleichungssystem lösen

    Aus der dritten Gleichung folgt $b=-2a$. Eingesetzt in die zweite: $a-2a+2=1$, also $a=1$ und $b=-2$.

- Ergebnis

    $$g(x)=x^4-2x^2+2$$

    Kontrolle: $g^{\prime\prime}(x)=12x^2-4$, $g^{\prime\prime}(1)=8>0$, also liegt bei $T(1\mid 1)$ tatsächlich ein Tiefpunkt. Wegen der Symmetrie hat der Graph einen zweiten Tiefpunkt bei $(-1\mid 1)$.
