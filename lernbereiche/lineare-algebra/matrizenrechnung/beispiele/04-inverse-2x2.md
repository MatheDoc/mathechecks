---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/04-inverse-2x2.html
---

Gesucht ist die Inverse der Matrix

$$
A = \begin{pmatrix}1 & 2 \\ 2 & 3\end{pmatrix}.
$$

Wir starten mit der erweiterten Matrix $(A\mid E_2)$ und formen diese mit Hilfe der elementaren Zeilenumformungen zu $(E_2\mid A^{-1})$ um:

$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
2 & 3 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II}-2\cdot\mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
0 & -1 & -2 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
(-1)\cdot\mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
0 & 1 & 2 & -1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I}-2\cdot\mathrm{II}\\
\\
\end{matrix}
$$

$$
\left(\begin{array}{cc|cc}
1 & 0 & -3 & 2 \\
0 & 1 & 2 & -1
\end{array}\right)
$$

Damit ist

$$
A^{-1} = \begin{pmatrix}-3 & 2 \\ 2 & -1\end{pmatrix}.
$$

Zur Kontrolle berechnen wir:

$$
A \cdot A^{-1} =
\begin{pmatrix}1 & 2 \\ 2 & 3\end{pmatrix}
\cdot
\begin{pmatrix}-3 & 2 \\ 2 & -1\end{pmatrix}
=
\begin{pmatrix}1 & 0 \\ 0 & 1\end{pmatrix}
= E_2.
$$
