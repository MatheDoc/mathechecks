---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/beispiele/01-lgs-loesen-2x2.html
---
Gesucht ist die Lösung des LGS

$$
\begin{align*}
\mathrm{I}:\quad x + 2y &= 21 \\
\mathrm{II}:\quad 4x - 2y &= -6
\end{align*}
$$

- Gleichsetzungsverfahren:

    Erste Gleichung nach $x$ aufgelöst: $x = 21 - 2y$

    Zweite Gleichung nach $x$ aufgelöst: $x = -1{,}5 + 0{,}5y$

    Gleichsetzen der beiden Ausdrücke für $x$:

    $$
    \begin{align*}
    21 - 2y &= -1{,}5 + 0{,}5y\quad -21-0{,}5y\\
    -2{,}5y &= -22{,}5\quad :(-2{,}5)\\
    y &= 9
    \end{align*}
    $$

    Weiter gilt $ x = 21 - 2\cdot 9 = 3 $.

- Einsetzungsverfahren:

    Erste Gleichung nach $x$ aufgelöst: $x = 21 - 2y$

    Einsetzen in die zweite Gleichung:

    $$
    \begin{align*}
    4(21 - 2y) - 2y &= -6\\
    84 - 10y &= -6\quad -84\\
    -10y &= -90\quad :(-10)\\
    y &= 9
    \end{align*}
    $$

    Weiter gilt $ x = 21 - 2\cdot 9 = 3 $.

- Additionsverfahren:

    Damit $x$ herausfällt, wird $\mathrm{I}$ mit $4$ multipliziert und $\mathrm{II}$ davon subtrahiert:

    $$
    \begin{align*}
    4\cdot\mathrm{I}:\quad 4x + 8y &= 84\\
    4\cdot\mathrm{I}-\mathrm{II}:\quad 8y-(-2y) &= 84-(-6)\\
    10y &= 90\quad :10\\
    y &= 9
    \end{align*}
    $$

    Weiter gilt $ x = 21 - 2\cdot 9 = 3 $.

Alle drei Verfahren liefern die Lösung $x=3$, $y=9$.
