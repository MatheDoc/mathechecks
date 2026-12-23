---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/04-wertetabelle-gleichung-quad.html
fehlvorstellung: "Das Minus vor dem Quadrat wird mitquadriert: −(−2)² wird als +4 berechnet, weil „Minus mal Minus“ Plus ergibt."
---
## Aufgabe

Vervollständige die Wertetabelle von $f(x)=-x^2+2x+3$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | | | | | | | |

## Fehlerhafte Lösung

- Einsetzen

    $$\begin{aligned}
    f(-2) &= -(-2)^2+2\cdot(-2)+3 = 4-4+3 = 3 \\
    f(-1) &= -(-1)^2+2\cdot(-1)+3 = 1-2+3 = 2 \\
    f(0) &= 3 \\
    f(1) &= -1^2+2\cdot 1+3 = -1+2+3 = 4 \\
    f(2) &= -2^2+2\cdot 2+3 = -4+4+3 = 3 \\
    f(3) &= -3^2+2\cdot 3+3 = -9+6+3 = 0 \\
    f(4) &= -4^2+2\cdot 4+3 = -16+8+3 = -5
    \end{aligned}$$

- Tabelle

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $3$ | $2$ | $3$ | $4$ | $3$ | $0$ | $-5$ |

## Auflösung

**Fehler:** Bei den negativen $x$-Werten wurde das Minus vor dem Quadrat mit dem Minus in der Klammer verrechnet („Minus mal Minus ergibt Plus“). Quadriert wird aber nur die Zahl in der Klammer: $(-2)^2=4$. Das Minus davor bleibt stehen, also ist $-(-2)^2=-4$.

**Richtig:**

$$\begin{aligned}
f(-2) &= -(-2)^2+2\cdot(-2)+3 = -4-4+3 = -5 \\
f(-1) &= -(-1)^2+2\cdot(-1)+3 = -1-2+3 = 0
\end{aligned}$$

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $-5$ | $0$ | $3$ | $4$ | $3$ | $0$ | $-5$ |

**Zusatz:** Die Tabelle ist nicht symmetrisch. $f(0)=f(2)=3$ legt den Scheitelpunkt auf $x=1$ fest. Dann müssten auch $f(-1)$ und $f(3)$ gleich sein, ebenso $f(-2)$ und $f(4)$. In der Tabelle stehen dort aber $2$ und $0$ sowie $3$ und $-5$.
