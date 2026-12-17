---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/fehlerloesungen/05-lgs-parameterabhaengig.html
fehlvorstellung: "Durch einen Term mit Parameter wird geteilt, ohne den Fall „Term $=0$“ getrennt zu untersuchen."
---
## Aufgabe

Gegeben ist das LGS mit dem Parameter $r\in\mathbb{R}$:

$$
\begin{align*}
x_1 + 2x_2 - x_3 &= 1 \\
x_1 + 3x_2 + x_3 &= 4 \\
2x_1 + 5x_2 + (r-3)\,x_3 &= r+2
\end{align*}
$$

Untersuche, für welche Werte von $r$ das LGS keine, genau eine oder unendlich viele Lösungen hat.

## Fehlerhafte Lösung

$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 1\\
1 & 3 & 1 & 4\\
2 & 5 & r-3 & r+2
\end{array}\right)
\xrightarrow[\mathrm{III}-2\cdot \mathrm{I}]{\mathrm{II}-\mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 1\\
0 & 1 & 2 & 3\\
0 & 1 & r-1 & r
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 1\\
0 & 1 & 2 & 3\\
0 & 0 & r-3 & r-3
\end{array}\right)
$$

Die letzte Zeile lautet $(r-3)\cdot x_3=r-3$. Wir teilen durch $r-3$ und erhalten $x_3=1$. Aus Zeile $\mathrm{II}$ folgt $x_2+2=3$, also $x_2=1$, aus Zeile $\mathrm{I}$ folgt $x_1+2-1=1$, also $x_1=0$.

Das LGS hat für jeden Wert von $r$ genau eine Lösung: $x_1=0$, $x_2=1$, $x_3=1$.

## Auflösung

**Fehler:** Es wurde durch $r-3$ geteilt, ohne den Fall $r-3=0$ zu untersuchen. Für $r=3$ ist das eine Division durch 0. Ein Term mit Parameter kann für bestimmte Werte null werden; bevor man durch ihn teilt, wird dieser Fall getrennt betrachtet.

**Richtig:** Die Stufenform stimmt, die letzte Zeile ist $a\cdot x_3=b$ mit $a=r-3$ und $b=r-3$.

- $r=3$: Die letzte Zeile wird zu $0\cdot x_3=0$, also $0=0$. Sie ist für jedes $x_3$ erfüllt, das LGS hat **unendlich viele Lösungen**.
- $r\neq 3$: Dann ist $r-3\neq 0$, und es folgt $x_3=1$, $x_2=1$, $x_1=0$. Das LGS hat **genau eine Lösung**.

Für keinen Wert von $r$ hat das LGS keine Lösung.

**Kontrolle:** Für $r=3$ lautet die dritte Gleichung $2x_1+5x_2=5$. Das ist genau die Summe der ersten beiden Gleichungen: $(x_1+2x_2-x_3)+(x_1+3x_2+x_3)=2x_1+5x_2$ und $1+4=5$. Die dritte Gleichung bringt dann keine neue Bedingung, und für drei Unbekannte bleiben nur zwei Gleichungen. Eine einzige Lösung kann es für $r=3$ also nicht geben.
