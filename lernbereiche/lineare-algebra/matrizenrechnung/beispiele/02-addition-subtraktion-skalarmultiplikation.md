---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/02-addition-subtraktion-skalarmultiplikation.html
---

Gegeben sind die Matrizen

$$
A = \begin{pmatrix} 1 & 0 & -1 \\ 3 & 2 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & -2 & 0 \\ 4 & 1 & -3 \end{pmatrix}.
$$

Berechne $2 \cdot A - B$.

**Schritt 1:** Dimensionen prüfen

$A$ und $B$ sind beide $2 \times 3$-Matrizen. Die Subtraktion ist also definiert, und das Ergebnis ist wieder eine $2 \times 3$-Matrix.

**Schritt 2:** Matrix mit der Zahl $2$ multiplizieren

Jeder Eintrag von $A$ wird mit $2$ multipliziert:

$$
2 \cdot A = \begin{pmatrix} 2 \cdot 1 & 2 \cdot 0 & 2 \cdot (-1) \\ 2 \cdot 3 & 2 \cdot 2 & 2 \cdot 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 & -2 \\ 6 & 4 & 2 \end{pmatrix}
$$

**Schritt 3:** $B$ subtrahieren

Wir subtrahieren eintragsweise:

$$
2 \cdot A - B = \begin{pmatrix} 2 - 1 & 0 - (-2) & -2 - 0 \\ 6 - 4 & 4 - 1 & 2 - (-3) \end{pmatrix} = \begin{pmatrix} 1 & 2 & -2 \\ 2 & 3 & 5 \end{pmatrix}
$$
