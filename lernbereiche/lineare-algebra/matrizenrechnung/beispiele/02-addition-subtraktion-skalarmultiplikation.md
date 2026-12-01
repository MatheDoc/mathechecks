---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/01-addition-subtraktion-skalarmultiplikation.html
---

Die $2 \times 3$-Matrix $A = (a_{ij})$ ist gegeben durch die Bildungsvorschrift $a_{ij} = 2i - j$. Außerdem ist

$$
B = \begin{pmatrix} 1 & -2 & 0 \\ 4 & 1 & -3 \end{pmatrix}.
$$

Bestimme $A$ und berechne $2 \cdot A - B$.

**Schritt 1:** Matrix $A$ aufstellen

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

**Schritt 2:** Matrix mit der Zahl $2$ multiplizieren

Jeder Eintrag von $A$ wird mit $2$ multipliziert:

$$
2 \cdot A = \begin{pmatrix} 2 \cdot 1 & 2 \cdot 0 & 2 \cdot (-1) \\ 2 \cdot 3 & 2 \cdot 2 & 2 \cdot 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 & -2 \\ 6 & 4 & 2 \end{pmatrix}
$$

**Schritt 3:** $B$ subtrahieren

$2 \cdot A$ und $B$ sind beide $2 \times 3$-Matrizen, also ist die Subtraktion definiert. Wir subtrahieren eintragsweise:

$$
2 \cdot A - B = \begin{pmatrix} 2 - 1 & 0 - (-2) & -2 - 0 \\ 6 - 4 & 4 - 1 & 2 - (-3) \end{pmatrix} = \begin{pmatrix} 1 & 2 & -2 \\ 2 & 3 & 5 \end{pmatrix}
$$
