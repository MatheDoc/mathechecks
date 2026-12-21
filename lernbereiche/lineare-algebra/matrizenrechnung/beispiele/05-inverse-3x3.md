---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/05-inverse-3x3.html
---

Gesucht ist die Inverse der Matrix

$$
A = \begin{pmatrix}
1 & 5 & 8\\
1 & 4 & 7\\
3 & 10 & 18
\end{pmatrix}.
$$

Wir starten mit der erweiterten Matrix $(A\mid E_3)$ und formen diese mit Hilfe der elementaren Zeilenumformungen zu $(E_3\mid A^{-1})$ um:

$$
\left(\begin{array}{ccc|ccc}
1 & 5 & 8 & 1 & 0 & 0\\
1 & 4 & 7 & 0 & 1 & 0\\
3 & 10 & 18 & 0 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
 \\
\mathrm{II} - \mathrm{I} \\
\mathrm{III} - 3 \cdot \mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 5 & 8 & 1 & 0 & 0\\
0 & -1 & -1 & -1 & 1 & 0\\
0 & -5 & -6 & -3 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
 \\
 \\
\mathrm{III} - 5 \cdot \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 5 & 8 & 1 & 0 & 0\\
0 & -1 & -1 & -1 & 1 & 0\\
0 & 0 & -1 & 2 & -5 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + 8 \cdot \mathrm{III} \\
\mathrm{II} - \mathrm{III} \\
\phantom{0}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 5 & 0 & 17 & -40 & 8\\
0 & -1 & 0 & -3 & 6 & -1\\
0 & 0 & -1 & 2 & -5 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + 5 \cdot \mathrm{II} \\
 \\
\phantom{0}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 2 & -10 & 3\\
0 & -1 & 0 & -3 & 6 & -1\\
0 & 0 & -1 & 2 & -5 & 1
\end{array}\right)
\quad
\begin{matrix}
 \\
(-1) \cdot \mathrm{II} \\
(-1) \cdot \mathrm{III}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 2 & -10 & 3\\
0 & 1 & 0 & 3 & -6 & 1\\
0 & 0 & 1 & -2 & 5 & -1
\end{array}\right).
$$

Damit ist

$$
A^{-1} = \begin{pmatrix}
2 & -10 & 3\\
3 & -6 & 1\\
-2 & 5 & -1
\end{pmatrix}.
$$

Zur Kontrolle gilt $A\cdot A^{-1}=E_3$.
