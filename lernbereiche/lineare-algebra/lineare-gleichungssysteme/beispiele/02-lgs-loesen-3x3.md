---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/beispiele/02-lgs-loesen-3x3.html
---
Gesucht ist die Lösung des LGS

$$
\begin{align*}
x_1 + x_2 + x_3 &= 3 \\
4x_1 + 2x_2 + x_3 &= 14 \\
16x_1 - 4x_2 + x_3 &= 8
\end{align*}
$$


In Matrixform erhalten wir:

$$
\left(\begin{array}{ccc|c}
1 & 1   & 1 & 3\\
4 & 2   & 1 & 14\\
16 & -4 & 1 & 8
\end{array}\right)
$$

Wir formen diese Matrix mit Hilfe des Gauß-Algorithmus in eine obere Dreiecksform um:

$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 3\\
4 & 2 & 1 & 14\\
16 & -4 & 1 & 8
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II}-4\cdot \mathrm{I}\\
\mathrm{III}-16\cdot \mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 3\\
0 & -2 & -3 & 2\\
0 & -20 & -15 & -40
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\mathrm{III}-10\cdot \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 3\\
0 & -2 & -3 & 2\\
0 & 0 & 15 & -60
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\quad\quad\quad\quad\quad
\end{matrix}
$$


Nun verwenden wir wieder die ausführliche Schreibweise, um angefangen von der letzten Gleichung alle Unbekannten nacheinander zu bestimmen.

$$
\begin{alignat*}{3}
\mathrm{I}:\quad   & x_1+x_2+x_3 & = & 3\\
\mathrm{II}:\quad  & -2x_2-3x_3  & = & 2\\
\mathrm{III}:\quad & 15x_3       & = & -60\\
\end{alignat*}
$$

Auflösen nach den Unbekannten:

$$
\begin{alignat*}{2}
\mathrm{III}:\quad & 15x_3=-60 \Rightarrow x_3=-4\\
\mathrm{II}:\quad  & -2x_2-3\cdot (-4)=2 \Rightarrow -2x_2=-10 \Rightarrow x_2=5\\
\mathrm{I}:\quad   & x_1+5-4=3 \Rightarrow x_1=2\\
\end{alignat*}
$$

