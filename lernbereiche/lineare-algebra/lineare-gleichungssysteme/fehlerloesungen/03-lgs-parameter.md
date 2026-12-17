---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/fehlerloesungen/03-lgs-parameter.html
fehlvorstellung: "Beim Auflösen nach einer Unbekannten wird der $t$-Term auf die andere Seite gebracht, ohne sein Vorzeichen zu ändern."
---
## Aufgabe

Das folgende LGS hat unendlich viele Lösungen. Setze $x_3=t$ mit $t\in\mathbb{R}$ und gib die Lösung als Lösungsvektor an.

$$
\begin{align*}
x_1 - x_2 + 2x_3 &= 1 \\
2x_1 - x_2 + 5x_3 &= 4 \\
x_1 + x_2 + 4x_3 &= 5
\end{align*}
$$

## Fehlerhafte Lösung

$$
\left(\begin{array}{ccc|c}
1 & -1 & 2 & 1\\
2 & -1 & 5 & 4\\
1 & 1 & 4 & 5
\end{array}\right)
\xrightarrow[\mathrm{III}-\mathrm{I}]{\mathrm{II}-2\cdot \mathrm{I}}
\left(\begin{array}{ccc|c}
1 & -1 & 2 & 1\\
0 & 1 & 1 & 2\\
0 & 2 & 2 & 4
\end{array}\right)
\xrightarrow{\mathrm{III}-2\cdot \mathrm{II}}
\left(\begin{array}{ccc|c}
1 & -1 & 2 & 1\\
0 & 1 & 1 & 2\\
0 & 0 & 0 & 0
\end{array}\right)
$$

Die dritte Zeile bedeutet $0=0$, also setzen wir $x_3=t$.

$$
\begin{align*}
\mathrm{II}:\quad & x_2+t=2 \Rightarrow x_2=2+t\\
\mathrm{I}:\quad & x_1-(2+t)+2t=1 \Rightarrow x_1=3-t
\end{align*}
$$

$$
\vec x=\begin{pmatrix} 3 \\ 2 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}
$$

## Auflösung

**Fehler:** Beim Auflösen von Zeile $\mathrm{II}$ nach $x_2$ wurde $t$ auf die rechte Seite gebracht, ohne das Vorzeichen zu ändern. Aus $x_2+t=2$ folgt durch Subtrahieren von $t$ aber $x_2=2-t$. Der Parameter $t$ wird wie eine Zahl behandelt: Wechselt ein $t$-Term die Seite, wechselt er sein Vorzeichen. Der Fehler setzt sich in $x_1$ fort.

**Richtig:**

$$
\begin{align*}
\mathrm{II}:\quad & x_2+t=2 \Rightarrow x_2=2-t\\
\mathrm{I}:\quad & x_1-(2-t)+2t=1 \Rightarrow x_1-2+3t=1 \Rightarrow x_1=3-3t
\end{align*}
$$

$$
\vec x=\begin{pmatrix} 3 \\ 2 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} -3 \\ -1 \\ 1 \end{pmatrix}
$$

**Probe:** Mit $t=0$ ergibt die fehlerhafte Lösung $x_1=3$, $x_2=2$, $x_3=0$. Sie erfüllt alle drei Gleichungen: $3-2+0=1$, $\ 6-2+0=4$, $\ 3+2+0=5$. Der Fehler steckt nur in den Vielfachen von $t$, und die fallen bei $t=0$ weg. Mit $t=1$ ergibt sie $x_1=2$, $x_2=3$, $x_3=1$. Die erste Gleichung ist erfüllt, $2-3+2=1$, die zweite nicht, $4-3+5=6\neq 4$, ebenso die dritte, $2+3+4=9\neq 5$. Die Probe deckt den Fehler also nur mit einem Wert $t\neq 0$ auf.
