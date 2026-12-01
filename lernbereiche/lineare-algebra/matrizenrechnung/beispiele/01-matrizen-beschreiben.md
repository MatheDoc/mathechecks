---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/01-matrizen-beschreiben.html
---

a) Gegeben ist die Matrix

$$
B = \begin{pmatrix} 4 & -1 & 0 & 2 \\ 7 & 3 & -5 & 1 \\ 0 & 6 & 8 & -3 \end{pmatrix}.
$$

Gib die Dimension von $B$ sowie die Einträge $b_{23}$ und $b_{32}$ an.

b) Die $2 \times 3$-Matrix $A = (a_{ij})$ ist gegeben durch die Bildungsvorschrift $a_{ij} = 2i - j$. Bestimme $A$.

**a)** Dimension und Einträge ablesen

$B$ hat 3 Zeilen und 4 Spalten, ist also eine $3 \times 4$-Matrix.

Der erste Index nennt die Zeile, der zweite die Spalte:

- $b_{23}$ steht in Zeile 2 und Spalte 3: $b_{23} = -5$.
- $b_{32}$ steht in Zeile 3 und Spalte 2: $b_{32} = 6$.

**b)** Matrix aus der Bildungsvorschrift aufstellen

$A$ hat 2 Zeilen ($i = 1, 2$) und 3 Spalten ($j = 1, 2, 3$). Für jeden Eintrag setzen wir Zeilen- und Spaltennummer in $a_{ij} = 2i - j$ ein:

$$
\begin{align*}
a_{11} &= 2 \cdot 1 - 1 = 1, & a_{12} &= 2 \cdot 1 - 2 = 0, & a_{13} &= 2 \cdot 1 - 3 = -1, \\
a_{21} &= 2 \cdot 2 - 1 = 3, & a_{22} &= 2 \cdot 2 - 2 = 2, & a_{23} &= 2 \cdot 2 - 3 = 1.
\end{align*}
$$

Also:

$$
A = \begin{pmatrix} 1 & 0 & -1 \\ 3 & 2 & 1 \end{pmatrix}
$$
