---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/beispiele/05-matrizengleichungen.html
---

Löse die Matrizengleichung $A \cdot X + B = C$ nach $X$ mit

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 5 \end{pmatrix}, \quad
B = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}, \quad
C = \begin{pmatrix} 6 & 5 \\ 11 & 6 \end{pmatrix}.
$$

**Schritt 1:** Nach $X$ auflösen

Zuerst wird $B$ auf beiden Seiten subtrahiert. Dann wird von **links** mit $A^{-1}$ multipliziert, weil $A$ links von $X$ steht:

$$
\begin{align*}
A \cdot X + B &= C &&\mid -B \\
A \cdot X &= C - B &&\mid A^{-1} \cdot \\
X &= A^{-1} \cdot (C - B)
\end{align*}
$$

**Schritt 2:** $C - B$ berechnen

$$
C - B = \begin{pmatrix} 6 & 5 \\ 11 & 6 \end{pmatrix} - \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 6 & 4 \\ 13 & 3 \end{pmatrix}
$$

**Schritt 3:** $A^{-1}$ mit dem Gauß-Jordan-Algorithmus bestimmen

$$
\left(\begin{array}{rr|rr} 1 & 2 & 1 & 0 \\ 3 & 5 & 0 & 1 \end{array}\right)
\quad
\begin{array}{l} \\ II - 3 \cdot I \end{array}
$$

$$
\left(\begin{array}{rr|rr} 1 & 2 & 1 & 0 \\ 0 & -1 & -3 & 1 \end{array}\right)
\quad
\begin{array}{l} I + 2 \cdot II \\ \cdot (-1) \end{array}
$$

$$
\left(\begin{array}{rr|rr} 1 & 0 & -5 & 2 \\ 0 & 1 & 3 & -1 \end{array}\right)
\qquad \Rightarrow \qquad
A^{-1} = \begin{pmatrix} -5 & 2 \\ 3 & -1 \end{pmatrix}
$$

**Schritt 4:** $X$ berechnen

$$
\begin{align*}
X = A^{-1} \cdot (C - B) &= \begin{pmatrix} -5 & 2 \\ 3 & -1 \end{pmatrix} \cdot \begin{pmatrix} 6 & 4 \\ 13 & 3 \end{pmatrix} \\
&= \begin{pmatrix} -5 \cdot 6 + 2 \cdot 13 & -5 \cdot 4 + 2 \cdot 3 \\ 3 \cdot 6 + (-1) \cdot 13 & 3 \cdot 4 + (-1) \cdot 3 \end{pmatrix} \\
&= \begin{pmatrix} -4 & -14 \\ 5 & 9 \end{pmatrix}
\end{align*}
$$

**Probe:**

$$
A \cdot X + B = \begin{pmatrix} 1 & 2 \\ 3 & 5 \end{pmatrix} \cdot \begin{pmatrix} -4 & -14 \\ 5 & 9 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 6 & 4 \\ 13 & 3 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 6 & 5 \\ 11 & 6 \end{pmatrix} = C
$$
