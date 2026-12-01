---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/03-matrizenmultiplikation.html
---

Gegeben sind die Matrizen und der Vektor

$$
A = \begin{pmatrix} 2 & -1 & 3 \\ 0 & 4 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & 5 \\ -2 & 0 \\ 3 & 1 \end{pmatrix}, \quad
\vec{v} = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}.
$$

a) Prüfe, ob die Produkte $A \cdot \vec{v}$ und $\vec{v} \cdot A$ definiert sind, und berechne das definierte Produkt.

b) Berechne $A \cdot B$ und $(A \cdot B)^2$.

**a)** Dimensionen vergleichen

$A$ ist eine $2 \times 3$-Matrix, $\vec{v}$ eine $3 \times 1$-Matrix.

- $A \cdot \vec{v}$: $(2 \times \underline{3}) \cdot (\underline{3} \times 1)$, die inneren Zahlen stimmen überein. Das Produkt ist definiert und hat die Dimension $2 \times 1$.
- $\vec{v} \cdot A$: $(3 \times \underline{1}) \cdot (\underline{2} \times 3)$, die inneren Zahlen sind verschieden. Das Produkt ist nicht definiert.

Jede Zeile von $A$ wird mit dem Spaltenvektor $\vec{v}$ multipliziert:

$$
A \cdot \vec{v} = \begin{pmatrix} 2 \cdot 1 + (-1) \cdot 0 + 3 \cdot 2 \\ 0 \cdot 1 + 4 \cdot 0 + 1 \cdot 2 \end{pmatrix} = \begin{pmatrix} 8 \\ 2 \end{pmatrix}
$$

**b)** Produkt $A \cdot B$

$(2 \times 3) \cdot (3 \times 2)$: Das Produkt ist definiert und hat die Dimension $2 \times 2$. Den Eintrag $c_{ij}$ liefert die $i$-te Zeile von $A$ mal die $j$-te Spalte von $B$:

$$
\begin{align*}
c_{11} &= 2 \cdot 1 + (-1) \cdot (-2) + 3 \cdot 3 = 2 + 2 + 9 = 13 \\
c_{12} &= 2 \cdot 5 + (-1) \cdot 0 + 3 \cdot 1 = 10 + 0 + 3 = 13 \\
c_{21} &= 0 \cdot 1 + 4 \cdot (-2) + 1 \cdot 3 = 0 - 8 + 3 = -5 \\
c_{22} &= 0 \cdot 5 + 4 \cdot 0 + 1 \cdot 1 = 0 + 0 + 1 = 1
\end{align*}
$$

$$
A \cdot B = \begin{pmatrix} 13 & 13 \\ -5 & 1 \end{pmatrix}
$$

**Potenz** $(A \cdot B)^2$

$A \cdot B$ ist quadratisch, also ist $(A \cdot B)^2 = (A \cdot B) \cdot (A \cdot B)$ definiert:

$$
\begin{align*}
(A \cdot B)^2 &= \begin{pmatrix} 13 & 13 \\ -5 & 1 \end{pmatrix} \cdot \begin{pmatrix} 13 & 13 \\ -5 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 13 \cdot 13 + 13 \cdot (-5) & 13 \cdot 13 + 13 \cdot 1 \\ (-5) \cdot 13 + 1 \cdot (-5) & (-5) \cdot 13 + 1 \cdot 1 \end{pmatrix} \\
&= \begin{pmatrix} 104 & 182 \\ -70 & -64 \end{pmatrix}
\end{align*}
$$
