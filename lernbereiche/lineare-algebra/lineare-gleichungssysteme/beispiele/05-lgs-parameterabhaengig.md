---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/beispiele/05-lgs-parameterabhaengig.html
---
Gegeben ist das LGS mit dem Parameter $r \in \mathbb{R}$:

$$
\begin{align*}
x_1 + 2x_2 + x_3 &= 3 \\
2x_1 + 5x_2 + 3x_3 &= 7 \\
x_1 + 3x_2 + r\,x_3 &= 6
\end{align*}
$$

Untersuche, für welche Werte von $r$ das LGS keine, genau eine oder unendlich viele Lösungen besitzt.

**Lösung:**

Wir wenden den Gauß-Algorithmus an und führen $r$ wie eine Zahl mit:

$$
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 3 \\
2 & 5 & 3 & 7 \\
1 & 3 & r & 6
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II} - 2 \cdot \mathrm{I} \\
\mathrm{III} - \mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 3 \\
0 & 1 & 1 & 1 \\
0 & 1 & r-1 & 3
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\mathrm{III} - \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 3 \\
0 & 1 & 1 & 1 \\
0 & 0 & r-2 & 2
\end{array}\right)
$$

Die letzte Zeile lautet $(r-2)\cdot x_3 = 2$. Wir unterscheiden zwei Fälle:

- **$r = 2$:** Die Zeile wird zu $0 \cdot x_3 = 2$, also $0 = 2$. Das ist eine falsche Aussage, das LGS hat **keine Lösung**.
- **$r \neq 2$:** Wir dürfen durch $r - 2$ teilen und erhalten $x_3 = \frac{2}{r-2}$. Durch Rückwärtseinsetzen ergeben sich auch $x_2$ und $x_1$ eindeutig, das LGS hat **genau eine Lösung**. Für $r = 4$ ist zum Beispiel $x_3 = 1$, $x_2 = 0$ und $x_1 = 2$.

Unendlich viele Lösungen gibt es für keinen Wert von $r$, denn rechts steht in der letzten Zeile stets $2 \neq 0$.

**Variante:** Lautet die dritte Gleichung $x_1 + 3x_2 + r\,x_3 = r + 2$, ergibt dieselbe Rechnung die letzte Zeile $(r-2)\cdot x_3 = r - 2$.

- **$r = 2$:** $0 \cdot x_3 = 0$ ist für jedes $x_3$ erfüllt, das LGS hat **unendlich viele Lösungen**. Mit $x_3 = t$ folgt $x_2 = 1 - t$ und $x_1 = 1 + t$.
- **$r \neq 2$:** $x_3 = 1$, $x_2 = 0$ und $x_1 = 2$, also **genau eine Lösung**.
